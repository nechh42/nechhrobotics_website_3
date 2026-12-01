/** Kaynak merkezindeki filtreler; yazının kategorisinden üretilir. */
export const kaynakTurleri = [
  { id: "mevzuat", tr: "Mevzuat ve uyum", en: "Regulation and compliance" },
  { id: "uygulama", tr: "Uygulama rehberleri", en: "App guides" },
  { id: "sektor", tr: "Sektör yazıları", en: "Sector articles" },
  { id: "teknik", tr: "Teknik yaklaşım", en: "Technical approach" },
];

const ESLEME: Record<string, string> = {
  HELIALOOP: "uygulama",
  JURILOOP: "uygulama",
  "HEALTH TECHNOLOGY": "sektor",
  ENGINEERING: "teknik",
  "NECHH NOTES": "teknik",
};

export const kaynakTuru = (kategori: string) => ESLEME[kategori] ?? "mevzuat";

/** Ürünü elle yazılmamış yazıların sonunda gösterilecek ürün (yazı konusuna göre). */
const URUN: Record<string, "eco-report" | "helialoop"> = {
  CBAM: "eco-report", EUDR: "eco-report", DORA: "eco-report", NIS2: "eco-report", "AI Act": "eco-report", CRA: "eco-report", CSRD: "eco-report", DPP: "eco-report", "DATA PROTECTION": "eco-report",
  "HEALTH TECHNOLOGY": "helialoop",
};
export const kategoriUrunu = (kategori: string) => URUN[kategori];
