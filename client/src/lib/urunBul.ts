/** "Hangi ürün size uygun?" — üç cevaptan bir ya da iki öneri üretir. Öz denetim: scripts/seo-kontrol.mjs. */
export type Ihtiyac = "uygulama" | "uyum" | "hizmet";
export type Oneri = { ad: string; yol: string; enYol: string };

const u = (ad: string, slug: string): Oneri => ({ ad, yol: `/cozumler/${slug}`, enYol: `/en/solutions/${slug}` });
const m = (ad: string, slug: string): Oneri => ({ ad, yol: `/magaza/${slug}`, enYol: "/en/store" });
const HIZMET: Oneri = { ad: "Profesyonel Hizmetler", yol: "/hizmetler", enYol: "/en/services" };
const ILETISIM: Oneri = { ad: "İletişim", yol: "/iletisim", enYol: "/en/contact" };
const ECO = u("Nechh Eco-Report", "eco-report");

export const ALANLAR: Record<Ihtiyac, { id: string; tr: string; en: string; oneriler: Oneri[] }[]> = {
  uygulama: [
    { id: "evcil", tr: "Evcil hayvan", en: "Pets", oneriler: [u("LaPaglia", "lapaglia")] },
    { id: "bakim", tr: "Cilt bakımı", en: "Skincare", oneriler: [u("Emotice", "emotice")] },
    { id: "isletme", tr: "Salon veya kiralama işletmesi", en: "Salon or rental business", oneriler: [u("TONSORA", "tonsora"), u("PALETRA", "paletra")] },
    { id: "meslek", tr: "Hekim veya avukat", en: "Physician or lawyer", oneriler: [u("HeliaLoop", "helialoop"), u("JuriLoop", "juriloop")] },
    { id: "astroloji", tr: "Astroloji ve fal", en: "Astrology", oneriler: [u("AYLORA", "aylora")] },
  ],
  uyum: [
    { id: "cbam", tr: "CBAM / karbon", en: "CBAM / carbon", oneriler: [ECO, m("CBAM Girişimci Kiti", "cbam-girisimci-kiti")] },
    { id: "finans", tr: "AB finans sektörüne hizmet (DORA)", en: "Serving EU finance (DORA)", oneriler: [m("DORA Tedarikçi Hazırlık Kiti", "dora-tedarikci-hazirlik-kiti")] },
    { id: "yazilim", tr: "AB'ye yazılım satışı (CRA, AI Act)", en: "Selling software into the EU (CRA, AI Act)", oneriler: [m("CRA Üretici Hazırlık Kiti", "cra-uretici-hazirlik-kiti"), m("AI Act Sistem Hazırlık Kiti", "ai-act-sistem-hazirlik-kiti")] },
    { id: "veri", tr: "Kişisel veri (KVKK, GDPR)", en: "Personal data (KVKK, GDPR)", oneriler: [m("KVKK Şablon Paketi", "kvkk-sablon-paketi"), m("GDPR Başlangıç Paketi", "gdpr-baslangic-paketi")] },
  ],
  hizmet: [
    { id: "yazilim", tr: "Uygulama veya yazılım yaptırmak", en: "Having an app or software built", oneriler: [HIZMET] },
    { id: "cbam", tr: "CBAM dosyasını birlikte hazırlamak", en: "Preparing a CBAM file together", oneriler: [m("CBAM Danışmanlığı", "cbam-basvuru-danismanligi")] },
  ],
};

/** `konus` seçilirse ilk ürün + iletişim; aksi hâlde alanın önerileri. En fazla iki sonuç. */
export function oner(ihtiyac: Ihtiyac, alan: string, konus: boolean): Oneri[] {
  const oneriler = ALANLAR[ihtiyac].find((a) => a.id === alan)?.oneriler ?? [];
  return (konus ? [...oneriler.slice(0, 1), ILETISIM] : oneriler).slice(0, 2);
}
