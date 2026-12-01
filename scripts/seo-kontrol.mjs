/**
 * SEO + katalog denetimi (1 Ara 2026, site analiz raporu kabul ölçütleri). Derlemenin son adımıdır;
 * bir ölçüt bozulursa derleme durur ve site yayınlanmaz.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import assert from "node:assert/strict";

const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(KOK, "dist");
const SITE = "https://www.nechhrobotics.com";
const hatalar = [];
const coz = (x) => x.replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&amp;/g, "&");

const yollar = [...fs.readFileSync(path.join(DIST, "sitemap.xml"), "utf-8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, "") || "/");
const adres = (yol) => (yol === "/" ? SITE : SITE + yol);
if (new Set(yollar).size !== yollar.length) hatalar.push("sitemap'te tekrarlanan adres var");

const basliklar = new Map();
const aciklamalar = new Map();
const alternatif = new Map();

for (const yol of yollar) {
  const dosya = path.join(DIST, yol === "/" ? "index.html" : `${yol}.html`);
  if (!fs.existsSync(dosya)) { hatalar.push(`${yol}: sayfa yok`); continue; }
  const h = fs.readFileSync(dosya, "utf-8");
  const al = (re) => coz(h.match(re)?.[1] ?? "");
  const t = al(/<title>([^<]*)/);
  const d = al(/name="description" content="([^"]*)/);
  if (t.length < 30 || t.length > 60) hatalar.push(`${yol}: başlık ${t.length} karakter: ${t}`);
  if (d.length < 50 || d.length > 160) hatalar.push(`${yol}: açıklama ${d.length} karakter: ${d}`);
  if (basliklar.has(t)) hatalar.push(`${yol}: başlık ${basliklar.get(t)} ile aynı`);
  if (aciklamalar.has(d)) hatalar.push(`${yol}: açıklama ${aciklamalar.get(d)} ile aynı`);
  basliklar.set(t, yol);
  aciklamalar.set(d, yol);
  if (al(/rel="canonical" href="([^"]*)/) !== adres(yol)) hatalar.push(`${yol}: canonical yanlış`);
  for (const ad of ["og:title", "og:description", "og:url", "og:image", "og:type", "og:site_name", "twitter:card", "twitter:title", "twitter:description", "twitter:image"])
    if (!new RegExp(`(property|name)="${ad}" content="[^"]+"`).test(h)) hatalar.push(`${yol}: ${ad} yok`);
  const gorsel = al(/og:image" content="([^"]*)/).replace(SITE, "");
  if (!fs.existsSync(path.join(DIST, gorsel))) hatalar.push(`${yol}: paylaşım görseli yok: ${gorsel}`);
  const h1 = (h.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) hatalar.push(`${yol}: ${h1} adet H1`);
  if (/youtu\.?be/i.test(h)) hatalar.push(`${yol}: YouTube izi`);
  for (const [, j] of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(j); } catch { hatalar.push(`${yol}: JSON-LD bozuk`); }
  }
  alternatif.set(yol, [...h.matchAll(/hreflang="(tr|en)" href="([^"]*)"/g)].map((m) => m[2].replace(SITE, "") || "/"));
}

// hreflang karşılıklı olmalı
for (const [yol, liste] of alternatif) for (const diger of liste) {
  if (!alternatif.get(diger)?.includes(yol)) hatalar.push(`hreflang karşılıksız: ${yol} -> ${diger}`);
}

// Mağazadaki her paket sitemap'te ve bir filtre grubunda olmalı (1 Ara 2026: €149'luk paket 404 veriyordu)
const site = fs.readFileSync(path.join(KOK, "client/src/lib/site.ts"), "utf-8");
const paketBolumu = site.slice(site.indexOf("export const paketler"), site.indexOf("export const odeme"));
const gruplar = paketBolumu.slice(paketBolumu.indexOf("magazaGruplari"), paketBolumu.indexOf("export const magazaGrubu"));
for (const [, slug] of paketBolumu.matchAll(/^ {4}slug: "([^"]+)"/gm)) {
  if (!yollar.includes(`/magaza/${slug}`)) hatalar.push(`paket sitemap'te yok: ${slug}`);
  if (!gruplar.includes(`"${slug}"`)) hatalar.push(`paket mağaza grubunda yok: ${slug}`);
}

// Yönlendirme akışı: öneriler 1–2 adet ve var olan sayfaya gitmeli
const { ALANLAR, oner } = await import(pathToFileURL(path.join(KOK, "dist-ssr", "entry-server.js")).href);
for (const [ihtiyac, alanlar] of Object.entries(ALANLAR)) for (const a of alanlar) for (const konus of [true, false]) {
  const s = oner(ihtiyac, a.id, konus);
  assert.ok(s.length >= 1 && s.length <= 2, `${ihtiyac}/${a.id}: ${s.length} öneri`);
  for (const o of s) for (const y of [o.yol, o.enYol]) if (!yollar.includes(y)) hatalar.push(`öneri sayfası yok: ${y}`);
}

if (hatalar.length) {
  console.error(`seo-kontrol: ${hatalar.length} hata`);
  for (const x of hatalar) console.error(`  ✗ ${x}`);
  process.exit(1);
}
console.log(`seo-kontrol: ${yollar.length} sayfa, 0 hata`);
