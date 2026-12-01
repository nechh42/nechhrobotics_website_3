/**
 * Her rota için gerçek HTML üretir.
 *
 * Neden: site bir React SPA. Sunucu boş <div id="root"> gönderiyor, içeriği tarayıcı çiziyor.
 * Arama motorları ve paylaşım önizlemeleri (WhatsApp, LinkedIn) JavaScript'e bırakılamaz.
 *
 * Ne yapar: dist/index.html'i şablon alır, sitemap'teki her rotayı render eder; başlık, açıklama,
 * canonical, hreflang, Open Graph, Twitter ve JSON-LD bilgisini yazıp dist/<rota>.html olarak kaydeder.
 *
 * 1 Ara 2026: dosyalar <rota>/index.html yerine <rota>.html. Cloudflare Pages klasörlü dosyada
 * /rota -> /rota/ 308 yönlendirmesi yapıyor, canonical ve sitemap adresleri yönlendirmeye düşüyordu.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(KOK, "dist");
const SITE = "https://www.nechhrobotics.com";

// Windows: mutlak yol ESM icin file:// olmali.
const { render } = await import(pathToFileURL(path.join(KOK, "dist-ssr", "entry-server.js")).href);

const sitemap = fs.readFileSync(path.join(DIST, "sitemap.xml"), "utf-8");
const yollar = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1].replace(SITE, ""))
  .map((y) => (y === "" ? "/" : y));

const sablon = fs.readFileSync(path.join(DIST, "index.html"), "utf-8");

// 4 Eki 2026'da yakalandi: sablon dist/index.html'den okunuyor ve bu dosya ayni scriptin
// "/" ciktisiyla UZERINE YAZILIYOR. Bu yuzden sablonun temiz oldugu DOGRULANIR.
if (!sablon.includes('<div id="root"></div>') || sablon.includes('rel="canonical"')) {
  console.error("prerender: dist/index.html temiz bir sablon degil (onceki prerender ciktisi).");
  console.error("  Cozum: tam derleme kosulmali -> npm run build");
  process.exit(1);
}

const kacir = (x) => String(x).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const adres = (yol) => (yol === "/" ? SITE : `${SITE}${yol}`);

function bas(yol, m) {
  const url = adres(yol);
  const gorsel = SITE + (m.ogImage ?? `/medya/og-${m.locale}.jpg`);
  const meta = [
    ["property", "og:title", m.title],
    ["property", "og:description", m.description],
    ["property", "og:url", url],
    ["property", "og:image", gorsel],
    ["property", "og:type", m.ogType],
    ["property", "og:site_name", "Nechh Robotics"],
    ["property", "og:locale", m.locale === "en" ? "en_US" : "tr_TR"],
    ["name", "twitter:card", m.ogImage ? "summary" : "summary_large_image"],
    ["name", "twitter:title", m.title],
    ["name", "twitter:description", m.description],
    ["name", "twitter:image", gorsel],
  ].map(([tur, ad, deger]) => `<meta ${tur}="${ad}" content="${kacir(deger)}" />`);
  const baglar = [`<link rel="canonical" href="${url}" />`];
  if (m.alternates) {
    baglar.push(`<link rel="alternate" hreflang="tr" href="${adres(m.alternates.tr)}" />`);
    baglar.push(`<link rel="alternate" hreflang="en" href="${adres(m.alternates.en)}" />`);
    baglar.push(`<link rel="alternate" hreflang="x-default" href="${adres(m.alternates.tr)}" />`);
  }
  const ld = m.jsonLd.map(
    (o) => `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", ...o }).replace(/</g, "\\u003c")}</script>`,
  );
  return [...baglar, ...meta, ...ld].map((s) => `    ${s}\n`).join("");
}

// email_off: Cloudflare e-posta gizlemesi metni degistirince React hydration hatasi (#418) veriyordu.
// String.replace ikinci parametresindeki "$" ozel anlam tasir; icerik fonksiyonla verilir.
function doldur(m, ek) {
  return sablon
    .replace('<html lang="tr">', `<html lang="${m.locale}">`)
    .replace(/<title>[^<]*<\/title>/, () => `<title>${kacir(m.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, () => `<meta name="description" content="${kacir(m.description)}" />`)
    .replace('<div id="root"></div>', () => `<!--email_off--><div id="root">${m.html}</div><!--/email_off-->`)
    .replace("</head>", () => `${ek}  </head>`);
}

let yazilan = 0;
let hatali = 0;

for (const yol of yollar) {
  try {
    const m = await render(yol);
    if (!m.title || !m.description) throw new Error("başlık ya da açıklama boş");
    const hedef = path.join(DIST, yol === "/" ? "index.html" : `${yol}.html`);
    fs.mkdirSync(path.dirname(hedef), { recursive: true });
    fs.writeFileSync(hedef, doldur(m, bas(yol, m)), "utf-8");
    yazilan++;
  } catch (hata) {
    hatali++;
    console.error(`  ✗ ${yol}: ${hata.message}`);
  }
}

// Olmayan yol: Pages dist/404.html'i 404 durum koduyla verir. Canonical TASIMAZ, noindex tasir.
{
  const m = await render("/404");
  const sayfa = doldur({ ...m, description: m.description || m.title }, '    <meta name="robots" content="noindex,follow" />\n');
  if (sayfa.includes('rel="canonical"')) throw new Error("404.html canonical tasiyor: soft-404 duzeltmesi bozulmus");
  fs.writeFileSync(path.join(DIST, "404.html"), sayfa, "utf-8");
}

console.log(`\nprerender: ${yazilan} sayfa + 404.html yazıldı, ${hatali} hata`);
if (hatali > 0) process.exit(1);
