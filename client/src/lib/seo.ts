/** Arama ve paylaşım metinleri — tek yer (1 Ara 2026).
 *  Sayfa başlığı görünen metni değiştirmez; yalnız <title>, description, OG ve hreflang buradan çıkar.
 *  Ölçü: başlık 30–60, açıklama 50–160 karakter. `scripts/seo-kontrol.mjs` her derlemede denetler. */

export const SITE = "https://www.nechhrobotics.com";

/** [başlık, açıklama]. Boş bırakılan değer sayfanın kendi metninden üretilir. */
const ozel: Record<string, [string, string?]> = {
  "/": ["Nechh Robotics | Uygulamalar ve Dijital Ürünler", "Evcil hayvan, cilt bakımı, salon, kiralama, sağlık ve hukuk için mobil uygulamalar; AB uyumu için hazırlık araçları ve özel yazılım hizmetleri."],
  "/cozumler": ["Uygulamalar ve Uyum Araçları | Nechh Robotics", "Nechh Robotics uygulamaları: LaPaglia, Emotice, TONSORA, PALETRA, AYLORA, HeliaLoop, JuriLoop ve Eco-Report. App Store ve Google Play durumlarıyla."],
  "/hizmetler": ["Özel Yazılım ve Uyum Hizmetleri | Nechh Robotics", "Mobil uygulama, web yazılımı, otomasyon ve CBAM veri hazırlığı: her hizmetin kapsamı, süresi, başlangıç bedeli ve teslim çıktısı açıkça yazılıdır."],
  "/magaza": ["AB Uyum Kitleri ve Mevzuat Paketleri | Nechh Robotics", "CBAM, DORA, CRA, NIS2, AI Act, EUDR, KVKK ve İSG hazırlık kitleri ile danışmanlık. Fiyat, teslim biçimi ve sınırlar her paketin üzerinde."],
  "/ai-fabric": ["Nasıl Çalışıyoruz: Ürün Geliştirme | Nechh Robotics", "Bir fikrin ürüne dönüşme yolu: analiz, belgeleme ve doğrulama. Nechh Robotics'in AI-Fabric adını verdiği ürün geliştirme yaklaşımı."],
  "/blog": ["Kaynaklar: CBAM, NIS2, KVKK Rehberleri | Nechh", "CBAM, DORA, NIS2, AI Act, KVKK ve İSG rehberleri; sağlık ve hukuk teknolojisi yazıları. Nechh Robotics kaynak merkezi."],
  "/galeri": ["Uygulamalarımız ve Tanıtım Videosu | Nechh Robotics", "Nechh Robotics uygulamalarının logoları ve kurumsal tanıtım videosu tek sayfada."],
  "/en/gallery": ["Our Apps and Introduction Video | Nechh Robotics", "Nechh Robotics app logos and the company introduction video on one page."],
  "/basin": ["Basın Bültenleri ve Duyurular | Nechh Robotics"],
  "/sss": ["Sıkça Sorulan Sorular | Nechh Robotics"],
  "/hakkimizda": ["Hakkımızda: Türkiye Merkezli Yazılım | Nechh Robotics", "Nechh Robotics, Türkiye merkezli bir teknoloji girişimidir. Günlük işi kolaylaştıran mobil uygulamalar ve dijital ürünler geliştirir."],
  "/iletisim": ["İletişim ve Destek | Nechh Robotics", "Uygulama desteği, uyum hazırlığı veya özel yazılım için mesaj gönderin. Mesajlar genellikle 2 iş günü içinde yanıtlanır."],
  "/guven": ["Güven ve Gizlilik Merkezi | Nechh Robotics", "Hangi uygulama hangi veriyi kullanıyor, nerede tutuyor, hangi servislerle çalışıyor? Gizlilik ve destek bağlantıları tek sayfada."],
  "/en/trust": ["Trust and Privacy Centre | Nechh Robotics", "Which app uses which data, where it is kept and which services it relies on. Privacy and support links in one place."],
  "/guncellemeler": ["Ürün Güncellemeleri ve Sürüm Notları | Nechh Robotics", "LaPaglia, Emotice, TONSORA, PALETRA, AYLORA, HeliaLoop ve JuriLoop uygulamalarının mağazadaki son sürümleri ve yenilikleri."],
  "/en/updates": ["Product Updates and Release Notes | Nechh Robotics", "Latest store releases and changes for LaPaglia, Emotice, TONSORA, PALETRA, AYLORA, HeliaLoop and JuriLoop."],
  "/kvkk": ["KVKK Aydınlatma Metni | Nechh Robotics"],
  "/gizlilik": ["Gizlilik Politikası | Nechh Robotics"],
  "/iade": ["İptal ve İade Politikası | Nechh Robotics", "Nechh Robotics ücretli hizmetlerinde iptal ve iade koşulları."],
  "/sorumluluk": ["Sorumluluk Reddi | Nechh Robotics"],
  "/hesap-sil": ["Hesap ve Veri Silme Talebi | Nechh Robotics"],
  "/cozumler/helialoop": ["HeliaLoop | Hekimler Arası Hasta Yönlendirme Ağı"],
  "/cozumler/juriloop": ["JuriLoop | Avukatlar Arası Dava Yönlendirme Ağı"],
  "/cozumler/eco-report": ["Eco-Report | CBAM ve AB Uyum Dosyası Asistanı | Nechh", "AB uyum dosyalarını kaynaklı ve denetlenebilir biçimde hazırlayın: CBAM (SKDM) gömülü emisyon hesabı ve sekiz mevzuat modülü."],
  "/cozumler/tonsora": ["TONSORA | Berber ve Kuaför Randevu Uygulaması"],
  "/cozumler/paletra": ["PALETRA | İş Makinesi Kiralama Takip Uygulaması"],
  "/cozumler/aylora": ["AYLORA | Doğum Haritası, Kahve Falı ve Tarot"],
  "/cozumler/lapaglia": ["LaPaglia | Evcil Hayvan Karnesi ve Kayıp İlanı"],
  "/cozumler/emotice": ["Emotice | Cilt Bakımı ve İçerik Tarama Uygulaması"],
  "/en": ["Nechh Robotics | Apps and Digital Products", "Mobile apps for pets, skincare, salons, rental, health and law; preparation tools for EU compliance and custom software services."],
  "/en/solutions": ["Apps and Compliance Tools | Nechh Robotics", "Nechh Robotics apps: LaPaglia, Emotice, TONSORA, PALETRA, AYLORA, HeliaLoop, JuriLoop and Eco-Report, with App Store and Google Play status."],
  "/en/services": ["Custom Software and Compliance Services | Nechh"],
  "/en/store": ["EU Compliance Kits and Templates | Nechh Robotics"],
  "/en/ai-fabric": ["How We Work: Product Development | Nechh Robotics"],
  "/en/blog": ["Resources: CBAM, NIS2 and DORA Guides | Nechh"],
  "/en/about": ["About Us: Software Made in Türkiye | Nechh Robotics"],
  "/en/contact": ["Contact and Support | Nechh Robotics", "Write to us about app support, compliance preparation or custom software. We usually reply within 2 business days."],
  "/en/solutions/helialoop": ["HeliaLoop | Patient Referral Network for Physicians"],
  "/en/solutions/juriloop": ["JuriLoop | Case Referral Network for Lawyers"],
  "/en/solutions/eco-report": ["Eco-Report | CBAM and EU Compliance File Assistant"],
  "/en/solutions/tonsora": ["TONSORA | Barber and Salon Appointment App"],
  "/en/solutions/paletra": ["PALETRA | Equipment Rental Management App"],
  "/en/solutions/aylora": ["AYLORA | Birth Chart, Coffee Reading and Tarot"],
  "/en/solutions/lapaglia": ["LaPaglia | Pet Health Records and Lost & Found"],
  "/en/solutions/emotice": ["Emotice | Skincare and Ingredient Scanner App"],
  "/magaza/cbam-girisimci-kiti": ["CBAM (SKDM) Girişimci Kiti | İhracatçı Veri Hazırlığı"],
  "/magaza/cbam-aylik-calisma-alani": ["CBAM (SKDM) Aylık Çalışma Alanı | Eco-Report"],
  "/magaza/dora-tedarikci-hazirlik-kiti": ["DORA Tedarikçi Hazırlık Kiti | Sözleşme ve Soru Formu"],
  "/magaza/cra-uretici-hazirlik-kiti": ["CRA Üretici Hazırlık Kiti | Siber Dayanıklılık"],
  "/magaza/nis2-kurulus-hazirlik-kiti": ["NIS2 Kuruluş Hazırlık Kiti | Madde 21 Önlemleri"],
  "/magaza/ai-act-sistem-hazirlik-kiti": ["AI Act Sistem Hazırlık Kiti | Risk Sınıflandırması"],
  "/magaza/csrd-kapsam-ve-deger-zinciri-kiti": ["CSRD Kapsam ve Değer Zinciri Kiti | Nechh"],
  "/magaza/eudr-operator-hazirlik-kiti": ["EUDR Operatör Hazırlık Kiti | Geolokasyon ve DDS"],
  "/magaza/dpp-hazirlik-kiti": ["DPP Hazırlık Kiti | Dijital Ürün Pasaportu"],
  "/magaza/kvkk-sablon-paketi": ["KVKK Şablon Paketi | Aydınlatma, Envanter, VERBİS"],
  "/magaza/isg-sablon-paketi": ["İSG Şablon Paketi | Risk Değerlendirme, Acil Durum"],
  "/magaza/gdpr-baslangic-paketi": ["GDPR Başlangıç Paketi | İngilizce Gizlilik Metinleri"],
  "/magaza/efatura-gecis-paketi": ["E-Fatura Geçiş Paketi | Adım Adım GİB Rehberi"],
  "/magaza/yz-is-promptu-paketi": ["YZ İş Promptu Paketi | KOBİ İçin 50 Hazır Prompt"],
  "/magaza/cbam-basvuru-danismanligi": ["CBAM (SKDM) Danışmanlığı | Veri ve Dosya Hazırlığı"],
  "/magaza/cbam-profesyonel-paket": ["CBAM (SKDM) Profesyonel Paketi | Kit + Danışmanlık", "CBAM Girişimci Kiti ile 1 saat birebir danışmanlık tek pakette. Hazırlık ve yönlendirme hizmetidir; resmî beyan yerine geçmez."],
  // Blog: yalnız 60 karakteri aşan başlıklar
  "/blog/blog-ai-quality-control-automation": ["Makine Öğrenmesi ile Üretimde Kalite Kontrol"],
  "/blog/blog-cra-nedir-ab-ye-yazilim-satan-uretici-kapsamda-mi": ["CRA Nedir? AB'ye Yazılım Satan Üretici Kapsamda mı?"],
  "/blog/blog-cra-madde-14-bildirim-24-72-saat-zaten-yururlukte": ["CRA Madde 14: 24/72 Saat Bildirim Yürürlükte"],
  "/en/blog/blog-what-is-the-cra-are-non-eu-software-makers-in-scope": ["What Is the CRA? Are Non-EU Software Makers in Scope?"],
  "/en/blog/blog-cra-article-14-reporting-clock-already-running": ["CRA Article 14: The 24/72-Hour Reporting Clock"],
  "/blog/blog-ai-act-yuksek-risk-ertelendi-ama-2-aralik-2026-iki-yeni-yasak-geliyor": ["AI Act: Yüksek Risk Ertelendi, İki Yeni Yasak Geldi"],
  "/en/blog/blog-ai-act-high-risk-delayed-two-new-prohibitions-from-december-2026": ["AI Act: High-Risk Delayed, Two New Prohibitions"],
  "/blog/blog-dijital-urun-pasaportu-zorunlu-mu-henuz-hicbir-urun-icin-degil": ["Dijital Ürün Pasaportu Zorunlu mu? Henüz Değil"],
  "/en/blog/blog-is-the-digital-product-passport-mandatory-not-for-any-product-yet": ["Is the Digital Product Passport Mandatory? Not Yet"],
  "/blog/blog-csrd-esikleri-degisti-450-milyon-euro-ve-1000-calisan": ["CSRD Eşikleri Değişti: 450 Milyon € ve 1.000 Çalışan"],
  "/en/blog/blog-csrd-thresholds-changed-eur-450-million-and-1000-employees": ["CSRD Thresholds: EUR 450 Million and 1,000 Employees"],
  "/blog/blog-cbam-ets-karbon-maliyet-optimizasyonu": ["CBAM (SKDM) ve ETS: Karbon Maliyeti Optimizasyonu"],
  "/blog/blog-cbam-gomulu-emisyon-nasil-hesaplanir": ["SKDM (CBAM) Gömülü Emisyon Nasıl Hesaplanır? 2026"],
  "/blog/blog-cbam-nedir-avrupanin-karbon-kacagina-yaniti": ["SKDM (CBAM) Nedir? Sınırda Karbon Düzenlemesi"],
  "/blog/blog-cross-border-patient-referrals": ["Sınır Ötesi Hasta Yönlendirmesi: 2026 Rehberi"],
  "/blog/blog-custom-software-solutions": ["Özel Yazılım: Fikirden Üretime Mühendislik"],
  "/blog/blog-doctor-referral-network": ["Doktor Yönlendirme Ağları Beklemeyi Nasıl Kısaltır?"],
  "/blog/blog-dora-nedir-finansal-sektorde-dijital-operasyonel-dayaniklilik": ["DORA Nedir? Finansta Dijital Dayanıklılık Tüzüğü"],
  "/blog/blog-doranin-kritik-gereksinimleri-yonetim-test-ve-ucuncu-taraflar": ["DORA'nın Kritik Gereksinimleri: Yönetim ve Test"],
  "/blog/blog-efatura-gecis-rehberi-2026": ["E-Fatura Geçiş Rehberi 2026: Kimler Zorunlu?"],
  "/blog/blog-efatura-e-arsiv-farklari": ["E-Fatura ve E-Arşiv Arasındaki Farklar [Tablo]"],
  "/blog/blog-embedded-systems-reliability": ["Sağlık Cihazlarında Gömülü Sistem Güvenilirliği"],
  "/blog/blog-gdpr-kapsam-testi": ["GDPR Türkiye'de Zorunlu mu? Kapsam Testi"],
  "/blog/blog-isg-risk-degerlendirme-raporu": ["İSG Risk Değerlendirme Raporu Nasıl Hazırlanır?"],
  "/blog/blog-karbon-vergisi-donemi-cbam-sirket-stratejisini-nasil-degistiriyor": ["Karbon Vergisi Dönemi: CBAM Stratejiyi Değiştiriyor"],
  "/blog/blog-kvkk-cezalari-2026": ["2026 KVKK Cezaları Ne Kadar? Güncel Tarife"],
  "/blog/blog-nis2-direktifi-nedir-avrupanin-yeni-siber-guvenlik-cercevesi": ["NIS2 Direktifi Nedir? Yeni Siber Güvenlik Çerçevesi"],
  "/blog/blog-robotic-surgery-control": ["Cerrahi Robotlarda Hassas Konumlandırma ve Kontrol"],
  "/blog/blog-tedarik-zincirinde-risk-yonetimi-eudryi-operasyonel-avantaja-cevirmek": ["EUDR ile Tedarik Zincirinde Risk Yönetimi"],
  "/blog/blog-yonetim-kurulu-icin-nis2-siber-guvenlikte-hesap-verebilirlik": ["Yönetim Kurulu İçin NIS2: Hesap Verebilirlik"],
  "/blog/blog-cbam-varsayilan-degerler-2026-1740-duzeltmesi": ["CBAM Varsayılan Değerleri: 2026/1740 Ne Değiştirdi?"],
  "/blog/blog-cbam-veri-vermeyen-ihracatci-ne-oder-cezali-ek": ["CBAM'de Veri Vermeyen İhracatçı Ne Öder?"],
  "/blog/blog-skdm-cbam-raporu-nasil-hazirlanir-ihracatci-icin-adim-adim": ["SKDM (CBAM) Raporu Nasıl Hazırlanır? Adım Adım"],
  "/blog/blog-dora-turk-yazilim-firmasini-baglar-mi-ab-bankasina-hizmet-veren-tedarikci": ["DORA Türk Yazılım Firmasını Bağlar mı? Madde 28–30"],
  "/en/blog/blog-doras-critical-requirements-governance-testing-and-third-parties": ["DORA's Critical Requirements: Governance and Testing"],
  "/en/blog/blog-risk-management-in-the-supply-chain-turning-eudr-into-an-operational": ["Supply Chain Risk Management under the EUDR"],
  "/en/blog/blog-the-cbam-compliance-journey-from-data-collection-to-declaration": ["The CBAM Compliance Journey: Data to Declaration"],
  "/en/blog/blog-the-dora-compliance-journey-from-inventory-to-resilience-testing": ["The DORA Compliance Journey: Inventory to Testing"],
  "/en/blog/blog-the-era-of-carbon-pricing-how-cbam-changes-corporate-strategy": ["Carbon Pricing: How CBAM Changes Corporate Strategy"],
  "/en/blog/blog-the-eudr-compliance-journey-from-traceability-to-due-diligence": ["The EUDR Compliance Journey: To Due Diligence"],
  "/en/blog/blog-the-nis2-compliance-journey-from-scope-to-incident-reporting": ["The NIS2 Compliance Journey: To Incident Reporting"],
  "/en/blog/blog-what-is-eudr-a-new-framework-for-deforestation-free-products": ["What Is EUDR? Deforestation-Free Products Explained"],
  "/en/blog/blog-what-is-the-nis2-directive-europes-updated-cybersecurity-framework": ["What Is the NIS2 Directive? EU Cybersecurity Rules"],
  "/en/blog/blog-cbam-what-exporters-pay-without-real-data": ["What Does an Exporter Pay Without Real CBAM Data?"],
  "/en/blog/blog-case-referrals-between-lawyers": ["Case Referrals Between Lawyers, on Record"],
};

/** Aynı içeriğin TR ve EN adresleri. hreflang ve dil düğmesi buradan okur. */
const ciftler: [string, string][] = [
  ["/", "/en"],
  ["/cozumler", "/en/solutions"],
  ["/hizmetler", "/en/services"],
  ["/magaza", "/en/store"],
  ["/ai-fabric", "/en/ai-fabric"],
  ["/blog", "/en/blog"],
  ["/galeri", "/en/gallery"],
  ["/hakkimizda", "/en/about"],
  ["/iletisim", "/en/contact"],
  ["/guven", "/en/trust"],
  ["/guncellemeler", "/en/updates"],
  ["/sektor/saglik", "/en/sector/health"],
  ["/sektor/hukuk", "/en/sector/legal"],
  ["/sektor/ab-uyum", "/en/sector/eu-compliance"],
  ["/sektor/isletme", "/en/sector/business"],
  ...["lapaglia", "emotice", "tonsora", "paletra", "aylora", "helialoop", "juriloop", "eco-report"].map(
    (s): [string, string] => [`/cozumler/${s}`, `/en/solutions/${s}`],
  ),
  ...(
    [
      ["cra-nedir-ab-ye-yazilim-satan-uretici-kapsamda-mi", "what-is-the-cra-are-non-eu-software-makers-in-scope"],
      ["cra-madde-14-bildirim-24-72-saat-zaten-yururlukte", "cra-article-14-reporting-clock-already-running"],
      ["ai-act-yuksek-risk-ertelendi-ama-2-aralik-2026-iki-yeni-yasak-geliyor", "ai-act-high-risk-delayed-two-new-prohibitions-from-december-2026"],
      ["dijital-urun-pasaportu-zorunlu-mu-henuz-hicbir-urun-icin-degil", "is-the-digital-product-passport-mandatory-not-for-any-product-yet"],
      ["csrd-esikleri-degisti-450-milyon-euro-ve-1000-calisan", "csrd-thresholds-changed-eur-450-million-and-1000-employees"],
      ["cbam-varsayilan-degerler-2026-1740-duzeltmesi", "cbam-default-values-corrected-2026-1740"],
      ["cbam-veri-vermeyen-ihracatci-ne-oder-cezali-ek", "cbam-what-exporters-pay-without-real-data"],
      ["cbam-50-ton-muafiyeti-kimin-tonaji-sayilir", "cbam-50-tonne-exemption-whose-tonnage-counts"],
      ["hasta-sevkinde-whatsapp-neden-yetmiyor", "why-whatsapp-is-not-enough-for-patient-referrals"],
      ["sevk-notunda-olmasi-gerekenler", "what-a-good-referral-note-should-contain"],
      ["hekimler-arasi-is-birliginde-hasta-verisi", "protecting-patient-data-in-physician-collaboration"],
      ["avukatlar-arasi-dava-yonlendirme", "case-referrals-between-lawyers"],
      ["hukuk-burosunda-dijital-is-birligi-ve-sir-saklama", "digital-collaboration-and-confidentiality-in-law-firms"],
      ["cmk-gorevlerini-ve-durusma-takvimini-yonetmek", "managing-court-dates-and-duty-assignments-in-one-place"],
      ["cbam-nedir-avrupanin-karbon-kacagina-yaniti", "what-is-cbam-europes-response-to-carbon-leakage"],
      ["cbam-uyum-sureci-veri-toplamadan-beyana", "the-cbam-compliance-journey-from-data-collection-to-declaration"],
      ["karbon-vergisi-donemi-cbam-sirket-stratejisini-nasil-degistiriyor", "the-era-of-carbon-pricing-how-cbam-changes-corporate-strategy"],
      ["dora-nedir-finansal-sektorde-dijital-operasyonel-dayaniklilik", "what-is-dora-digital-operational-resilience-in-finance"],
      ["dora-uyum-sureci-envanterden-dayaniklilik-testine", "the-dora-compliance-journey-from-inventory-to-resilience-testing"],
      ["doranin-kritik-gereksinimleri-yonetim-test-ve-ucuncu-taraflar", "doras-critical-requirements-governance-testing-and-third-parties"],
      ["eudr-nedir-ormansizlasmasiz-urunler-icin-yeni-cerceve", "what-is-eudr-a-new-framework-for-deforestation-free-products"],
      ["eudr-uyum-sureci-izlenebilirlikten-durum-tespitine", "the-eudr-compliance-journey-from-traceability-to-due-diligence"],
      ["tedarik-zincirinde-risk-yonetimi-eudryi-operasyonel-avantaja-cevirmek", "risk-management-in-the-supply-chain-turning-eudr-into-an-operational"],
      ["nis2-direktifi-nedir-avrupanin-yeni-siber-guvenlik-cercevesi", "what-is-the-nis2-directive-europes-updated-cybersecurity-framework"],
      ["nis2-uyum-sureci-kapsam-analizinden-olay-bildirimine", "the-nis2-compliance-journey-from-scope-to-incident-reporting"],
      ["yonetim-kurulu-icin-nis2-siber-guvenlikte-hesap-verebilirlik", "nis2-for-the-board-accountability-for-cyber-risk"],
    ] as [string, string][]
  ).map(([t, e]): [string, string] => [`/blog/blog-${t}`, `/en/blog/blog-${e}`]),
];

export const yolDuzelt = (yol: string) => yol.replace(/[?#].*$/, "").replace(/\/$/, "") || "/";

/** Bu sayfanın TR ve EN adresi; karşılığı yoksa undefined. */
export function dilCifti(yol: string) {
  const y = yolDuzelt(yol);
  const c = ciftler.find(([t, e]) => t === y || e === y);
  return c && { tr: c[0], en: c[1] };
}

export function baslikYap(yol: string, title?: string) {
  const o = ozel[yolDuzelt(yol)]?.[0];
  if (o) return o;
  if (!title) return "Nechh Robotics";
  for (const ek of [" | Nechh Robotics", " | Nechh"]) if ((title + ek).length <= 60) return title + ek;
  return title;
}

export function aciklamaYap(yol: string, description = "") {
  const d = ozel[yolDuzelt(yol)]?.[1] ?? description.replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
  if (d.length <= 158) return d;
  // Önce cümle sonundan, olmazsa kelime sonundan kes.
  const cumle = d.slice(0, 158).match(/^.*[.!?](?=\s)/)?.[0];
  if (cumle && cumle.length >= 90) return cumle;
  return `${d.slice(0, 155).replace(/\s+\S*$/, "").replace(/[,;:–—-]+$/, "")}…`;
}
