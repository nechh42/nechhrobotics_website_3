/**
 * nechhrobotics.com iletişim formu — Cloudflare Worker.
 * Mesaj ÖNCE D1'e yazılır (e-posta gitmese de kaybolmaz), sonra Resend ile kutuya iletilir.
 * Resend hesabı LaPaglia giriş kodlarıyla ortak: günlük tavan dolunca e-posta atılmaz, mesaj kayıtta kalır.
 */
const KAYNAKLAR = ["https://www.nechhrobotics.com", "https://nechhrobotics.com"];
const SINIR = { name: 120, email: 200, company: 160, subject: 200, message: 5000 };
export const GUNLUK_EPOSTA = 20;
export const KISI_SAATLIK = 5;
export const GUNLUK_KAYIT = 200;

const yanit = (durum, govde, kaynak) =>
  new Response(JSON.stringify(govde), {
    status: durum,
    headers: { "content-type": "application/json", "access-control-allow-origin": kaynak, "access-control-allow-headers": "content-type", vary: "origin" },
  });

/** Geçerliyse temiz alanları, değilse null döndürür. */
export function dogrula(g) {
  if (!g || typeof g !== "object" || g.kvkk !== true) return null;
  const t = {};
  for (const [alan, boy] of Object.entries(SINIR)) {
    const deger = g[alan] ?? "";
    if (typeof deger !== "string" || deger.length > boy) return null;
    // Tek satırlık alanlarda satır sonu e-posta başlığına sızmasın.
    t[alan] = (alan === "message" ? deger : deger.replace(/[\r\n]+/g, " ")).trim();
  }
  if (!t.name || !t.subject || t.message.length < 5 || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(t.email)) return null;
  return t;
}

/** Sayfa hızı ölçümü: kimlik/IP tutulmaz. Geçerliyse satır, değilse null. */
export function hizDogrula(g) {
  if (!g || typeof g.yol !== "string" || !/^\/[\w\-./%]{0,200}$/.test(g.yol)) return null;
  const s = [g.lcp, g.inp, g.cls];
  if (!s.every((x) => Number.isFinite(x) && x >= 0) || g.lcp > 120000 || g.inp > 60000 || g.cls > 100) return null;
  return [g.yol, ...s, g.mobil ? 1 : 0];
}

async function hizKaydet(istek, env, kaynak) {
  let satir = null;
  try {
    const metin = await istek.text();
    if (metin.length < 600) satir = hizDogrula(JSON.parse(metin));
  } catch { /* bozuk gövde */ }
  if (!satir) return yanit(400, { hata: "gecersiz" }, kaynak);
  const gun = await env.DB.prepare("SELECT count(*) AS n FROM hiz WHERE zaman > datetime('now', '-1 day')").first();
  if (gun.n < 1000) {
    await env.DB.batch([
      env.DB.prepare("INSERT INTO hiz (yol, lcp, inp, cls, mobil) VALUES (?, ?, ?, ?, ?)").bind(...satir),
      env.DB.prepare("DELETE FROM hiz WHERE zaman < datetime('now', '-90 days')"),
    ]);
  }
  return yanit(200, {}, kaynak);
}

async function ozet(metin) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(metin));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("").slice(0, 32);
}

export default {
  async fetch(istek, env) {
    const kaynak = istek.headers.get("origin") ?? "";
    if (!KAYNAKLAR.includes(kaynak)) return new Response("Forbidden", { status: 403 });
    if (istek.method === "OPTIONS") return yanit(200, {}, kaynak);
    if (istek.method === "POST" && new URL(istek.url).pathname === "/hiz") return hizKaydet(istek, env, kaynak);
    if (istek.method !== "POST" || new URL(istek.url).pathname !== "/mesaj") return yanit(404, { hata: "yok" }, kaynak);

    const metin = await istek.text();
    if (metin.length > 12000) return yanit(413, { hata: "uzun" }, kaynak);
    let g;
    try { g = JSON.parse(metin); } catch { return yanit(400, { hata: "gecersiz" }, kaynak); }
    // Bal küpü: insanın görmediği alan doluysa bot; başarılı görünür, kayıt yapılmaz.
    if (g?.website) return yanit(200, { tamam: true }, kaynak);
    const m = dogrula(g);
    if (!m) return yanit(400, { hata: "gecersiz" }, kaynak);

    const ip = await ozet(`${env.OZET_TUZU}:${istek.headers.get("cf-connecting-ip") ?? ""}`);
    const [kisi, gun] = await env.DB.batch([
      env.DB.prepare("SELECT count(*) AS n FROM mesaj WHERE ip = ? AND zaman > datetime('now', '-1 hour')").bind(ip),
      env.DB.prepare("SELECT count(*) AS n, coalesce(sum(gitti), 0) AS gitti FROM mesaj WHERE zaman > datetime('now', '-1 day')"),
    ]);
    if (kisi.results[0].n >= KISI_SAATLIK || gun.results[0].n >= GUNLUK_KAYIT) return yanit(429, { hata: "sinir" }, kaynak);

    const kayit = await env.DB.prepare("INSERT INTO mesaj (ad, eposta, kurum, konu, metin, dil, ip) VALUES (?, ?, ?, ?, ?, ?, ?) RETURNING id")
      .bind(m.name, m.email, m.company, m.subject, m.message, g.locale === "en" ? "en" : "tr", ip).first();
    // Saklama süresi: 2 yıl (gizlilik politikası 4.a).
    await env.DB.prepare("DELETE FROM mesaj WHERE zaman < datetime('now', '-2 years')").run();

    if (gun.results[0].gitti < GUNLUK_EPOSTA) {
      try {
        const r = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
          body: JSON.stringify({
            from: "Nechh Robotics Site <noreply@nechhrobotics.com>",
            to: ["nechhlab.global@gmail.com"],
            reply_to: m.email,
            subject: `[Site #${kayit.id}] ${m.subject}`,
            text: `Ad: ${m.name}\nE-posta: ${m.email}\nKurum: ${m.company || "-"}\nKonu: ${m.subject}\n\n${m.message}`,
          }),
        });
        if (r.ok) await env.DB.prepare("UPDATE mesaj SET gitti = 1 WHERE id = ?").bind(kayit.id).run();
        else console.error("resend", r.status);
      } catch (hata) {
        console.error("resend", hata.message);
      }
    }
    return yanit(200, { tamam: true, no: kayit.id }, kaynak);
  },
};
