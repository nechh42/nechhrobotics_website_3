/**
 * ROTA KONTROLU — Cloudflare Pages'in cozumleme sirasini yerelde taklit eder ve her rotanin
 * bir sayfaya dustugunu, olmayan yolun 404 aldigini dogrular.
 *
 * Cozumleme sirasi (Pages): _redirects -> dosya (<yol>.html, <yol>/index.html, <yol>) -> 404.html
 *
 * Kullanim: node scripts/rota-kontrol.mjs
 * Cikis kodu 1: bir rota 404'e duser ya da olmayan yol 404 ALMAZ.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(KOK, "dist");

const yonlendirmeler = fs.readFileSync(path.join(DIST, "_redirects"), "utf-8").split(/\r?\n/)
  .map((s) => s.trim()).filter((s) => s && !s.startsWith("#"))
  .map((s) => {
    const [kaynak, hedef] = s.split(/\s+/);
    const govde = kaynak.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
    return { hedef, re: new RegExp(`^${govde}/?$`) };
  });

function coz(yol) {
  for (const y of yonlendirmeler) if (y.re.test(yol)) return { tur: "redirect", hedef: y.hedef };
  const tam = path.join(DIST, yol);
  const dosya = [`${tam}.html`, path.join(tam, "index.html"), tam].find((d) => fs.existsSync(d) && fs.statSync(d).isFile());
  return dosya ? { tur: "filesystem", hedef: dosya } : { tur: "404", hedef: "/404.html" };
}

// Uygulamadaki rotalar: App.tsx'ten okunur (elle liste tutmak eskir).
const app = fs.readFileSync(path.join(KOK, "client/src/App.tsx"), "utf-8");
const rotalar = [...app.matchAll(/<Route path="([^"]+)"/g)].map((m) => m[1]);

// Dinamik rotalar icin GERCEK slug'lar sitemap'ten alinir (uydurma slug test etmez).
const sitemap = fs.readFileSync(path.join(DIST, "sitemap.xml"), "utf-8");
const sitemapYollari = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1].replace("https://www.nechhrobotics.com", "")).map((y) => y || "/");

function ornekYol(rota) {
  if (!rota.includes(":")) return [rota];
  const onek = rota.slice(0, rota.indexOf("/:"));
  const adaylar = sitemapYollari.filter((y) => y.startsWith(`${onek}/`) && y !== onek);
  return adaylar.length ? [adaylar[0]] : [];
}

const hatalar = [];
let olculen = 0;
const atlanan = [];

// /404 rotasinin KENDISI 404 statusu almali: dogru davranis budur, hata degildir.
const beklenenKendisi404 = new Set(["/404"]);

for (const rota of rotalar) {
  if (beklenenKendisi404.has(rota)) continue;
  const yollar = ornekYol(rota);
  if (!yollar.length) {
    atlanan.push(rota);
    continue;
  }
  for (const yol of yollar) {
    const sonuc = coz(yol);
    olculen++;
    if (sonuc.tur === "404") {
      hatalar.push(`MEVCUT ROTA 404'E DUSTU: ${rota} (ornek: ${yol})`);
    }
  }
}

// Sitemap'teki her adres de bir sayfaya dusmeli (112 adres).
for (const yol of sitemapYollari) {
  const sonuc = coz(yol);
  olculen++;
  if (sonuc.tur === "404") hatalar.push(`SITEMAP ADRESI 404'E DUSTU: ${yol}`);
}

// Olmayan yollar GERCEKTEN 404 almali (soft-404 duzeltmesinin asil amaci).
const olmayanlar = ["/projeler", "/olmayan-sayfa", "/cozumler", "/blog/olmayan-yazi-xyz",
                    "/en/olmayan", "/magaza/olmayan-paket", "/wp-admin", "/.git/config"];
const beklenen404 = ["/projeler", "/olmayan-sayfa", "/wp-admin", "/.git/config", "/en/olmayan"];
for (const yol of olmayanlar) {
  const sonuc = coz(yol);
  const var_mi = sitemapYollari.includes(yol);
  if (beklenen404.includes(yol) && sonuc.tur !== "404") {
    hatalar.push(`OLMAYAN YOL 404 ALMADI: ${yol} -> ${sonuc.tur} (${sonuc.hedef})`);
  }
  if (var_mi && sonuc.tur === "404") hatalar.push(`sitemap'te olan yol 404 aldi: ${yol}`);
}

// 4 Eki 2026: URETILEN SAYFALARDAKI TUM IC BAGLANTILAR cozumlenebilmeli. Modul kartlarina
// magaza paketi baglantisi eklendi; yanlis bir slug OLU BAGLANTI demek. Bu kontrol yalnizca
// modulleri degil, sitedeki her ic baglantiyi olcer.
{
  const sayfalar = [];
  const gez = (dizin) => {
    for (const ad of fs.readdirSync(dizin)) {
      const tam = path.join(dizin, ad);
      if (fs.statSync(tam).isDirectory()) gez(tam);
      else if (ad.endsWith(".html")) sayfalar.push(tam);
    }
  };
  gez(DIST);
  const olu = new Map();
  for (const sayfa of sayfalar) {
    const icerik = fs.readFileSync(sayfa, "utf-8");
    for (const e of icerik.matchAll(/href="(\/[^"#?]*)"/g)) {
      const hedef = e[1].replace(/\/$/, "") || "/";
      if (/\.(png|jpg|jpeg|svg|webp|mp4|pdf|xml|txt|ico|js|css|zip|woff2?)$/i.test(hedef)) continue;
      if (coz(hedef).tur === "404") {
        const nerede = path.relative(DIST, sayfa).split("\\").join("/");
        if (!olu.has(hedef)) olu.set(hedef, nerede);
      }
    }
  }
  console.log(`  ic baglanti kontrolu: ${sayfalar.length} sayfa tarandi`);
  for (const [hedef, nerede] of olu) {
    hatalar.push(`OLU IC BAGLANTI: ${hedef} (ornek sayfa: ${nerede})`);
  }
}

// 404.html bulunmali, canonical TASIMAMALI, noindex TASIMALI.
const dosya404 = path.join(DIST, "404.html");
if (!fs.existsSync(dosya404)) {
  hatalar.push("dist/404.html yok: Pages eslesmeyen yol icin sayfa bulamaz");
} else {
  const icerik = fs.readFileSync(dosya404, "utf-8");
  if (icerik.includes('rel="canonical"')) hatalar.push("404.html canonical tasiyor");
  if (!/name="robots"[^>]*noindex/.test(icerik)) hatalar.push("404.html robots noindex tasimiyor");
}

console.log(`rota kontrolu: ${rotalar.length} rota tanimi, ${sitemapYollari.length} sitemap adresi, ` +
            `${olculen} cozumleme olculdu.`);
if (atlanan.length) {
  console.log(`  not: ${atlanan.length} dinamik rota icin sitemap'te ornek yok, atlandi: ${atlanan.join(", ")}`);
}
if (hatalar.length) {
  console.error("\n🔴 HATA:");
  for (const h of hatalar) console.error("  " + h);
  process.exit(1);
}
console.log("PASS tum rotalar bir sayfaya dusuyor; olmayan yollar 404 aliyor; 404.html dogru.");
