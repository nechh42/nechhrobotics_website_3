/** 13 Eyl 2026: bu paketler Eco-Report'taki siparis formundan alinir. Form bir
 *  REFERANS KODU ve TCMB kuruyla TL tutari verir; Hasan'a bildirim gider, kit
 *  odeme onaylaninca firma adiyla e-postaya eklenir. IBAN burada gosterilmez:
 *  referanssiz gelen havale hangi siparise ait oldugu bilinmeden kalirdi. */
export const UYGULAMA_SIPARISI: Record<string, string> = {
  "cbam-girisimci-kiti": "PRICE-002",
  "cbam-aylik-calisma-alani": "PRICE-004",
  "cbam-profesyonel-paket": "PRICE-006",
  "cbam-basvuru-danismanligi": "PRICE-005",
  "dora-tedarikci-hazirlik-kiti": "PRICE-008",
  // 20 Eki 2026: modul kitleri de siparis formundan (KDV + hesap: kit o modulun raporunu acar).
  "cra-uretici-hazirlik-kiti": "PRICE-014",
  "nis2-kurulus-hazirlik-kiti": "PRICE-015",
  "ai-act-sistem-hazirlik-kiti": "PRICE-016",
  "csrd-kapsam-ve-deger-zinciri-kiti": "PRICE-017",
  "eudr-operator-hazirlik-kiti": "PRICE-018",
  "dpp-hazirlik-kiti": "PRICE-019",
  // 14 Eyl 2026: sablon paketleri de siparis formundan (kod eslesmesi Eco-Report
  // run_kit_checks'te site.ts ve backend'le karsilastirilir).
  "kvkk-sablon-paketi": "PRICE-009",
  "isg-sablon-paketi": "PRICE-010",
  "gdpr-baslangic-paketi": "PRICE-011",
  "efatura-gecis-paketi": "PRICE-012",
  "yz-is-promptu-paketi": "PRICE-013",
};
// 20 Eki 2026: ucuncu adim paket turune gore — aylik calisma alaninda dosya degil hesap
// baglantisi gider; CBAM kiti dosyalarla birlikte Eco-Report hesabi da acar.
const MODUL_KITI_TESLIM =
  "Ödeme hesaba geçince kit dosyaları firmanız adına e-postanıza gelir; ayrıca bu modülün sonucunu ve PDF raporunu alacağınız Eco-Report hesap bağlantısı gönderilir.";
export const TESLIM_METNI: Record<string, string> = {
  "PRICE-008": MODUL_KITI_TESLIM,
  "PRICE-014": MODUL_KITI_TESLIM,
  "PRICE-015": MODUL_KITI_TESLIM,
  "PRICE-016": MODUL_KITI_TESLIM,
  "PRICE-017": MODUL_KITI_TESLIM,
  "PRICE-018": MODUL_KITI_TESLIM,
  "PRICE-019": MODUL_KITI_TESLIM,
  "PRICE-009": MODUL_KITI_TESLIM,
  "PRICE-011": MODUL_KITI_TESLIM,
  "PRICE-004": "Ödeme hesaba geçince Eco-Report hesap şifre bağlantınız e-postanıza gelir; CBAM ve tüm modüller 30 gün açıktır.",
  "PRICE-002": "Ödeme hesaba geçince kit dosyaları firmanız adına e-postanıza gelir; ayrıca 1 ürün ve 1 dönem için Eco-Report hesap bağlantısı gönderilir.",
  "PRICE-005": "Ödeme hesaba geçince çalışmayı planlamak için sizinle iletişime geçilir.",
};

export const VARSAYILAN_TESLIM = "Ödeme hesaba geçince paket, firmanız adına lisanslanmış olarak e-postanıza gelir.";

const HIZMETLER = new Set(["cbam-basvuru-danismanligi", "cbam-profesyonel-paket"]);
const ERISIM = "cbam-aylik-calisma-alani";

/** Mağaza kartındaki kısa teslim bilgisi. */
export function teslimOzeti(slug: string) {
  if (slug === ERISIM) return "Teslim: 30 günlük yazılım erişimi";
  if (slug === "cbam-profesyonel-paket") return "Teslim: e-posta ile dosya + 1 saat danışmanlık";
  if (HIZMETLER.has(slug)) return "Teslim: birlikte yürütülen hizmet";
  return TESLIM_METNI[UYGULAMA_SIPARISI[slug]] ? "Teslim: e-posta ile dosya + Eco-Report hesabı" : "Teslim: e-posta ile dosya";
}

/** Paket sayfasındaki zorunlu altı soru (site analiz raporu, 1 Ara 2026). */
export function paketSorulari(slug: string, ozet: string, sinir: string, hizmet: boolean): [string, string][] {
  const erisim = slug === ERISIM;
  return [
    ["Bu ürün kimler için?", ozet],
    ["Ne teslim edilir?", `${teslimOzeti(slug).replace("Teslim: ", "")}. Tam liste aşağıdadır.`.replace(/^./, (h) => h.toLocaleUpperCase("tr"))],
    ["Ne teslim edilmez?", sinir],
    ["Güncelleme kapsamı nedir?", erisim ? "Erişim süresince uygulamanın güncel hâli kullanılır." : hizmet ? "Çalışma, yürütüldüğü tarihteki mevzuata göre yapılır." : "Teslim günündeki sürüm gönderilir; sonraki mevzuat değişiklikleri için ayrıca güncelleme taahhüdü yoktur."],
    ["Hukuki danışmanlık mıdır?", "Hayır. Hazırlık ve çalışma materyalidir; hukuki görüş, denetim veya resmî beyan yerine geçmez."],
    ["Teslim süresi nedir?", TESLIM_METNI[UYGULAMA_SIPARISI[slug]] ?? VARSAYILAN_TESLIM],
  ];
}
