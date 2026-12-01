export type Product = {
  slug: "helialoop" | "juriloop" | "eco-report" | "tonsora" | "paletra" | "aylora" | "lapaglia" | "emotice";
  name: string;
  /** 13 Eki 2026: sayfa <title> metni. Ürün adı tek başına aranan kelimeyi taşımıyorsa doldurulur
   *  (Eco-Report başlığında ne CBAM ne SKDM vardı). Boşsa `name` kullanılır. */
  seoTitle?: string;
  eyebrow: string;
  category: string;
  summary: string;
  longDescription: string;
  useCase: string;
  tone: "health" | "legal" | "compliance" | "operations" | "cosmic" | "beauty";
  externalUrl: string;
  externalLabel: string;
  /** Mağaza bağlantıları. 31 Ağu 2026 — HER BİRİ TEK TEK ÖLÇÜLDÜ.
   *  Olmayan mağaza için alan BOŞ BIRAKILIR; "yakında" yazılmaz.
   *  Sebep: helialoop.com altbilgisi Android'i "Yakında" gösteriyordu ve
   *  uygulama aylardır yayındaydı — hekim siteye bakıp vazgeçiyordu. */
  stores?: { play?: string; appStore?: string };
  principles: { label: string; detail: string }[];
  /** 4 Eki 2026: urunun icindeki mevzuat modulleri. Site uruni OLDUGUNDAN FAZLA gostermez;
   *  her kalem modulun kendi sinir cumlesiyle uyumludur (hazirlik taslagi, hukuki gorus degil).
   *  Yeni modul canliya alindiginda BURAYA eklenir, yoksa sitede gorunmez. */
  modules?: {
    name: string;
    basis: string;
    detail: string;
    /** Varsa: sitedeki GERCEK paketin slug'i (paketler listesinden dogrulanir). */
    paket?: string;
    /** Paketi olmayan modul icin uygulamadaki ekran. "Yakinda paket" YAZILMAZ. */
    uygulama?: string;
  }[];
};

export const assets = {
  hero: "/medya/hero.webp",
  aiFabric: "/medya/ai-fabric.webp",
  mark: "/medya/nechh-amblem-96.webp",
};

const trUrunler: Product[] = [
  {
    slug: "helialoop",
    name: "HeliaLoop",
    eyebrow: "01 / Sağlık",
    category: "Profesyonel yönlendirme ağı",
    summary:
      "Doktorlar ve klinisyenler arasındaki yönlendirme sürecini daha görünür ve koordineli hale getiren çalışma alanı.",
    longDescription:
      "HeliaLoop, profesyoneller arasında randevu ve hasta yönlendirme akışlarını daha düzenli yönetmek için tasarlanan bir ağ deneyimidir. Amaç, dağınık iletişim kanallarındaki operasyonel kopuklukları azaltmaktır.",
    useCase: "Klinik yönlendirme ve randevu koordinasyonu",
    tone: "health",
    externalUrl: "https://play.google.com/store/apps/details?id=com.helialoop.app", // 11 Kas 2026: helialoop.com Vercel durdurdu
    externalLabel: "HeliaLoop · Google Play",
    // Play: HTTP 200 (com.helialoop.app) · App Store: arama 0 sonuc -> yok
    stores: { play: "https://play.google.com/store/apps/details?id=com.helialoop.app" },
    principles: [
      { label: "Koordinasyon", detail: "Yönlendirme adımlarını tek bir çalışma akışında toplama yaklaşımı." },
      { label: "Görünürlük", detail: "Süreçteki sonraki adımı ve sorumluluk bağlamını netleştirme odağı." },
      { label: "Sektör bağlamı", detail: "Sağlık profesyonellerinin iş birliği ritmine göre kurgulanmış deneyim." },
    ],
  },
  {
    slug: "juriloop",
    name: "JuriLoop",
    eyebrow: "02 / Hukuk",
    category: "Mesleki iş birliği ağı",
    summary:
      "Avukatların dava yönlendirme ve mesleki iş birliği süreçlerini düzenleyen odaklı dijital ağ.",
    longDescription:
      "JuriLoop, hukuk profesyonelleri arasındaki dava yönlendirme ve çalışma koordinasyonunu daha izlenebilir biçimde ele almak için tasarlanmıştır. Mesleki iş birliğinde bağlamı koruyan bir çalışma alanı sunar.",
    useCase: "Dava yönlendirme ve mesleki koordinasyon",
    tone: "legal",
    externalUrl: "https://play.google.com/store/apps/details?id=com.nechh.juriloop", // 11 Kas 2026: juriloop.com Vercel durdurdu
    externalLabel: "JuriLoop · Google Play",
    // Play: HTTP 200 (com.nechh.juriloop) · App Store: arama 0 sonuc -> yok
    stores: { play: "https://play.google.com/store/apps/details?id=com.nechh.juriloop" },
    principles: [
      { label: "Bağlam", detail: "Her görevin hangi ihtiyaç ve sorumlulukla ilişkili olduğunu koruma yaklaşımı." },
      { label: "İş birliği", detail: "Meslektaşlar arası yönlendirmeyi daha düzenli bir akışta ele alma odağı." },
      { label: "Süreç", detail: "Görüşme, yönlendirme ve takip gibi adımları daha görünür kılma hedefi." },
    ],
  },
  {
    slug: "eco-report",
    name: "Nechh Eco-Report",
    seoTitle: "Eco-Report: CBAM (SKDM) ve AB Uyum Dosyası Asistanı",
    eyebrow: "03 / CBAM · SKDM",
    category: "Karbon uyum asistanı",
    summary:
      "AB uyum dosyalarını kaynaklı ve denetlenebilir biçimde hazırlayan asistan: CBAM (SKDM, Sınırda Karbon Düzenleme Mekanizması) gömülü emisyon hesabıyla başlar, sekiz mevzuat modülüyle sürer.",
    longDescription:
      "Nechh Eco-Report, ihracatçıların ve yazılım üreticilerinin AB uyum hazırlığında veriyi toplamasına, kontrol etmesine ve her kararı resmî metne dayandırmasına yardımcı olur. Mevzuat verisi AB Resmî Gazetesi ve mevzuat.gov.tr metinlerinden makineyle çekilir; değişiklikler otomatik izlenir. Hazırlık taslağı üretir: akredite doğrulayıcının, resmî beyanın ya da hukuki görüşün yerine geçmez. Bir soru cevaplanmadığında ürün tahmin etmez, 'karar verilemedi' der ve neyin eksik olduğunu yazar.",
    useCase: "AB uyum dosyası hazırlığı ve iç kontrol (8 mevzuat modülü)",
    tone: "compliance",
    externalUrl: "https://ecoreport.nechhrobotics.com",
    externalLabel: "Eco-Report'u aç",
    principles: [
      { label: "Kaynaklı çalışma", detail: "Hesap ve girdi kaynaklarının görünür tutulmasına odaklanır." },
      { label: "Denetlenebilirlik", detail: "Hazırlık sürecindeki veriyi ve adımları izlenebilir biçimde ele alır." },
      { label: "Sınırların açıklığı", detail: "Resmî doğrulama ve beyan sorumluluklarından açıkça ayrışır." },
    ],
    modules: [
      { name: "CBAM", basis: "Tüzük (AB) 2023/956 + 2025/2621 (düz. 2026/1740)", detail: "Sınırda Karbon Düzenleme Mekanizması (SKDM): gömülü emisyon hesabı, 50 ton de minimis eşiği ve kesin dönem beyan hazırlığı." , paket: "cbam-girisimci-kiti", uygulama: "https://ecoreport.nechhrobotics.com/" },
      { name: "EUDR", basis: "Tüzük (AB) 2023/1115 (Ek I değ. 2026/2102)", detail: "Emtia/ürün kapsamı, ülke risk sınıfı, geolokasyon ve DDS hazırlığı.", paket: "eudr-operator-hazirlik-kiti", uygulama: "https://ecoreport.nechhrobotics.com/" },
      { name: "AI Act", basis: "Tüzük (AB) 2024/1689 (değ. 2026/1744)", detail: "Yasak uygulama, yüksek risk ve şeffaflık sınıflandırması; Ek IV teknik dosya listesi.", paket: "ai-act-sistem-hazirlik-kiti", uygulama: "https://ecoreport.nechhrobotics.com/" },
      { name: "Dijital Ürün Pasaportu", basis: "ESPR — Tüzük (AB) 2024/1781", detail: "Delege tüzük durumu bilinmeden zorunluluk iddia etmez; Ek III veri unsurları hazırlığı.", paket: "dpp-hazirlik-kiti", uygulama: "https://ecoreport.nechhrobotics.com/" },
      { name: "CSRD / ESRS", basis: "Direktif (AB) 2022/2464 (Omnibus I 2026/470)", detail: "Eşik kontrolü (450 M € ve 1.000 çalışan) ve değer zincirinde bilgi verme sınırınız.", paket: "csrd-kapsam-ve-deger-zinciri-kiti", uygulama: "https://ecoreport.nechhrobotics.com/" },
      { name: "NIS2", basis: "Direktif (AB) 2022/2555", detail: "Temel/önemli varlık ayrımı, md. 21 önlemleri ve 24/72 saat bildirim zinciri.", paket: "nis2-kurulus-hazirlik-kiti", uygulama: "https://ecoreport.nechhrobotics.com/" },
      { name: "CRA", basis: "Tüzük (AB) 2024/2847 (EHDS 2025/327 ile)", detail: "Ürün sınıfı ve uygunluk yolu; AB'ye yazılım satan üretici doğrudan kapsamdadır.", paket: "cra-uretici-hazirlik-kiti", uygulama: "https://ecoreport.nechhrobotics.com/" },
      { name: "KVKK + GDPR", basis: "6698 sayılı Kanun (değ. 7499) + Tüzük (AB) 2016/679", detail: "İki rejim ayrı ayrı; yurt dışına aktarım yolu ve AB temsilcisi gerekliliği." , paket: "kvkk-sablon-paketi", uygulama: "https://ecoreport.nechhrobotics.com/" },
    ],
  },
  {
    slug: "tonsora",
    name: "TONSORA",
    eyebrow: "04 / Operasyon",
    category: "Salon randevu yönetimi",
    summary:
      "Berber ve kuaför salonları için müşteri, ekip, hizmet ve randevu ritmini tek yerde düzenleyen uygulama.",
    longDescription:
      "TONSORA, salonların günlük operasyonunu daha düzenli yönetebilmesi için randevu, müşteri, personel ve hizmet bilgisini aynı akışta buluşturur. Kâğıt defter ve karışan saatlere karşı sade bir operasyon yüzeyi hedefler.",
    useCase: "Randevu, müşteri ve ekip operasyonu",
    tone: "operations",
    // ⚠️ Burasi yalnizca App Store'a gidiyordu; Android kullanicisi Apple
    // sayfasina dusuyordu. Artik iki magaza da asagidaki rozetlerde.
    externalUrl: "https://apps.apple.com/tr/app/tonsora/id6796261153",
    externalLabel: "TONSORA'yı indir",
    stores: {
      play: "https://play.google.com/store/apps/details?id=com.nechhrobotics.tonsora",
      appStore: "https://apps.apple.com/tr/app/tonsora/id6796261153",
    },
    principles: [
      { label: "Ritim", detail: "Günün randevu akışını kolay izlenir bir düzende tutmayı hedefler." },
      { label: "Operasyon", detail: "Müşteri, hizmet ve ekip bilgisini aynı çalışma bağlamında toplar." },
      { label: "Sadelik", detail: "Yoğun salon temposunda kolay kavranan bir deneyim sunar." },
    ],
  },
  {
    // 18 Eyl 2026 — Hasan: Play rozeti inceleme sürerken eklensin. Bağlantı onaya kadar 404 döner
    // (18 Eyl 15:5x ölçüldü). 1 Eki 2026: App Store'da 1.0.1 yayında (itunes lookup ile ölçüldü) → appStore eklendi.
    slug: "paletra",
    name: "PALETRA",
    eyebrow: "05 / Kiralama",
    category: "Ekipman kiralama yönetimi",
    summary:
      "İş makinesi ve ekipman kiralayan işletmeler için makine, müşteri, sözleşme, iade ve alacağı telefonda tek yerde tutan uygulama.",
    longDescription:
      "PALETRA, hangi makinenin kimde olduğunu, ne zaman döneceğini ve kimden ne kadar alacak kaldığını kâğıt defter ve dağınık telefon notları yerine tek ekranda gösterir. Kiralama başlarken sayaç ve fotoğraf alınır, müşteri telefonda imzalar, sözleşme PDF olarak hazırlanır. İade günü sayaç ve hasar notu girilir, tutar hesaplanır, iade tutanağı çıkar; kalan alacak WhatsApp'tan hatırlatılır. Bakım planı motor saatine veya kilometreye göre uyarır; aylık ciro ve makine başına doluluk raporlanır. Her makinenin aylık müsaitlik takvimi hangi gün kirada, rezerve ya da boş olduğunu gösterir; 30 günden uzun süredir kiralanmayan makine Bugün ekranında uyarı olarak çıkar. İnternet gerekmeden çalışır; kayıtlar sunucuda değil telefonda veya tablette durur, tek dosyalık yedekle yeni cihaza taşınır. Android, iPhone ve iPad'de; Türkçe, İngilizce ve Arapça kullanılır. PALETRA™, Nechh Robotics şirketinin ticari markasıdır.",
    useCase: "Kiralama sözleşmesi, iade ve tahsilat takibi",
    tone: "operations",
    externalUrl: "https://play.google.com/store/apps/details?id=com.nechhrobotics.paletra",
    externalLabel: "PALETRA'yı indir",
    stores: {
      play: "https://play.google.com/store/apps/details?id=com.nechhrobotics.paletra",
      appStore: "https://apps.apple.com/tr/app/id6813489781",
    },
    principles: [
      { label: "Sahada imza", detail: "Müşteri makineyi teslim alırken telefonda imzalar; sözleşme ve iade tutanağı PDF olarak hazırlanır." },
      { label: "Kaçan alacak yok", detail: "Geciken iade ve kalan tutar görünür; hatırlatma WhatsApp'tan tek dokunuşla gider." },
      { label: "Boş makine görünür", detail: "Müsaitlik takvimi ve 30 günü geçen boşta makine uyarısı; hangi makinenin para kazanmadığı tek bakışta." },
      { label: "Veri sizde, internet şart değil", detail: "Hesap açmak gerekmez, şantiyede çekmese de çalışır; kayıtlar cihazda tutulur, yedek tek dosyayla alınıp geri yüklenir." },
    ],
  },
  {
    // 7 Eki 2026 — Hasan: anasayfa urun izgarasinda 06 olarak gorunsun; tanitim videosu Galeri'de.
    // Tuketici urunu (astroloji/fal), B2B modullerden farkli; tone "cosmic". Play CANLI (olculdu).
    // 27 Eki 2026: Apple 4.3(b) ile reddetti, Hasan karari yalniz Android -> appStore BOS ("yakinda" yazilmaz).
    slug: "aylora",
    name: "AYLORA",
    eyebrow: "06 / Astroloji",
    category: "Astroloji ve fal rehberi",
    summary:
      "Doğum haritası, günlük gökyüzü yorumu, kahve falı ve tarot gibi içerikleri tek uygulamada toplayan kişisel astroloji rehberi.",
    longDescription:
      "AYLORA, astroloji ve fal içeriklerini sade ve ferah bir deneyimde buluşturan tüketici uygulamasıdır. Doğum haritası, günün gökyüzü yorumu, kahve falı, tarot, rüya yorumu ve motivasyon gibi bölümleri kişiye göre üretir; her gün yeni içerik gelir. Kahve falı önceki fincanlarındaki sembolleri hatırlar; AI Kâhin soruları doğum haritanı bilerek cevaplar. Kayıtlar cihazda tutulur, hesap açmak gerekmez. Türkçe, İngilizce ve Arapça kullanılır. Eğlence ve kişisel içgörü amaçlıdır; profesyonel danışmanlığın yerine geçmez. AYLORA™, Nechh Robotics şirketinin ticari markasıdır.",
    useCase: "Günlük astroloji ve fal içeriği",
    tone: "cosmic",
    externalUrl: "https://play.google.com/store/apps/details?id=com.nechhrobotics.aylora",
    externalLabel: "AYLORA'yı indir",
    stores: {
      play: "https://play.google.com/store/apps/details?id=com.nechhrobotics.aylora",
    },
    principles: [
      { label: "Kişiye özel", detail: "Doğum haritası ve günün gökyüzüne göre içerik kişiye göre üretilir; günlük tekrar etmez." },
      { label: "Ferah deneyim", detail: "İç karartmayan, sade ve okunur pastel bir arayüz; üç dilde (TR/EN/AR)." },
      { label: "Veri cihazda", detail: "Hesap gerekmez; kayıtlar telefonda tutulur, sunucuda değil." },
    ],
  },
  {
    // 1 Ara 2026: Play 200, App Store 1.1.3 (itunes lookup) — iki mağaza da yayında, ölçüldü.
    // Metin kaynagi: C:\LaPaglia\store\MAGAZA-METINLERI.md (uygulamada olmayan sey yazilmaz).
    slug: "lapaglia",
    name: "LaPaglia",
    eyebrow: "07 / Evcil hayvan",
    category: "Evcil hayvan karnesi, kayıp ve sahiplendirme",
    summary:
      "Evcil hayvanın sağlık karnesi ve hatırlatmaları; ücretsiz kayıp/bulundu ve sahiplendirme ilanları tek uygulamada.",
    longDescription:
      "LaPaglia; evcil hayvanının sağlık karnesini tuttuğun, kaybolan bir hayvan için ilan verdiğin ve güvenli sahiplendirme yaptığın sade bir uygulamadır. Aşı, ilaç, kontrol ve kilo kayıtları belge ve fotoğrafla tutulur; aşı, ilaç ve kontrol için hatırlatma kurulur, veterinerle paylaşılacak PDF bakım raporu hazırlanır. Kedi ve köpeğin yanında kuş, tavşan, gelincik, hamster, kobay, sürüngen ve balık da desteklenir. Kayıp/bulundu ve sahiplendirme ilanları ücretsizdir; ilan ev adresini değil yalnız yaklaşık bölgeyi gösterir, telefon numarası görünmez, para isteyen ilanlar otomatik durdurulur. Abonelik bitse bile kayıtlar silinmez, kilitlenmez. Reklam ve veri satışı yoktur. Türkçe, İngilizce ve Arapça kullanılır. LaPaglia teşhis koymaz, ilaç önermez; sağlık kararları için veteriner hekime danışılmalıdır.",
    useCase: "Evcil hayvan sağlık kaydı ve güvenli ilan",
    tone: "health",
    externalUrl: "https://play.google.com/store/apps/details?id=com.nechhrobotics.lapaglia",
    externalLabel: "LaPaglia'yı indir",
    stores: {
      play: "https://play.google.com/store/apps/details?id=com.nechhrobotics.lapaglia",
      appStore: "https://apps.apple.com/app/id6830633195",
    },
    principles: [
      { label: "Kayıtlar senin", detail: "Abonelik bitse bile kayıtlar silinmez, kilitlenmez; görmek, düzeltmek ve dışa aktarmak her zaman ücretsiz." },
      { label: "Ücretsiz ilan", detail: "Kayıp/bulundu ve sahiplendirme ilanı, başvuru ve sohbet ücretsiz; hayvan satışı yok." },
      { label: "Güvenli konum", detail: "İlan ev adresini değil yaklaşık bölgeyi gösterir; telefon numarası görünmez, her ilanda Şikâyet et ve Engelle." },
    ],
  },
  {
    // 1 Ara 2026 — iki mağazada 1.3.0 yayında (ölçüldü). Metin kaynağı: emotice/docs/MAGAZA-METINLERI.json.
    slug: "emotice",
    name: "Emotice",
    eyebrow: "08 / Güzellik",
    category: "Cilt bakımı ve içerik tarama",
    summary:
      "Aldığınız ürünün içeriğini dolabınızdaki ürünlerle birlikte okuyan, cildinizi bölge bölge anlatan ve 30 günlük bakım planı çıkaran uygulama.",
    longDescription:
      "Emotice, ürünün barkodundan ya da içerik listesinden retinol, AHA/BHA ve parfüm gibi içerikleri sade bir dille anlatır; dolabınızdaki ürünlerle birlikte kullanırken dikkat gereken noktaları gösterir. Ürüne puan vermez, marka önermez, ürün satmaz. Fotoğraf analizinde cildinize puan vermez; parlama, belirgin gözenek, kızarıklık ve kuru görünüm gibi gözle görülen özellikleri bölge bölge anlatır. Cevaplarınıza göre 30 günlük bir plan çıkarır. Ürün tarama ücretsiz ve sınırsızdır. Hesap gerekmez; kayıtlar telefonda durur, fotoğraf yalnızca analiz istediğinizde ve izin verdiğinizde gönderilir. Türkçe, İngilizce ve Arapça kullanılır. Teşhis koymaz, tedavi önermez. Emotice™, Nechh Robotics'in ticari markasıdır.",
    useCase: "İçerik tarama ve günlük cilt bakımı",
    tone: "beauty",
    externalUrl: "https://play.google.com/store/apps/details?id=com.nechhrobotics.emotice",
    externalLabel: "Emotice'i indir",
    stores: {
      play: "https://play.google.com/store/apps/details?id=com.nechhrobotics.emotice",
      appStore: "https://apps.apple.com/app/id6826675171",
    },
    principles: [
      { label: "Dolabınızla birlikte", detail: "Yeni ürünü tek başına değil, elinizdeki ürünlerle birlikte okur; dikkat gereken içerikleri gösterir." },
      { label: "Skor yok, abartı yok", detail: "Cilde puan verilmez, “cilt yaşı” uydurulmaz; yalnızca gözle görülen özellikler anlatılır." },
      { label: "Hesap yok", detail: "Profil, kayıt ve fotoğraflar telefonda durur; reklam ve takip aracı bulunmaz." },
    ],
  },
];

/** Katalog sırası (1 Ara 2026): önce iki mağazada birden yayında olan uygulamalar. Numara buradan üretilir. */
const URUN_SIRASI: Product["slug"][] = ["lapaglia", "emotice", "tonsora", "paletra", "aylora", "helialoop", "juriloop", "eco-report"];

function sirala(liste: Product[]): Product[] {
  return URUN_SIRASI.map((slug, i) => {
    const urun = liste.find((u) => u.slug === slug)!;
    return { ...urun, eyebrow: urun.eyebrow.replace(/^\d+/, String(i + 1).padStart(2, "0")) };
  });
}

export const products = sirala(trUrunler);

export function getProduct(slug?: string) {
  const aliases: Record<string, Product["slug"]> = {
    "cbam-assistant": "eco-report",
    "eco-report": "eco-report",
    helialoop: "helialoop",
    juriloop: "juriloop",
    tonsora: "tonsora",
    paletra: "paletra",
    aylora: "aylora",
    lapaglia: "lapaglia",
    emotice: "emotice",
  };
  return products.find((product) => product.slug === aliases[slug ?? ""]);
}

export const navItems = [
  { label: "Uygulamalar", href: "/cozumler" },
  { label: "Uyum Araçları", href: "/magaza" },
  { label: "Hizmetler", href: "/hizmetler" },
  { label: "Nasıl Çalışıyoruz", href: "/ai-fabric" },
  { label: "Kaynaklar", href: "/blog" },
  { label: "Hakkımızda", href: "/hakkimizda" },
  { label: "İletişim", href: "/iletisim" },
];

export const englishNavItems = [
  { label: "Apps", href: "/en/solutions" },
  { label: "Compliance Tools", href: "/en/store" },
  { label: "Services", href: "/en/services" },
  { label: "How We Work", href: "/en/ai-fabric" },
  { label: "Resources", href: "/en/blog" },
  { label: "About", href: "/en/about" },
  { label: "Contact", href: "/en/contact" },
];

const enUrunler: Product[] = [
  {
    slug: "helialoop",
    name: "HeliaLoop",
    eyebrow: "01 / Health",
    category: "Professional referral network",
    summary: "A focused workspace for clinicians to make referral coordination more visible and organized.",
    longDescription: "HeliaLoop is designed to bring appointment and patient referral work between professionals into a more structured operating context. The aim is to reduce operational friction across fragmented communication channels.",
    useCase: "Clinical referral and appointment coordination",
    tone: "health",
    externalUrl: "https://play.google.com/store/apps/details?id=com.helialoop.app", // 11 Kas 2026: helialoop.com Vercel durdurdu
    externalLabel: "HeliaLoop on Google Play",
    stores: { play: "https://play.google.com/store/apps/details?id=com.helialoop.app" },
    principles: [
      { label: "Coordination", detail: "An approach to gathering referral steps within one working flow." },
      { label: "Visibility", detail: "A focus on making the next step and responsibility context clearer." },
      { label: "Clinical context", detail: "An experience designed around the collaboration rhythm of health professionals." },
    ],
  },
  {
    slug: "juriloop",
    name: "JuriLoop",
    eyebrow: "02 / Legal",
    category: "Professional collaboration network",
    summary: "A focused digital network for lawyers to organize case referrals and professional collaboration.",
    longDescription: "JuriLoop is designed to help legal professionals handle case referrals and working coordination in a more traceable manner, while preserving the context of professional collaboration.",
    useCase: "Case referral and professional coordination",
    tone: "legal",
    externalUrl: "https://play.google.com/store/apps/details?id=com.nechh.juriloop", // 11 Kas 2026: juriloop.com Vercel durdurdu
    externalLabel: "JuriLoop on Google Play",
    stores: { play: "https://play.google.com/store/apps/details?id=com.nechh.juriloop" },
    principles: [
      { label: "Context", detail: "An approach to preserving why a task exists and how responsibility relates to it." },
      { label: "Collaboration", detail: "A clearer working flow for professional referrals among peers." },
      { label: "Process", detail: "A focus on making conversation, referral and follow-up steps more visible." },
    ],
  },
  {
    slug: "eco-report",
    name: "Nechh Eco-Report",
    eyebrow: "03 / CBAM",
    category: "Carbon compliance assistant",
    summary: "A structured working environment for preparing auditable CBAM carbon data with visible sources.",
    longDescription: "Nechh Eco-Report is designed to support exporters as they collect, review and work with facility and product data for CBAM preparation. It does not replace accredited verification or an official declaration.",
    useCase: "CBAM carbon-data preparation and internal review",
    tone: "compliance",
    externalUrl: "https://ecoreport.nechhrobotics.com",
    externalLabel: "Open Eco-Report",
    principles: [
      { label: "Source-aware work", detail: "A focus on keeping calculations and their input sources visible." },
      { label: "Auditability", detail: "A way to handle preparation data and process steps in a traceable form." },
      { label: "Clear boundaries", detail: "An explicit distinction from official verification and declaration responsibilities." },
    ],
    modules: [
      { name: "CBAM", basis: "Regulation (EU) 2023/956 + 2025/2621 (corr. 2026/1740)", detail: "Embedded emissions, the 50-tonne de minimis threshold and definitive-period reporting prep." , paket: "cbam-girisimci-kiti", uygulama: "https://ecoreport.nechhrobotics.com/" },
      { name: "EUDR", basis: "Regulation (EU) 2023/1115 (Annex I am. 2026/2102)", detail: "Commodity/product scope, country risk class, geolocation and DDS readiness." , uygulama: "https://ecoreport.nechhrobotics.com/" },
      { name: "AI Act", basis: "Regulation (EU) 2024/1689 (am. 2026/1744)", detail: "Prohibited practice, high-risk and transparency classification; Annex IV technical file list." , uygulama: "https://ecoreport.nechhrobotics.com/" },
      { name: "Digital Product Passport", basis: "ESPR — Regulation (EU) 2024/1781", detail: "Claims no obligation without a delegated act; Annex III data element readiness." , uygulama: "https://ecoreport.nechhrobotics.com/" },
      { name: "CSRD / ESRS", basis: "Directive (EU) 2022/2464 (Omnibus I 2026/470)", detail: "Threshold check (EUR 450m and 1,000 employees) and your value-chain disclosure limits." , uygulama: "https://ecoreport.nechhrobotics.com/" },
      { name: "NIS2", basis: "Directive (EU) 2022/2555", detail: "Essential vs important entity, Article 21 measures and the 24/72-hour reporting clock." , uygulama: "https://ecoreport.nechhrobotics.com/" },
      { name: "CRA", basis: "Regulation (EU) 2024/2847 (with EHDS 2025/327)", detail: "Product class and conformity route; selling software into the EU puts you in scope directly." , uygulama: "https://ecoreport.nechhrobotics.com/" },
      { name: "KVKK + GDPR", basis: "Law 6698 (am. 7499) + Regulation (EU) 2016/679", detail: "The two regimes separately; transfer route abroad and the EU representative duty." , paket: "kvkk-sablon-paketi", uygulama: "https://ecoreport.nechhrobotics.com/" },
    ],
  },
  {
    slug: "tonsora",
    name: "TONSORA",
    eyebrow: "04 / Operations",
    category: "Salon appointment management",
    summary: "An app that brings appointments, customers, teams and services into one salon operations flow.",
    longDescription: "TONSORA brings appointment, customer, staff and service information into the same working flow so salons can manage daily operations with greater clarity.",
    useCase: "Appointments, customers and team operations",
    tone: "operations",
    externalUrl: "https://apps.apple.com/tr/app/tonsora/id6796261153",
    externalLabel: "Download TONSORA",
    stores: {
      play: "https://play.google.com/store/apps/details?id=com.nechhrobotics.tonsora",
      appStore: "https://apps.apple.com/tr/app/tonsora/id6796261153",
    },
    principles: [
      { label: "Rhythm", detail: "A clear view of the appointment flow across a working day." },
      { label: "Operations", detail: "Customer, service and team information in one operating context." },
      { label: "Simplicity", detail: "An experience designed to remain legible during busy salon hours." },
    ],
  },
  {
    slug: "paletra",
    name: "PALETRA",
    eyebrow: "05 / Rental",
    category: "Equipment rental management",
    summary:
      "An app for construction machinery and equipment rental businesses that keeps machines, customers, contracts, returns and receivables in one place on the phone.",
    longDescription:
      "PALETRA shows which machine is with whom, when it is due back and how much each customer still owes — on one screen instead of a paper ledger. When a rental starts, the meter reading and photos are recorded, the customer signs on the phone and a contract PDF is prepared. On return, the meter and a damage note are entered, the amount is calculated and a return report is issued; the outstanding balance can be sent as a WhatsApp reminder. Maintenance plans alert by engine hours or kilometres, and monthly revenue and per-machine utilisation are reported. A monthly availability calendar shows which days each machine is rented, reserved or free, and machines not rented for more than 30 days appear as an alert on the Today screen. It works without internet; records stay on the phone or tablet rather than a server and move to a new device with a single backup file. On Android, iPhone and iPad; available in Turkish, English and Arabic. PALETRA™ is a trademark of Nechh Robotics.",
    useCase: "Rental contracts, returns and collections",
    tone: "operations",
    externalUrl: "https://play.google.com/store/apps/details?id=com.nechhrobotics.paletra",
    externalLabel: "Download PALETRA",
    stores: {
      play: "https://play.google.com/store/apps/details?id=com.nechhrobotics.paletra",
      appStore: "https://apps.apple.com/tr/app/id6813489781",
    },
    principles: [
      { label: "Signed on site", detail: "The customer signs on the phone at hand-over; contract and return report are produced as PDFs." },
      { label: "No missed receivables", detail: "Late returns and open balances stay visible; a WhatsApp reminder is one tap away." },
      { label: "Idle machines visible", detail: "Availability calendar and an alert for machines idle over 30 days — see at a glance which machine is not earning." },
      { label: "Your data, no internet needed", detail: "No account needed and it works without signal on site; records live on the device and are backed up and restored with a single file." },
    ],
  },
  {
    slug: "aylora",
    name: "AYLORA",
    eyebrow: "06 / Astrology",
    category: "Astrology and fortune guide",
    summary:
      "A personal astrology guide that brings birth chart, daily sky reading, coffee-cup reading and tarot into one app.",
    longDescription:
      "AYLORA brings astrology and fortune content into a calm, uncluttered consumer experience. It generates birth chart, daily sky reading, coffee-cup reading, tarot, dream interpretation and motivation sections personalised to you, with fresh content each day. The coffee-cup reading remembers symbols from your previous cups, and the AI Oracle answers questions with your birth chart in mind. Records stay on the device and no account is required. Available in Turkish, English and Arabic. It is for entertainment and personal insight and does not replace professional advice. AYLORA™ is a trademark of Nechh Robotics.",
    useCase: "Daily astrology and fortune content",
    tone: "cosmic",
    externalUrl: "https://play.google.com/store/apps/details?id=com.nechhrobotics.aylora",
    externalLabel: "Download AYLORA",
    stores: {
      play: "https://play.google.com/store/apps/details?id=com.nechhrobotics.aylora",
    },
    principles: [
      { label: "Personalised", detail: "Content is generated from your birth chart and the day's sky; it does not repeat daily." },
      { label: "Calm experience", detail: "An uncluttered, readable pastel interface in three languages (TR/EN/AR)." },
      { label: "Your data", detail: "No account needed; records live on the phone, not on a server." },
    ],
  },
  {
    slug: "lapaglia",
    name: "LaPaglia",
    eyebrow: "07 / Pets",
    category: "Pet health records, lost & found and adoption",
    summary:
      "Pet health records and reminders, plus free lost & found and adoption listings, in one app.",
    longDescription:
      "LaPaglia is a simple app to keep your pet's health records, post a listing when a pet goes missing, and rehome a pet safely. Vaccine, medication, check-up and weight records are kept with documents and photos; reminders can be set for vaccines, medications and check-ups, and a PDF care report can be shared with your vet. Besides cats and dogs, it supports birds, rabbits, ferrets, hamsters, guinea pigs, reptiles and fish. Lost & found and adoption listings are free; listings show only an approximate area, never a home address, phone numbers are not shown, and listings asking for money are stopped automatically. Records are never deleted or locked when a subscription ends. No ads, no data selling. Available in Turkish, English and Arabic. LaPaglia does not diagnose or recommend medication; consult a veterinarian for health decisions.",
    useCase: "Pet health records and safe listings",
    tone: "health",
    externalUrl: "https://play.google.com/store/apps/details?id=com.nechhrobotics.lapaglia",
    externalLabel: "Download LaPaglia",
    stores: {
      play: "https://play.google.com/store/apps/details?id=com.nechhrobotics.lapaglia",
      appStore: "https://apps.apple.com/app/id6830633195",
    },
    principles: [
      { label: "Your records", detail: "Never deleted or locked when a subscription ends; viewing, editing and exporting are always free." },
      { label: "Free listings", detail: "Lost & found and adoption listings, applications and chat are free; no animal sales." },
      { label: "Safe location", detail: "Listings show an approximate area, not a home address; phone numbers stay hidden, with Report and Block on every listing." },
    ],
  },
  {
    slug: "emotice",
    name: "Emotice",
    eyebrow: "08 / Beauty",
    category: "Skincare and ingredient scanning",
    summary:
      "An app that checks new products against the ones on your shelf, describes your skin area by area and builds a 30-day skincare routine.",
    longDescription:
      "Emotice reads a product's barcode or ingredient list, explains actives such as retinol, AHA/BHA and fragrance in plain words, and shows which ones need care with the products you already own. It does not score products, recommend brands or sell anything. The photo analysis does not rate your skin; it describes visible features such as shine, visible pores, redness and dryness, area by area. Your answers produce a 30-day plan. Product scans are free and unlimited. No account is needed; records stay on the phone and a photo is sent only when you ask for an analysis and give permission. Available in Turkish, English and Arabic. It does not diagnose or suggest treatment. Emotice™ is a trademark of Nechh Robotics.",
    useCase: "Ingredient scanning and daily skincare",
    tone: "beauty",
    externalUrl: "https://play.google.com/store/apps/details?id=com.nechhrobotics.emotice",
    externalLabel: "Download Emotice",
    stores: {
      play: "https://play.google.com/store/apps/details?id=com.nechhrobotics.emotice",
      appStore: "https://apps.apple.com/app/id6826675171",
    },
    principles: [
      { label: "With your shelf", detail: "A new product is read together with the ones you own, not in isolation." },
      { label: "No scores, no hype", detail: "Skin is not rated and no “skin age” is invented; only visible features are described." },
      { label: "No account", detail: "Profile, entries and photos stay on the phone; no ads and no tracking tools." },
    ],
  },
];

export const englishProducts = sirala(enUrunler);

export function getEnglishProduct(slug?: string) {
  const aliases: Record<string, Product["slug"]> = {
    "cbam-assistant": "eco-report",
    "eco-report": "eco-report",
    helialoop: "helialoop",
    juriloop: "juriloop",
    tonsora: "tonsora",
    paletra: "paletra",
    aylora: "aylora", // 11 Kas 2026: eksikti -> /en/solutions/aylora 404 veriyordu
    lapaglia: "lapaglia",
    emotice: "emotice",
  };
  return englishProducts.find((product) => product.slug === aliases[slug ?? ""]);
}

export type Service = {
  index: string;
  eyebrow: string;
  title: string;
  summary: string;
  /** Başlamak için müşteriden gereken. */
  girdi: string;
  /** Teslim edilen. */
  cikti: string;
  sure: string;
  note: string;
};

/** Sonuç odaklı hizmet paketleri (1 Ara 2026). Fiyatı ve süresi belli yazılım işleri `yazilimIsleri`ndedir. */
export const services: Service[] = [
  { index: "01", eyebrow: "UYUM / VERİ HAZIRLIĞI", title: "Uyum dosyası ve veri hazırlığı", summary: "AB'deki alıcınıza vereceğiniz emisyon verisi ve uyum dosyası için kapsam değerlendirmesi, veri toplama ve dosya hazırlığı.", girdi: "Ürün listesi, tesis verisi, alıcının talebi", cikti: "Kaynakları yazılı, düzenli veri dosyası", sure: "Kapsam görüşmesinde belirlenir", note: "Hukuki danışmanlık, akredite doğrulama veya resmî beyanın yerine geçmez." },
  { index: "02", eyebrow: "OTOMASYON / İŞ AKIŞI", title: "Kurumsal iş akışı otomasyonu", summary: "Tablo, e-posta ve mesajla yürüyen tekrar eden işin tek akışta toplanması.", girdi: "Bugünkü akışın anlatımı ve örnek belgeler", cikti: "Çalışan akış, kullanım notu ve yönetim ekranı", sure: "Kapsam görüşmesinde belirlenir", note: "Kapsam baştan yazılı olarak netleştirilir; sürpriz kalem çıkmaz." },
  { index: "03", eyebrow: "YAPAY ZEKÂ / ENTEGRASYON", title: "Yapay zekâ entegrasyonu", summary: "Var olan uygulamanıza metin, görsel veya belge işleyen yapay zekâ özelliğinin izin ve sınırlarıyla eklenmesi.", girdi: "Uygulama erişimi, kullanım örnekleri, veri kuralları", cikti: "Çalışan özellik, kullanım sınırı ve gizlilik metni taslağı", sure: "Kapsam görüşmesinde belirlenir", note: "Yapay zekâ servisinin kullanım ücreti müşteriye aittir." },
  { index: "04", eyebrow: "ÜRÜN / PROTOTİP", title: "Fikirden çalışan prototipe", summary: "Ürün fikrinin en küçük çalışan hâline getirilmesi; gerçek kullanıcıyla denenebilir sürüm.", girdi: "Fikrin anlatımı, hedef kullanıcı, varsa örnekler", cikti: "Telefonda veya tarayıcıda açılan prototip", sure: "Kapsam görüşmesinde belirlenir", note: "Prototip mağaza yayını değildir; yayın ayrı kalemdir." },
];

export const englishServices: Service[] = [
  { index: "01", eyebrow: "COMPLIANCE / DATA", title: "Compliance file and data preparation", summary: "Scoping, data collection and file preparation for the emissions data your EU buyer requests.", girdi: "Product list, facility data, the buyer's request", cikti: "A tidy data file with its sources written down", sure: "Set in the scoping call", note: "This service does not replace legal advice, accredited verification or an official declaration." },
  { index: "02", eyebrow: "AUTOMATION / WORKFLOW", title: "Workflow automation", summary: "Bringing a repetitive job that runs on spreadsheets, email and chat into one flow.", girdi: "A description of today's flow and sample documents", cikti: "A working flow, a usage note and an admin screen", sure: "Set in the scoping call", note: "Scope is written down first; no surprise items." },
  { index: "03", eyebrow: "AI / INTEGRATION", title: "AI integration", summary: "Adding an AI feature for text, images or documents to your existing app, with permissions and limits.", girdi: "App access, usage examples, data rules", cikti: "A working feature, usage limits and a draft privacy text", sure: "Set in the scoping call", note: "Usage fees of the AI service are paid by the client." },
  { index: "04", eyebrow: "PRODUCT / PROTOTYPE", title: "From idea to working prototype", summary: "Turning a product idea into its smallest working form that real users can try.", girdi: "The idea, the target user, examples if any", cikti: "A prototype that opens on a phone or in a browser", sure: "Set in the scoping call", note: "A prototype is not a store release; release is a separate item." },
];

export type YazilimIsi = {
  slug: string;
  aile: string;
  ad: string;
  ozet: string;
  kapsam: string[];
  fiyat?: string;
  fiyatNot?: string;
  sure: string;
  kanit: string;
};

/** Yazilim ve uygulama gelistirme hizmetleri.
 *  Fiyat karari IS-ALIMI/FIYATLANDIRMA.md dosyasindadir; burada o dosyanin
 *  Sureler o dosyanin "tahminini 1,4 ile carp" kuraliyla genisletilmistir.
 *
 *  FIYAT NEREDEN GELIYOR (12 Eylul 2026 duzeltmesi):
 *  Ilk surumde TL fiyatlar piyasa kuruyla euroya cevrilmisti. Yanlisti:
 *  o TL rakamlari YURT ICI pazar icin belirlenmisti, euro olarak yazildiginda
 *  uluslararasi fiyat gibi okunuyor ve "ucuz tasseron" sinyali veriyordu.
 *
 *  Dogru cipa FIYATLANDIRMA.md §1'de zaten vardi: yurt disi EUR35-70/saat.
 *  Turetme, tamami o dosyanin kendi rakamlarindan:
 *      saat yuku = §2'deki TL ust siniri / TL1.500 (§1 yurt ici saat tabani)
 *      site fiyati = saat yuku x EUR35  (bandin TABANI, ilk isler icin)
 *  Ornek: panelli web uygulamasi TL280.000 / 1.500 = 187 saat x 35 = EUR6.533
 *         -> temiz rakam EUR6.600.
 *  EUR70 ust bandi dogrudan musteri ve referans sonrasi icin saklidir.
 *  Rakam degisecekse once FIYATLANDIRMA.md guncellenir, sonra burasi. */
export const yazilimIsleri: YazilimIsi[] = [
  {
    slug: "magazaya-cikarma",
    aile: "MAĞAZA YAYINI",
    ad: "Uygulamanızı mağazaya çıkarma",
    ozet:
      "Kodu hazır olan uygulamayı App Store ve Google Play’e biz çıkarırız. Ret gelirse düzeltme ve yeniden gönderim bize aittir.",
    kapsam: [
      "İmzalama, sürüm ve derleme yapılandırması",
      "Mağaza künyesi, ekran görüntüleri, gizlilik formları",
      "Ret gelirse düzeltme ve yeniden gönderim",
    ],
    fiyat: "€1.100",
    fiyatNot: "’den başlayan · 2–4 hafta",
    sure: "2–4 hafta",
    kanit: "3 uygulama, 4 mağaza yayını",
  },
  {
    slug: "tanitim-sitesi",
    aile: "WEB · TEK DİL",
    ad: "Tanıtım sitesi",
    ozet:
      "Tek dilli, mobil uyumlu, arama motoru altyapısı kurulmuş tanıtım sitesi. İletişim formu dahil.",
    kapsam: [
      "Mobil uyumlu sayfa düzeni",
      "Site haritası, canonical ve meta altyapısı",
      "İletişim formu ve e-posta yönlendirmesi",
    ],
    fiyat: "€1.300",
    fiyatNot: "’den başlayan · 2–3 hafta",
    sure: "2–3 hafta",
    kanit: "nechhrobotics.com",
  },
  {
    slug: "kurumsal-site",
    aile: "WEB · İKİ DİLLİ",
    ad: "Kurumsal site · iki dilli, blog’lu",
    ozet:
      "İki dilli kurumsal site; blog altyapısı, arama motoru yapılandırması ve ölçülebilir indeksleme.",
    kapsam: [
      "İki dil ve hreflang yapılandırması",
      "Blog / kaynak arşivi ve arşiv içi arama",
      "Site haritası bildirimi ve indeksleme ölçümü",
    ],
    fiyat: "€2.100",
    fiyatNot: "’den başlayan · 3–4 hafta",
    sure: "3–4 hafta",
    kanit: "nechhrobotics.com · 90 sayfa TR/EN",
  },
  {
    slug: "hesaplama-motoru",
    aile: "HESAPLAMA · RAPOR",
    ad: "Hesaplama motoru + PDF rapor",
    ozet:
      "Girdiden sonuca kadar her sayının kaynağı ve formülüyle denetlenebildiği hesaplama motoru ve PDF çıktısı.",
    kapsam: [
      "Formül katmanı ve katsayı tablolarının ayrılması",
      "Her sonucun kaynağını gösteren denetim izi",
      "Yazdırmaya hazır PDF rapor çıktısı",
    ],
    fiyat: "€4.700",
    fiyatNot: "’den başlayan · 4–8 hafta",
    sure: "4–8 hafta",
    kanit: "Eco-Report · CBAM gömülü emisyon",
  },
  {
    slug: "mobil-tek-magaza",
    aile: "MOBİL · TEK MAĞAZA",
    ad: "Mobil uygulama · tek mağaza",
    ozet:
      "Tek mağazaya çıkan mobil uygulama; arka uç, veritabanı ve yönetim tarafı dahil.",
    kapsam: [
      "Uygulama, arka uç ve veritabanı",
      "Kullanıcı girişi ve yetki katmanı",
      "Mağaza yayını ve sürüm akışı",
    ],
    fiyat: "€5.900",
    fiyatNot: "’den başlayan · 8–14 hafta",
    sure: "8–14 hafta",
    kanit: "TONSORA · Google Play",
  },
  {
    slug: "panelli-web-uygulamasi",
    aile: "WEB UYGULAMASI",
    ad: "Panelli web uygulaması",
    ozet:
      "Üyelik, rol ayrımı ve yönetici panosu olan web uygulaması. İş mantığı sunucuda tutulur.",
    kapsam: [
      "Üyelik, rol ve satır düzeyinde yetki",
      "Yönetici panosu ve kayıt izleme",
      "İş mantığının sunucu tarafında tek yerde tutulması",
    ],
    fiyat: "€6.600",
    fiyatNot: "’den başlayan · 7–11 hafta",
    sure: "7–11 hafta",
    kanit: "JuriLoop",
  },
  {
    slug: "mobil-iki-magaza",
    aile: "MOBİL · İKİ MAĞAZA",
    ad: "Mobil uygulama · iki mağaza, tek kod tabanı",
    ozet:
      "iOS ve Android’e tek kod tabanından çıkan uygulama. Her iki mağazanın inceleme süreci de bize aittir.",
    kapsam: [
      "Tek kod tabanı, iki mağaza yayını",
      "Mağaza içi satın alma altyapısı",
      "Çok dilli metin altyapısı",
    ],
    fiyat: "€10.500",
    fiyatNot: "’den başlayan · 11–20 hafta",
    sure: "11–20 hafta",
    kanit: "TONSORA · App Store + Google Play",
  },
  {
    slug: "abonelikli-platform",
    aile: "SAAS · ABONELİK",
    ad: "Abonelikli platform · çok kullanıcılı",
    ozet:
      "Abonelik, ödeme ve çok kullanıcılı kurum hesabı olan platform. Ölçeklenebilir veri mimarisi.",
    kapsam: [
      "Abonelik katmanı ve ödeme akışı",
      "Kurum hesabı ve kullanıcı davet yönetimi",
      "Plan bazlı özellik sınırlaması",
    ],
    fiyat: "€9.400",
    fiyatNot: "’den başlayan · 11–17 hafta",
    sure: "11–17 hafta",
    kanit: "HeliaLoop",
  },
  {
    slug: "bakim-destek",
    aile: "SÜREKLİ · AYLIK",
    ad: "Bakım ve destek",
    ozet:
      "Teslimden sonra güncelleme, izleme ve destek. Aylık sabit bedel; proje bedelinin yüzdesi değildir.",
    kapsam: [
      "Bağımlılık ve güvenlik güncellemeleri",
      "Hata giderme ve mağaza sürüm bakımı",
      "Küçük düzenlemeler için ayrılmış süre",
    ],
    fiyat: "€950",
    fiyatNot: "/ay’dan başlayan · süresiz",
    sure: "aylık, süresiz",
    kanit: "6 ürün, sürekli bakımda",
  },
];

export const englishYazilimIsleri: YazilimIsi[] = [
  {
    slug: "magazaya-cikarma",
    fiyat: "€1.100",
    fiyatNot: " and up · 2–4 weeks",
    aile: "STORE RELEASE",
    ad: "Getting your app into the stores",
    ozet:
      "Your code is ready; we ship it to the App Store and Google Play. If it is rejected, the fix and resubmission are on us.",
    kapsam: [
      "Signing, versioning and build configuration",
      "Store listing, screenshots and privacy forms",
      "Rejection handling and resubmission",
    ],
    sure: "2–4 weeks",
    kanit: "3 apps, 4 store releases",
  },
  {
    slug: "tanitim-sitesi",
    fiyat: "€1.300",
    fiyatNot: " and up · 2–3 weeks",
    aile: "WEB · SINGLE LANGUAGE",
    ad: "Marketing site",
    ozet:
      "A single-language, mobile-first marketing site with search infrastructure in place and a working contact route.",
    kapsam: [
      "Mobile-first layout",
      "Sitemap, canonical and meta infrastructure",
      "Contact form and email routing",
    ],
    sure: "2–3 weeks",
    kanit: "nechhrobotics.com",
  },
  {
    slug: "kurumsal-site",
    fiyat: "€2.100",
    fiyatNot: " and up · 3–4 weeks",
    aile: "WEB · BILINGUAL",
    ad: "Corporate site · bilingual, with a blog",
    ozet:
      "A bilingual corporate site with a blog, search configuration and indexing you can actually measure.",
    kapsam: [
      "Two locales with hreflang configuration",
      "Blog / resource archive with in-archive search",
      "Sitemap submission and indexing measurement",
    ],
    sure: "3–4 weeks",
    kanit: "nechhrobotics.com · 90 pages EN/TR",
  },
  {
    slug: "hesaplama-motoru",
    fiyat: "€4.700",
    fiyatNot: " and up · 4–8 weeks",
    aile: "CALCULATION · REPORTING",
    ad: "Calculation engine + PDF report",
    ozet:
      "A calculation engine where every number can be traced to its source and formula, with a print-ready PDF output.",
    kapsam: [
      "Formula layer separated from coefficient tables",
      "Audit trail showing the source of every result",
      "Print-ready PDF report output",
    ],
    sure: "4–8 weeks",
    kanit: "Eco-Report · CBAM embedded emissions",
  },
  {
    slug: "mobil-tek-magaza",
    fiyat: "€5.900",
    fiyatNot: " and up · 8–14 weeks",
    aile: "MOBILE · ONE STORE",
    ad: "Mobile app · one store",
    ozet:
      "A mobile app shipped to a single store, including the backend, database and administration side.",
    kapsam: [
      "App, backend and database",
      "Authentication and permission layer",
      "Store release and versioning flow",
    ],
    sure: "8–14 weeks",
    kanit: "TONSORA · Google Play",
  },
  {
    slug: "panelli-web-uygulamasi",
    fiyat: "€6.600",
    fiyatNot: " and up · 7–11 weeks",
    aile: "WEB APPLICATION",
    ad: "Web application with an admin panel",
    ozet:
      "A web application with membership, role separation and an admin console. Business logic stays on the server.",
    kapsam: [
      "Membership, roles and row-level permissions",
      "Admin console and activity records",
      "Business logic kept in one place, server-side",
    ],
    sure: "7–11 weeks",
    kanit: "JuriLoop",
  },
  {
    slug: "mobil-iki-magaza",
    fiyat: "€10.500",
    fiyatNot: " and up · 11–20 weeks",
    aile: "MOBILE · TWO STORES",
    ad: "Mobile app · two stores, one codebase",
    ozet:
      "One codebase shipped to both iOS and Android. The review process for both stores is ours to carry.",
    kapsam: [
      "One codebase, two store releases",
      "In-app purchase infrastructure",
      "Multi-language text infrastructure",
    ],
    sure: "11–20 weeks",
    kanit: "TONSORA · App Store + Google Play",
  },
  {
    slug: "abonelikli-platform",
    fiyat: "€9.400",
    fiyatNot: " and up · 11–17 weeks",
    aile: "SAAS · SUBSCRIPTION",
    ad: "Subscription platform · multi-user",
    ozet:
      "A platform with subscriptions, payments and multi-user organisation accounts on a scalable data architecture.",
    kapsam: [
      "Subscription layer and payment flow",
      "Organisation accounts and user invitations",
      "Plan-based feature gating",
    ],
    sure: "11–17 weeks",
    kanit: "HeliaLoop",
  },
  {
    slug: "bakim-destek",
    fiyat: "€950",
    fiyatNot: "/month and up · open-ended",
    aile: "ONGOING · MONTHLY",
    ad: "Maintenance and support",
    ozet:
      "Updates, monitoring and support after delivery. A flat monthly fee, not a percentage of the project.",
    kapsam: [
      "Dependency and security updates",
      "Bug fixes and store release upkeep",
      "Reserved time for small adjustments",
    ],
    sure: "monthly, open-ended",
    kanit: "6 products, continuously maintained",
  },
];

/** Calisma duzeni: odeme asamalari ve kapsam disi kalemler.
 *  Kaynak: IS-ALIMI/FIYATLANDIRMA.md bolum 4 ve 5. */
export const yazilimCalismaDuzeni = {
  odeme: [
    { oran: "%40", an: "Başlangıçta", not: "Bu ödeme alınmadan geliştirme başlamaz." },
    { oran: "%30", an: "Ara teslimde", not: "Çalışan sürüm size gösterildiğinde." },
    { oran: "%30", an: "Teslimde", not: "Canlıya alma veya mağazaya gönderim anında." },
  ],
  kapsamDisi: [
    "Logo, marka ve grafik tasarım",
    "İçerik/metin yazımı ve çeviri",
    "Alan adı, sunucu ve mağaza geliştirici hesabı ücretleri",
    "Teslimden sonraki yeni özellikler — yeni teklif olarak fiyatlanır",
    "Müşteri kaynaklı 3’ten fazla tasarım revizyonu",
  ],
  sinir:
    "Süreler tek kişilik çalışma ve zamanında geri dönüş varsayımıyla verilir. Mağaza inceleme süresi Apple ve Google’a aittir, taahhüt edilemez. İçerik, logo veya hesap erişiminin geciktiği her gün teslim tarihini bir gün öteler. Yukarıdaki süreler teslim penceresidir, o süre boyunca yalnızca sizin işinize ayrılmış tam zamanlı çalışma anlamına gelmez; tam zamanlı ve size özel çalışma gerekiyorsa gün ücretinden fiyatlanır.",
  englishOdeme: [
    { oran: "40%", an: "Up front", not: "Development does not start before this payment." },
    { oran: "30%", an: "At mid-delivery", not: "When a working version is shown to you." },
    { oran: "30%", an: "On delivery", not: "At go-live or store submission." },
  ],
  englishKapsamDisi: [
    "Logo, branding and graphic design",
    "Copywriting and translation",
    "Domain, hosting and store developer account fees",
    "New features after delivery — quoted separately",
    "More than 3 client-driven design revisions",
  ],
  englishSinir:
    "Timelines assume a single developer and timely feedback. Store review time belongs to Apple and Google and cannot be committed to. Every day of delay in content, logo or account access moves delivery by one day. The windows above are delivery windows, not exclusive full-time work reserved for you throughout; dedicated full-time work is quoted at the day rate.",
};

export type ResourceHighlight = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  path: string;
};

export const resourceHighlights: ResourceHighlight[] = [
  { slug: "cbam-2026", category: "CBAM", title: "CBAM (SKDM) 2026: AB’ye İhracat Yapanlar İçin Tam Rehber", excerpt: "Kapsam, takvim, 50 ton muafiyeti, varsayılan değer maliyeti ve ihracatçının hazırlayacağı veri.", path: "/blog/blog-cbam-2026-tam-rehber" },
  { slug: "cbam-journey", category: "CBAM", title: "CBAM (SKDM) Uyum Süreci: Veri Toplamadan Beyana", excerpt: "Kapsam analizi, emisyon verisi, tedarikçi yönetimi ve raporlama akışı.", path: "/blog/blog-cbam-uyum-sureci-veri-toplamadan-beyana" },
  { slug: "eudr-intro", category: "EUDR", title: "EUDR Nedir? Ormansızlaşmasız Ürünler İçin Yeni Çerçeve", excerpt: "Ürün kapsamı, tedarik zinciri izlenebilirliği ve durum tespiti üzerine giriş.", path: "/blog/blog-eudr-nedir-ormansizlasmasiz-urunler-icin-yeni-cerceve" },
  { slug: "dora-intro", category: "DORA", title: "DORA Nedir? Dijital Operasyonel Dayanıklılık", excerpt: "Finansal kuruluşlarda dijital operasyonel dayanıklılığa giriş çerçevesi.", path: "/blog/blog-dora-nedir-finansal-sektorde-dijital-operasyonel-dayaniklilik" },
  { slug: "nis2-intro", category: "NIS2", title: "NIS2 Direktifi Nedir? Yeni Siber Güvenlik Çerçevesi", excerpt: "Kapsam, risk yönetimi ve olay bildirimi için temel çalışma notları.", path: "/blog/blog-nis2-direktifi-nedir-avrupanin-yeni-siber-guvenlik-cercevesi" },
  { slug: "referral-network", category: "HEALTH TECHNOLOGY", title: "Doktor-Doktor Yönlendirme Ağları", excerpt: "Doğru uzmana yönlendirme sürecinde görünürlük ve iş birliği üzerine bir analiz.", path: "/blog/blog-doctor-referral-network" },
  { slug: "ai-triage", category: "AI", title: "Klinik Kararlarda Yapay Zekâ", excerpt: "Yapay zekânın teşhis yerine destek, yönlendirme ve önceliklendirmedeki rolü.", path: "/blog/blog-ai-triage-specialist-referrals" },
  { slug: "embedded-reliability", category: "EMBEDDED SYSTEMS", title: "Sağlık Cihazlarında Gömülü Sistemler", excerpt: "Güvenilirlik, gerçek zamanlılık ve hata toleransına odaklanan teknik bakış.", path: "/blog/blog-embedded-systems-reliability" },
];

/** PARA BIRIMI: EURO (12 Eylul 2026 karari).
 *  Urunlerin hepsi AB mevzuati (CBAM, GDPR, EUDR) ve musteri AB'ye satan
 *  sanayici; sektor zaten euro ile calisiyor. Fiyat euro yazilir, ODEME
 *  aninda gunun kuru uzerinden TL olarak alinir.
 *
 *  Neden TL rakami YAZILMIYOR: onceki surumde hem TL hem dolar yaziliydi ve
 *  dolar notlari TL38,5/$ kuruna gore hesaplanmisti. Gercek kur TL48,60/$
 *  oldugu icin yurt disi aliciya %26 fazla fiyat gosteriliyordu. Sitede tek
 *  para birimi tutmak bu hatanin tekrarlamasini imkansiz kilar: sabit kur
 *  yok, eskiyecek rakam yok.
 *
 *  Euro fiyatlar 11 Eylul 2026'da olculen TL56,33/EUR kurundan turetildi
 *  (kaynak: frankfurter.dev 56,3329 + open.er-api.com 56,39). Bu kur artik
 *  sitede tutulmuyor; euro fiyat asil fiyattir. */


export type Paket = {
  slug: string;
  aile: string;
  ad: string;
  /** 13 Eki 2026: sayfa <title> metni; boşsa `ad` kullanılır. Görünen ad değişmez. */
  seoBaslik?: string;
  ozet: string;
  icerik: string[];
  fiyat: string;
  fiyatNot: string;
  // 13 Eyl 2026: `dosya` alani KALDIRILDI. Ucretli kit ZIP'leri sitenin acik
  // klasorunden ve herkese acik GitHub deposundan odemesiz indiriliyordu.
  // Kit artik Eco-Report tarafinda, alici firmanin adiyla uretilip e-postayla gider.
  sinir: string;
};

/** CBAM maliyet argumani — Eco-Report'un kendi motorundan OLCULDU.
 *
 * Resmi beyani AB'deki ithalatci yapar; ureticiden veri alamazsa resmi
 * VARSAYILAN degeri kullanir ve o deger bilerek cezalidir. Fark, ithalatcinin
 * cebinden cikar ve ureticinin fiyatina yansir.
 *
 * 🔴 Bu sayilar TEK BIR ornege aittir (CN 7208 51 20, Turkiye, 1.000 ton).
 * Sayfada da oyle yaziyor: baska urun ve miktarda sonuc degisir. Genel
 * gecermis gibi sunmak yanlis beyan olurdu.
 */
export const cbamMaliyet = {
  baslik: "Veriyi siz vermezseniz, farkını siz ödersiniz.",
  altBaslik:
    "Resmî beyanı AB'deki ithalatçı yapar. Ama sizden veri alamazsa resmî varsayılan " +
    "değeri kullanmak zorunda — ve o değer bilerek cezalıdır.",
  ornek: "CN 7208 51 20 · Türkiye · 1.000 tonluk tek sevkiyat",
  yillar: [
    { yil: "2026", ceza: "+%10", tutar: "€18.278" },
    { yil: "2027", ceza: "+%20", tutar: "€36.556" },
    { yil: "2028", ceza: "+%30", tutar: "€54.834" },
  ],
  dipnot:
    "Sertifika fiyatı €75,28 (AB ETS, 2026 2. çeyrek) alınarak hesaplandı. " +
    "Ceza oranları: Reg. (EU) 2025/2621. Başka ürün, ülke ve miktarda sonuç değişir; " +
    "kendi rakamınızı uygulamada kendi CN kodunuzla görebilirsiniz.",
  kapanis: "Satılan şey belge değil: gerçek veriyle beyan edilen ton ile varsayılan değerle beyan edilen ton arasındaki fark.",
};

/** Fiyatlar eski siteden birebir taşındı (22 Ağu 2026). Tek kaynak burasıdır. */
export const paketler: Paket[] = [
  {
    slug: "cbam-girisimci-kiti",
    aile: "CBAM (SKDM) · AB Sınırda Karbon Düzenlemesi",
    ad: "CBAM Girişimci Kiti",
    seoBaslik: "CBAM (SKDM) Girişimci Kiti: İhracatçı İçin Veri Hazırlık Rehberi ve Şablonlar",
    // 13 Eki 2026: tanıtım kitin GERÇEK içeriğine hizalandı (urun_kiti_uret.py, 6 dosya).
    // Eskisi "Authorised Declarant başvurusunu kendiniz yapın" diyordu; oysa başvuruyu
    // AB'deki ithalatçı yapar ve kitin kendi rehberi de bunu ilk sayfada söyler.
    ozet:
      "AB'deki alıcınız sizden emisyon verisi istediğinde dosyayı kendiniz hazırlayın. Her sayı kaynağı ve formülüyle denetlenebilir; kara kutu değil.",
    icerik: [
      "Toplanacak veri ve saklanacak kanıt kontrol listesi",
      "Süreç rehberi: beyanı kim verir, ihracatçı ne hazırlar (6 adım)",
      "Hesaplama metodolojisi ve kaynak kayıt defteri",
      "Motorla hesaplanmış gerçek örnek hesaplama",
      "Tedarikçi veri şablonu (Excel)",
      // 20 Eki 2026: kit 15 Eki'de gecis tablosu yerine 2026 Ek I Turkiye tablosuna gecti
      // ve Eco-Report hesabi acar (1 urun + 1 donem). Eski "15 oncul + 30 mamul" yanlisti.
      "AB varsayılan değerleri: Türkiye için resmî Ek I tablosu (2025/2621, düz. 2026/1740), 2026–2028 ekleri dahil",
      "Eco-Report hesabı: 1 ürün + 1 dönem için gömülü emisyon hesabı ve filigranlı PDF rapor",
    ],
    fiyat: "€299",
    fiyatNot: "tek seferlik · + KDV",
    sinir:
      "Hazırlık materyalidir; akredite doğrulama veya resmî beyan değildir. Eco-Report'taki hesap ve filigranlı PDF rapor demir-çelik, çimento, alüminyum, gübre, hidrojen ve AB'ye ithal edilen elektrik için verilir (Uyg. Tüzük (AB) 2025/2547 yöntemleriyle).",
  },
  {
    // 20 Eki 2026 (Hasan onayı): Eco-Report aylık çalışma alanı mağazaya kondu. Dosya kiti
    // değil, yazılım erişimi: ödeme onaylanınca Eco-Report hesap şifre bağlantısı gider
    // (uygulama: PRICE-004, €149, WORKSPACE_PERIOD_DAYS = 30).
    slug: "cbam-aylik-calisma-alani",
    aile: "Eco-Report Yazılımı · CBAM + tüm modüller",
    ad: "Eco-Report Aylık Çalışma Alanı (CBAM + tüm modüller)",
    seoBaslik: "CBAM (SKDM) Gömülü Emisyon Hesabı ve Rapor: Aylık Çalışma Alanı",
    ozet:
      "Eco-Report'ta 30 gün boyunca istediğiniz kadar ürün ve dönem için gömülü emisyon hesabı yapın, filigranlı PDF raporunuzu indirin. Hesaplar AB'nin resmî yöntemleriyle yapılır; her sayı denklemiyle izlenebilir.",
    icerik: [
      "Demir-çelik, çimento, alüminyum, gübre, hidrojen ve ithal elektrik için hesap (Uyg. Tüzük (AB) 2025/2547 yöntemleri)",
      "30 gün boyunca ürün ve dönem sınırı yok",
      "Resmî varsayılan değerler: 2025/2621 Ek I (2026/1740 ile değişik) ve Ek II şebeke faktörleri",
      "Firmanızın adıyla filigranlı PDF rapor; AB'deki alıcınız Rapor No ile doğrulayabilir",
      "Eksik veya hatalı veride rapor verilmez; ne düzelteceğiniz Türkçe yazılır",
      "Ayrıca AI Act, NIS2, CRA, CSRD, DPP, EUDR, DORA ve KVKK/GDPR değerlendirmeleri: sonuç ve filigranlı PDF rapor",
    ],
    fiyat: "€149",
    fiyatNot: "30 gün · + KDV · yenileme yeni siparişle",
    sinir:
      "Hazırlık aracıdır; akredite doğrulama veya resmî beyan değildir. Verilerin doğruluğu verileri giren firmaya aittir. Süre bitince erişim kapanır; otomatik yenileme ve kartla çekim yoktur.",
  },
  {
    slug: "dora-tedarikci-hazirlik-kiti",
    aile: "DORA · AB Finans Sektörü",
    ad: "DORA Tedarikçi Hazırlık Kiti",
    ozet:
      "AB bankalarına ve sigortacılarına yazılım veya BT hizmeti veriyorsanız: bankanın DORA gereği sözleşmede isteyeceği maddelere ve soru formlarına hazırlanın.",
    icerik: [
      "DORA madde 30 sözleşme kontrol listesi (resmî metinden)",
      "Olay bildirimi ve destek prosedürü şablonu",
      "Çıkış ve geçiş planı şablonu",
      "Banka soru formu cevap kütüphanesi",
      "Alt yüklenici ve veri konumu listesi",
      "Eco-Report hesabı: DORA sözleşme hazırlığı değerlendirmesinin sonucu ve firmanız adına filigranlı, doğrulanabilir PDF rapor",
    ],
    fiyat: "€499",
    fiyatNot: "tek seferlik · + KDV",
    sinir: "Hazırlık ve şablon setidir; hukuki danışmanlık, sözleşme incelemesi veya uyum sertifikası değildir.",
  },
  {
    slug: "cra-uretici-hazirlik-kiti",
    aile: "CRA · AB Siber Dayanıklılık Tüzüğü",
    ad: "CRA Üretici Hazırlık Kiti",
    ozet:
      "AB'ye yazılım veya dijital öğeli ürün satıyorsanız: bildirim yükümlülüğü 11 Eylül 2026'dan beri yürürlükte. Ek I, Ek III ve Ek VII'yi resmî metinden çalışılabilir dosyalara çevirir.",
    icerik: [
      "Ek I Bölüm I — 13 ürün gerekliliği (resmî metin + Türkçe açıklama)",
      "Ek I Bölüm II — 8 zafiyet yönetimi gerekliliği ve süreç sahipliği",
      "Ek VII — 8 unsurlu teknik dosya takibi + uygunluk yolu sayfası",
      "Madde 14 bildirim prosedürü şablonu (24/72 saat, 14 gün)",
      "Destek süresi politikası şablonu (md. 13(8), en az 5 yıl)",
      "SBOM üst düzey bağımlılık envanteri",
      "Ek III ürün sınıfı belirleme listesi (19 + 4 + 3 kalem)",
      "Eco-Report hesabı: CRA değerlendirmesinin sonucu ve firmanız adına filigranlı, doğrulanabilir PDF rapor",
    ],
    fiyat: "€349",
    fiyatNot: "tek seferlik · + KDV",
    sinir: "Hazırlık ve şablon setidir; uygunluk değerlendirmesi, CE işareti, AB uygunluk beyanı veya hukuki danışmanlık değildir.",
  },
  {
    slug: "nis2-kurulus-hazirlik-kiti",
    aile: "NIS2 · AB Siber Güvenlik Direktifi",
    ad: "NIS2 Kuruluş Hazırlık Kiti",
    ozet:
      "NIS2 kapsamındaysanız ya da kapsamdaki bir kuruluşa hizmet veriyorsanız: direktifin madde 21 önlemlerini, bildirim saatlerini ve yönetim sorumluluğunu çalışılabilir dosyalara çevirir.",
    icerik: [
      "Madde 21 — 10 risk yönetimi önlemi (resmî metin + Türkçe açıklama)",
      "Kapsam ve büyüklük testi (Ek I 11 + Ek II 7 sektör)",
      "Olay bildirim prosedürü şablonu (24/72 saat, bir ay)",
      "Madde 20 yönetim onayı ve eğitim kaydı şablonu",
      "Madde 3(4) kayıt bilgileri çalışma sayfası",
      "Her dosyada ulusal aktarım için ayrı alan",
      "Eco-Report hesabı: NIS2 değerlendirmesinin sonucu ve firmanız adına filigranlı, doğrulanabilir PDF rapor",
    ],
    fiyat: "€349",
    fiyatNot: "tek seferlik · + KDV",
    sinir: "Hazırlık ve şablon setidir; hukuki danışmanlık, denetim veya uyum beyanı değildir. NIS2 bir direktiftir: kapsam, süre ve yaptırımlar ulusal mevzuata göre değişir.",
  },
  {
    slug: "ai-act-sistem-hazirlik-kiti",
    aile: "AI Act · AB Yapay Zekâ Tüzüğü",
    ad: "AI Act Sistem Hazırlık Kiti",
    ozet:
      "Yapay zekâ sisteminiz AB pazarına giriyorsa: önce yasak mı, sonra yüksek riskli mi, sonra şeffaflık. Sırayı ve iki farklı yürürlük tarihini çalışılabilir dosyalara çevirir.",
    icerik: [
      "Madde 5 — 10 yasaklı uygulama, her satırda kendi yürürlük tarihi",
      "Ek III — 8 yüksek risk alanı + madde 6 sınıflandırma metni",
      "Ek IV — 9 unsurlu teknik dosya takibi",
      "Rol eşlemesi: sağlayıcı, uygulayıcı, GPAI, şeffaflık (md. 16/26/50/53)",
      "Sınıflandırma kararı kayıt şablonu (gerekçeli)",
      "Dijital Omnibus (2026/1744) ile değişen takvim",
      "Eco-Report hesabı: AI Act değerlendirmesinin sonucu ve firmanız adına filigranlı, doğrulanabilir PDF rapor",
    ],
    fiyat: "€349",
    fiyatNot: "tek seferlik · + KDV",
    sinir: "Hazırlık ve şablon setidir; hukuki danışmanlık, uygunluk değerlendirmesi veya AB uygunluk beyanı değildir. Sınıflandırma kararı sağlayıcının sorumluluğundadır.",
  },
  {
    slug: "csrd-kapsam-ve-deger-zinciri-kiti",
    aile: "CSRD · AB Sürdürülebilirlik Raporlaması",
    ad: "CSRD Kapsam ve Değer Zinciri Kiti",
    ozet:
      "Eşiğin altındaysanız raporlamıyorsunuz — ama kapsamdaki müşteriniz veri istiyor. Güncel eşikleri ölçer ve değer zinciri talebine orantılı cevap vermenizi sağlar.",
    icerik: [
      "Güncel eşik testi: 450 milyon € VE 1.000 çalışan (Omnibus I)",
      "Grup ve üçüncü ülke eşikleri, resmî metinleriyle",
      "Değer zinciri veri talebine cevap şablonu (orantılılık sınırıyla)",
      "Veri sahipliği matrisi: hangi bilgi kimde, ne sıklıkla",
      "ESRS 12 standardın listesi",
      "Üye devlet muafiyeti için ayrı alan (tahmin edilmez)",
      "Eco-Report hesabı: CSRD değerlendirmesinin sonucu ve firmanız adına filigranlı, doğrulanabilir PDF rapor",
    ],
    fiyat: "€349",
    fiyatNot: "tek seferlik · + KDV",
    sinir: "Hazırlık setidir; hukuki danışmanlık, denetim, güvence (assurance) veya resmî beyan değildir. CSRD bir direktiftir; kapsam ulusal aktarıma göre değişebilir.",
  },
  {
    slug: "eudr-operator-hazirlik-kiti",
    aile: "EUDR · AB Ormansızlaşma Tüzüğü",
    ad: "EUDR Operatör Hazırlık Kiti",
    ozet:
      "Standart operatörler için yükümlülük 30 Aralık 2026'da başlıyor. İşin uzun kısmı mevzuat değil, tedarikçiden geolokasyon toplamak — bu kit o yazışmayı bugün başlatmanızı sağlar.",
    icerik: [
      "7 emtia ve HS başlığı eşlemesi, güncel Ek I sürümüyle",
      "Madde 9 — 9 bilgi kalemi + DDS'nin 9 alanı",
      "Madde 10 — 10 risk ölçütü · madde 11 — 5 azaltma önlemi",
      "Geolokasyon kaydı: 4 hektar üstü poligon, 6 ondalık",
      "Tedarikçi bilgi talebi şablonu (en uzun süren adım)",
      "Ülke risk sınıfı: düşük risk basitleştirir, muaf tutmaz",
      "Eco-Report hesabı: EUDR değerlendirmesinin sonucu ve firmanız adına filigranlı, doğrulanabilir PDF rapor",
    ],
    fiyat: "€349",
    fiyatNot: "tek seferlik · + KDV",
    sinir: "Hazırlık ve şablon setidir; durum tespiti beyanının (DDS) kendisi değildir. Beyan AB bilgi sisteminde operatör tarafından sunulur ve içeriğinden operatör sorumludur.",
  },
  {
    slug: "dpp-hazirlik-kiti",
    aile: "DPP · AB Dijital Ürün Pasaportu",
    ad: "DPP Hazırlık Kiti",
    ozet:
      "Size “henüz gerek olmayabilir” diyebilen kit: ESPR hiçbir ürün için pasaportu doğrudan zorunlu kılmaz. Önce hangi delege tüzük sorusunu sorun, sonra veri borusunu kurun.",
    icerik: [
      "“DPP zorunlu oldu” iddiasını sınayan tek soru: hangi delege tüzük?",
      "Ürün grubu bazında delege tüzük takip çizelgesi (varsayılan: bilinmiyor)",
      "Ek III — 12 veri unsuru, kim sağlayacak eşlemesi",
      "Bölüm III — 7 madde, resmî metinleriyle",
      "Tedarikçi veri talebi şablonu (dürüst gerekçeli)",
      "Kayıt sistemi ve gümrük kontrolü maddeleri",
      "Eco-Report hesabı: DPP değerlendirmesinin sonucu ve firmanız adına filigranlı, doğrulanabilir PDF rapor",
    ],
    fiyat: "€349",
    fiyatNot: "tek seferlik · + KDV",
    sinir: "Hazırlık setidir; pasaportun kendisi değildir. Kit, ürün grubunuz için delege tüzük çıkıp çıkmadığını söylemez ve zorunluluk iddia etmez; delege tüzük yoksa yükümlülük tarihi de yoktur.",
  },
  {
    slug: "kvkk-sablon-paketi",
    aile: "KVKK · 6698 sayılı Kanun",
    ad: "KVKK Şablon Paketi",
    ozet: "Aydınlatma, envanter ve VERBİS adımlarını kendi ekibinizle yürütün.",
    icerik: [
      "Aydınlatma metni şablonu (Word)",
      "Veri envanteri (Excel · dayanak, saklama, risk kolonlu)",
      "VERBİS ve uyum adımları rehberi (PDF)",
      "Eylem planı",
      "Eco-Report hesabı: KVKK/GDPR değerlendirmesinin sonucu ve firmanız adına filigranlı, doğrulanabilir PDF rapor",
    ],
    fiyat: "€44",
    fiyatNot: "tek seferlik · + KDV",
    sinir: "Şablon paketidir; hukuki danışmanlık yerine geçmez.",
  },
  {
    slug: "isg-sablon-paketi",
    aile: "İSG · 6331 sayılı Kanun",
    ad: "İSG Şablon Paketi",
    ozet: "Risk değerlendirmesi ve acil durum planı için hazır çalışma dosyaları.",
    icerik: [
      "Risk değerlendirme rapor şablonu (5×5 matris)",
      "Acil durum eylem planı (6 senaryo)",
      "Eğitim kayıt defteri (Excel)",
      "8 kategorili yükümlülük kontrol listesi",
    ],
    fiyat: "€44",
    fiyatNot: "tek seferlik · + KDV",
    sinir: "Şablon paketidir; İSG uzmanı hizmetinin yerine geçmez.",
  },
  {
    slug: "gdpr-baslangic-paketi",
    aile: "GDPR · AB Veri Koruma",
    ad: "GDPR Başlangıç Paketi",
    ozet: "AB'ye satış yapanlar için İngilizce metinler ve aktarım kontrolü.",
    icerik: [
      "Privacy Policy şablonu (EN · Word)",
      "GDPR–KVKK fark ve yol haritası rehberi",
      "Veri aktarımı (SCC) kontrol listesi",
      "Eco-Report hesabı: KVKK/GDPR değerlendirmesinin sonucu ve firmanız adına filigranlı, doğrulanabilir PDF rapor",
    ],
    fiyat: "€53",
    fiyatNot: "tek seferlik · + KDV",
    sinir: "Şablon paketidir; hukuki danışmanlık yerine geçmez.",
  },
  {
    slug: "efatura-gecis-paketi",
    aile: "e-Fatura · GİB",
    ad: "E-Fatura Geçiş Paketi",
    ozet:
      "7 gün kuralına takılmadan, entegratöre para vermeden geçişi kendiniz yapın.",
    icerik: [
      "Kapsam tespiti",
      "Ücretsiz GİB e-Arşiv Portal adımları",
      "Geçiş kontrol listesi",
      "Muhasebeciye sorulacak 10 soru",
    ],
    fiyat: "€26",
    fiyatNot: "tek seferlik · + KDV",
    sinir: "Rehber materyalidir; mali müşavir hizmetinin yerine geçmez.",
  },
  {
    slug: "yz-is-promptu-paketi",
    aile: "Yapay Zekâ · Verimlilik",
    ad: "YZ İş Promptu Paketi",
    ozet: "KOBİ için hazır iş promptları. Kopyala, doldur, kullan.",
    icerik: [
      "50 hazır iş promptu (yönetim, satış, pazarlama, operasyon, İK)",
      "Güvenli yapay zekâ kullanım rehberi",
      "ChatGPT, Claude ve Gemini ile çalışır",
    ],
    fiyat: "€35",
    fiyatNot: "tek seferlik · + KDV",
    sinir: "Verimlilik materyalidir; sektörel danışmanlık içermez.",
  },
];

/** Mağaza filtreleri (1 Ara 2026). Gruba yazılmayan paket derleme kontrolünü (seo-kontrol) durdurur. */
export const magazaGruplari = [
  { id: "ab", ad: "AB uyum kitleri", en: "EU compliance kits", slugs: ["cbam-girisimci-kiti", "dora-tedarikci-hazirlik-kiti", "cra-uretici-hazirlik-kiti", "nis2-kurulus-hazirlik-kiti", "ai-act-sistem-hazirlik-kiti", "csrd-kapsam-ve-deger-zinciri-kiti", "eudr-operator-hazirlik-kiti", "dpp-hazirlik-kiti", "gdpr-baslangic-paketi"] },
  { id: "tr", ad: "Türkiye mevzuatı", en: "Turkish regulation", slugs: ["kvkk-sablon-paketi", "isg-sablon-paketi", "efatura-gecis-paketi"] },
  { id: "yazilim", ad: "Yazılım çalışma alanı", en: "Software workspace", slugs: ["cbam-aylik-calisma-alani"] },
  { id: "hizmet", ad: "Profesyonel hizmet", en: "Professional service", slugs: ["cbam-basvuru-danismanligi"] },
  { id: "karma", ad: "Karma paket", en: "Mixed package", slugs: ["cbam-profesyonel-paket"] },
  { id: "verimlilik", ad: "Verimlilik", en: "Productivity", slugs: ["yz-is-promptu-paketi"] },
];

export const magazaGrubu = (slug: string) => magazaGruplari.find((g) => g.slugs.includes(slug));

export type Hizmet = {
  slug: string;
  aile: string;
  ad: string;
  /** 13 Eki 2026: sayfa <title> metni; boşsa `ad` kullanılır. */
  seoBaslik?: string;
  ozet: string;
  fiyat: string;
  fiyatNot: string;
  sinir: string;
};

export const ucretliHizmetler: Hizmet[] = [
  {
    slug: "cbam-basvuru-danismanligi",
    aile: "CBAM (SKDM) · Profesyonel Hizmet",
    // 13 Eki 2026 (Hasan onayı): hizmet "başvuruyu bize bırakın, Registry başvurusu, onaya
    // kadar takip" vaat ediyordu. Yetkili beyancı başvurusunu yalnızca AB'deki ithalatçı
    // yapabilir; Türk ihracatçı adına yapılacak başvuru yoktur. Tarif SAHA-KITAPCIGI §4'e
    // hizalandı. Adres (slug) ve sipariş kodu (PRICE-005) DEĞİŞMEDİ.
    ad: "CBAM Danışmanlığı: Veri ve Dosya Hazırlığı",
    seoBaslik: "CBAM (SKDM) Danışmanlığı: Veri Toplama ve Dosya Hazırlığı",
    ozet:
      "Verilerinizi birlikte toplayıp AB'deki alıcınıza vereceğiniz dosyayı birlikte hazırlıyoruz: kapsam teyidi, tesis verisi, gömülü emisyon hesabı ve doğrulayıcıya sunulmaya hazır dosya.",
    fiyat: "€2.500",
    fiyatNot: "sabit fiyat · sürpriz yok",
    sinir: "Beyanı ve yetkili beyancı başvurusunu AB'deki ithalatçı yapar; biz dosyayı hazırlayan taraftayız. Akredite doğrulayıcı değiliz; saha ölçümü ve denetim yapmıyoruz.",
  },
  {
    slug: "cbam-profesyonel-paket",
    aile: "CBAM (SKDM) · Karma",
    ad: "CBAM Profesyonel Paketi",
    seoBaslik: "CBAM (SKDM) Profesyonel Paketi: Kit + Birebir Danışmanlık",
    ozet: "Girişimci Kiti + 1 saat birebir danışmanlık.",
    fiyat: "€749",
    fiyatNot: "tek seferlik · + KDV",
    sinir: "Hazırlık ve yönlendirme hizmetidir; resmî beyan yerine geçmez.",
  },
];

/** Ödeme: 18 Ağu 2026 kararı — kart/iyzico yok, yalnızca banka havalesi.
 *  IBAN ortam değişkeninden gelir; boşsa sayfa "hazırlanıyor" der. */
export const odeme = {
  sahip: import.meta.env.VITE_IBAN_SAHIBI ?? "",
  iban: import.meta.env.VITE_IBAN_NO ?? "",
  eposta: "nechhlab.global@gmail.com",
  paraBirimiNotu:
    "Fiyatlar euro cinsindendir ve KDV hariçtir. Ödeme, ödeme günündeki Merkez Bankası "
    + "efektif satış kuru üzerinden Türk lirası olarak alınır; %20 KDV sipariş formunda ayrıca "
    + "hesaplanıp gösterilir ve tutara eklenir.",
};

export type YolHaritasiKalemi = {
  kod: string;
  ad: string;
  bolge: "TR" | "AB" | "Global";
  faz: string;
  durum: "hazirlik" | "planli";
  aciklama: string;
};

/** Kaynak: NECHH CORE -ÇALIŞMALARI/nechh_nis_rehber.md → 15. Karar Matrisi.
 *  Sıralama oradaki faz kararına birebir uyar. Hiçbiri "canlı" değildir;
 *  sayfada da öyle yazar — vaat edilmez, çalışma alanı olarak anlatılır. */
export const yolHaritasi: YolHaritasiKalemi[] = [
  { kod: "01", ad: "EUDR Uyum Asistanı", bolge: "AB", faz: "Faz 1", durum: "hazirlik",
    aciklama: "Ormansızlaşmasız ürün beyanı: Ek I kapsam taraması, ülke kıyaslaması ve coğrafi konum doğrulaması." },
  { kod: "02", ad: "YMM Tasdik Raporu", bolge: "TR", faz: "Faz 1", durum: "hazirlik",
    aciklama: "Tasdik raporu hazırlığında belge toplama ve kontrol adımlarının tek akışta toplanması." },
  { kod: "03", ad: "Atık Yönetim Planı", bolge: "TR", faz: "Faz 2", durum: "planli",
    aciklama: "Atık envanteri, plan hazırlığı ve yükümlülük takibi için çalışma alanı." },
  { kod: "04", ad: "NIS2 Uyum Takibi", bolge: "AB", faz: "Faz 2", durum: "planli",
    aciklama: "Kapsam belirleme, risk yönetimi kayıtları ve olay bildirimi hazırlığı." },
  { kod: "05", ad: "DORA Uyum Takibi", bolge: "AB", faz: "Faz 2", durum: "planli",
    aciklama: "Dijital operasyonel dayanıklılık kayıtlarının derlenmesi ve gözden geçirilmesi." },
  { kod: "06", ad: "EKB Dijital Platformu", bolge: "TR", faz: "Faz 2", durum: "planli",
    aciklama: "Enerji kimlik belgesi süreçlerinin dijital takibi." },
  { kod: "07", ad: "TISAX Hazırlık", bolge: "Global", faz: "Faz 3", durum: "planli",
    aciklama: "Otomotiv tedarik zincirinde bilgi güvenliği öz değerlendirme hazırlığı." },
  { kod: "08", ad: "Dijital Ürün Pasaportu", bolge: "AB", faz: "Faz 4", durum: "planli",
    aciklama: "Ürün yaşam döngüsü ve malzeme verisinin derlenmesi. Pazar henüz açılmadı." },
];

export const kurumsalVideo = {
  dosya: "/medya/video/nechhrobotics-tanitim-720.mp4",
  mobil: "/medya/video/nechhrobotics-tanitim-480.mp4",
  kapak: "/medya/video-kapak.jpg",
};

// 11 Kas 2026 (Hasan): galeride yalnız kurumsal tanıtım videosu + her uygulamanın logosu kalır.
// Diğer videolar ve görseller silindi (Vercel 100 GB kotasını bu dosyalar doldurmuştu).
export const galeriLogolar = [
  { dosya: "/medya/logolar/tonsora-192.webp", baslik: "TONSORA · salon randevu yönetimi" },
  { dosya: "/medya/logolar/aylora-192.webp", baslik: "AYLORA · astroloji ve fal rehberi" },
  { dosya: "/medya/logolar/paletra-192.webp", baslik: "PALETRA · ekipman kiralama" },
  { dosya: "/medya/logolar/emotice-192.webp", baslik: "Emotice · cilt analizi ve bakım" },
  { dosya: "/medya/logolar/lapaglia-192.webp", baslik: "LaPaglia · evcil hayvan karnesi" },
  { dosya: "/medya/logolar/helialoop-192.webp", baslik: "HeliaLoop · hekimler arası ağ" },
  { dosya: "/medya/logolar/juriloop-192.webp", baslik: "JuriLoop · hukukçular arası ağ" },
];
