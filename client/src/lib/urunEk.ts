/** Ürün sayfası, kartlar, /guven ve /guncellemeler için ürün başına ek bilgi (1 Ara 2026).
 *  KURAL: yalnız ölçülen/yasal metinde yazan bilgi. `surum` mağazada görülen sürümdür
 *  (App Store: itunes lookup, Play: mağaza sayfası); yeni sürüm çıkınca burası güncellenir. */
import type { Product } from "./site";

export type Dil = "tr" | "en";
type IkiDil = Record<Dil, string>;

export type UrunEk = {
  tur: "uygulama" | "web";
  logo?: string;
  /** medya/ekran/<ürün>-<dil>-<n>.webp; her görsel için alternatif metin. EN seti yoksa TR gösterilir. */
  ekran?: { tr: string[]; en?: string[] };
  web?: string;
  kitle: IkiDil;
  sorun: IkiDil;
  veri: IkiDil;
  ucuncuTaraf: IkiDil;
  gizlilik: IkiDil;
  destek: string;
  cta: IkiDil;
  /** Ay: "2026-11" */
  surum?: { no?: string; tarih: string; not: IkiDil };
};

const MAIL = "mailto:nechhlab.global@gmail.com";

export const urunEk: Record<Product["slug"], UrunEk> = {
  lapaglia: {
    tur: "uygulama",
    logo: "lapaglia",
    ekran: { tr: ["Dostlarım: kedi, köpek ve kuş kayıtları tek listede", "Sağlık karnesi ve belgeler", "Ana ekran"], en: ["My pets: cat, dog and bird records in one list", "Health record and documents", "Home screen"] },
    kitle: { tr: "Evcil hayvan sahipleri, kayıp hayvan arayanlar ve sahiplendirme yapanlar", en: "Pet owners, people looking for a lost pet and people rehoming a pet" },
    sorun: { tr: "Aşı, ilaç ve kontrol bilgisi farklı defterlerde kalır; hayvan kaybolduğunda güvenli bir ilan yeri bulmak zordur.", en: "Vaccine, medication and check-up details end up in different places, and when a pet goes missing a safe place to post is hard to find." },
    veri: { tr: "Hayvan kayıtları, belgeler ve mesaj geçmişi yalnız telefonda durur. Hesap; ilan, mesaj ve abonelik için gerekir. Mesajlar uçtan uca şifrelidir.", en: "Pet records, documents and message history stay on the phone. An account is needed for listings, messages and subscription. Messages are end-to-end encrypted." },
    ucuncuTaraf: { tr: "Google Play, App Store; e-posta kodu için Resend", en: "Google Play, App Store; Resend for e-mail codes" },
    gizlilik: { tr: "/lapaglia/tr/privacy", en: "/lapaglia/en/privacy" },
    destek: "/lapaglia/destek",
    cta: { tr: "LaPaglia'yı incele", en: "Explore LaPaglia" },
    surum: { no: "1.1.3", tarih: "2026-11", not: { tr: "Bugün kartı, 12 derslik köpek eğitimi, Google ve Apple ile giriş, yakındaki hizmetler, kayıp hayvan bildirimi ve yaşam albümü.", en: "Today card, 12 dog-training lessons, sign-in with Google and Apple, nearby services, lost-pet alerts and life album." } },
  },
  emotice: {
    tur: "uygulama",
    logo: "emotice",
    ekran: { tr: ["Ürün tarama sonucu: içerikler ve dolapla karşılaştırma", "Bugün: sabah ve akşam rutini", "30 günlük bakım planı"], en: ["Product scan result: ingredients and shelf comparison", "Today: morning and evening routine", "30-day skincare plan"] },
    kitle: { tr: "Cilt bakımına yeni başlayanlar ve içerikleri takip edenler; kadın ve erkek", en: "Skincare beginners and people who follow ingredients; women and men" },
    sorun: { tr: "Yeni alınan ürünün, evdeki ürünlerle birlikte kullanılıp kullanılamayacağı etiketten anlaşılmaz.", en: "A label does not tell you whether a new product works with the ones you already own." },
    veri: { tr: "Hesap yoktur. Profil, kayıt ve fotoğraflar telefonda durur; fotoğraf yalnız analiz istenip izin verildiğinde gönderilir.", en: "No account. Profile, entries and photos stay on the phone; a photo is sent only when you request an analysis and give permission." },
    ucuncuTaraf: { tr: "Cloudflare, Anthropic (yalnız fotoğraf analizi), Open Beauty Facts, MET Norway, Google Play, App Store", en: "Cloudflare, Anthropic (photo analysis only), Open Beauty Facts, MET Norway, Google Play, App Store" },
    gizlilik: { tr: "/emotice/tr/privacy", en: "/emotice/en/privacy" },
    destek: "/emotice/destek",
    cta: { tr: "Emotice'i incele", en: "Explore Emotice" },
    surum: { no: "1.3.0", tarih: "2026-11", not: { tr: "Ürün tarama herkese ücretsiz ve sınırsız; analiz bulguları 30 günlük plana bağlandı.", en: "Product scans free and unlimited for everyone; analysis findings now feed the 30-day plan." } },
  },
  tonsora: {
    tur: "uygulama",
    logo: "tonsora",
    ekran: { tr: ["Randevu takvimi", "Dijital sıra", "Hizmet listesi ve fiyatlar"] },
    kitle: { tr: "Berber, kuaför ve güzellik salonu sahipleri ile ekipleri", en: "Barbershop, hair and beauty salon owners and their teams" },
    sorun: { tr: "Kâğıt defterde karışan saatler, unutulan randevular ve dağınık müşteri bilgisi.", en: "Mixed-up times in a paper book, forgotten appointments and scattered customer details." },
    veri: { tr: "Müşteri bilgilerini salon girer ve kontrol eder; Nechh Robotics yalnız hizmeti sunmak için işler. Reklam yoktur.", en: "The salon enters and controls customer details; Nechh Robotics processes them only to run the service. No ads." },
    ucuncuTaraf: { tr: "Supabase (veritabanı), Google Play, App Store", en: "Supabase (database), Google Play, App Store" },
    gizlilik: { tr: "/gizlilik", en: "/gizlilik" },
    destek: MAIL,
    cta: { tr: "TONSORA'yı incele", en: "Explore TONSORA" },
    surum: { no: "1.5.1", tarih: "2026-11", not: { tr: "Kayıtta ayrı onay kutuları; konum izni yalnız yaklaşık konum ister.", en: "Separate consent boxes at sign-up; location permission asks only for approximate location." } },
  },
  paletra: {
    tur: "uygulama",
    logo: "paletra",
    ekran: { tr: ["Bugün: geciken ve dönecek kiralamalar", "Kiralama ayrıntısı ve kalan alacak", "Makine listesi ve durumları"], en: ["Today: overdue and returning rentals", "Rental detail and balance", "Machine list and status"] },
    kitle: { tr: "İş makinesi ve ekipman kiralayan işletmeler", en: "Construction machinery and equipment rental businesses" },
    sorun: { tr: "Hangi makinenin kimde olduğu ve kimden ne kadar alacak kaldığı defterde kaybolur.", en: "Which machine is with whom, and who still owes what, gets lost in a paper ledger." },
    veri: { tr: "Sunucu ve hesap yoktur; bütün kayıtlar telefonda durur. İnternetsiz çalışır.", en: "No server and no account; all records stay on the phone. Works without internet." },
    ucuncuTaraf: { tr: "Yalnız abonelik için Google Play ve App Store", en: "Google Play and App Store, for subscription only" },
    gizlilik: { tr: "/gizlilik", en: "/gizlilik" },
    destek: MAIL,
    cta: { tr: "PALETRA'yı incele", en: "Explore PALETRA" },
    surum: { no: "1.1.1", tarih: "2026-11", not: { tr: "Kullanım Koşulları ve Gizlilik için iki ayrı onay kutusu; küçük düzeltmeler.", en: "Two separate consent boxes for Terms and Privacy; minor fixes." } },
  },
  aylora: {
    tur: "uygulama",
    logo: "aylora",
    ekran: { tr: ["Kozmik kimlik ve doğum haritası", "Ana sayfa"] },
    kitle: { tr: "Astroloji, tarot ve kahve falına ilgi duyanlar (eğlence amaçlı)", en: "People interested in astrology, tarot and coffee-cup reading (for entertainment)" },
    sorun: { tr: "Her gün aynı genel yorum yerine kişinin doğum haritasına göre değişen içerik.", en: "Content that follows your own birth chart instead of the same generic text every day." },
    veri: { tr: "Hesap yoktur; kayıtlar cihazda durur. Yapay zekâ yorumu yalnız açık rıza verilince çalışır.", en: "No account; records stay on the device. AI readings run only with explicit consent." },
    ucuncuTaraf: { tr: "Cloudflare, Anthropic (yalnız yapay zekâ yorumu), Google Play", en: "Cloudflare, Anthropic (AI readings only), Google Play" },
    gizlilik: { tr: "/aylora/privacy", en: "/aylora/privacy" },
    destek: MAIL,
    cta: { tr: "AYLORA'yı incele", en: "Explore AYLORA" },
    surum: { no: "1.5.4", tarih: "2026-11", not: { tr: "Onay ekranı yenilendi; yapay zekâ için açık rıza ayrı bir seçim. Daha hızlı ve küçük uygulama.", en: "Renewed consent screen with a separate choice for AI; faster and smaller app." } },
  },
  helialoop: {
    tur: "uygulama",
    logo: "helialoop",
    ekran: { tr: ["Hekim ana sayfası", "Takvim", "Çalışma saatleri"] },
    web: "https://helialoop.com",
    kitle: { tr: "Hekimler, klinisyenler ve klinikler", en: "Physicians, clinicians and clinics" },
    sorun: { tr: "Telefon ve mesajla yapılan hasta yönlendirmesi kayıt bırakmaz; sonraki adım görünmez.", en: "Referrals made by phone or chat leave no record, so the next step is invisible." },
    veri: { tr: "Hesapla çalışır; veriler şifreli bağlantıyla bulut veritabanında tutulur. Her kullanıcı yalnız yetkili olduğu kaydı görür.", en: "Works with an account; data is kept in a cloud database over an encrypted connection. Each user sees only the records they are allowed to see." },
    ucuncuTaraf: { tr: "Supabase (veritabanı), Cloudflare, Resend (e-posta)", en: "Supabase (database), Cloudflare, Resend (e-mail)" },
    gizlilik: { tr: "/helialoop/gizlilik", en: "/helialoop/gizlilik" },
    destek: MAIL,
    cta: { tr: "HeliaLoop'u incele", en: "Explore HeliaLoop" },
    surum: { no: "1.0.1", tarih: "2026-08", not: { tr: "Google Play sürümü güncellendi.", en: "Google Play release updated." } },
  },
  juriloop: {
    tur: "uygulama",
    logo: "juriloop",
    ekran: { tr: ["JuriLoop ana sayfası", "Yardım ve destek merkezi"] },
    web: "https://juriloop.com",
    kitle: { tr: "Avukatlar ve hukuk büroları", en: "Lawyers and law firms" },
    sorun: { tr: "Dava yönlendirmesi ve meslektaş iş birliği mesajlarda kalır, takip edilemez.", en: "Case referrals and peer collaboration stay in chats and cannot be followed." },
    veri: { tr: "Hesapla çalışır; dava bilgileri yalnız ilgili tarafların erişimine açıktır.", en: "Works with an account; case details are open only to the parties involved." },
    ucuncuTaraf: { tr: "Supabase (veritabanı), Cloudflare", en: "Supabase (database), Cloudflare" },
    gizlilik: { tr: "/juriloop/privacy", en: "/juriloop/privacy" },
    destek: MAIL,
    cta: { tr: "JuriLoop'u incele", en: "Explore JuriLoop" },
    surum: { no: "1.0.0", tarih: "2026-07", not: { tr: "Google Play'de ilk sürüm.", en: "First release on Google Play." } },
  },
  "eco-report": {
    tur: "web",
    web: "https://ecoreport.nechhrobotics.com",
    kitle: { tr: "AB'ye satış yapan ihracatçılar ve yazılım üreticileri", en: "Exporters and software makers selling into the EU" },
    sorun: { tr: "AB mevzuatı için istenen veri dağınıktır; hangi kararın hangi maddeye dayandığı görünmez.", en: "Data requested under EU rules is scattered, and it is unclear which decision rests on which article." },
    veri: { tr: "Hesapla çalışır; firma verisi sunucuda tutulur. Hazırlık taslağı üretir, resmî beyan değildir.", en: "Works with an account; company data is kept on the server. It produces a preparation draft, not an official declaration." },
    ucuncuTaraf: { tr: "Supabase (veritabanı), Render (sunucu), Cloudflare", en: "Supabase (database), Render (server), Cloudflare" },
    gizlilik: { tr: "/gizlilik", en: "/gizlilik" },
    destek: MAIL,
    cta: { tr: "Eco-Report modüllerini gör", en: "See the Eco-Report modules" },
  },
};

/** Durum etiketi mağaza bağlantısından üretilir; elle "yayında" yazılmaz. */
export function durumlar(urun: Product, dil: Dil): string[] {
  const d: string[] = [];
  if (urun.stores?.appStore) d.push(dil === "tr" ? "App Store'da" : "On the App Store");
  if (urun.stores?.play) d.push(dil === "tr" ? "Google Play'de" : "On Google Play");
  if (urunEk[urun.slug].web) d.push(dil === "tr" ? "Web uygulaması" : "Web app");
  return d;
}

export const turAdi = (slug: Product["slug"], dil: Dil) =>
  urunEk[slug].tur === "uygulama" ? (dil === "tr" ? "Uygulama" : "App") : dil === "tr" ? "Web çalışma alanı" : "Web workspace";

export function ayYaz(ay: string, dil: Dil) {
  const [y, m] = ay.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString(dil === "tr" ? "tr-TR" : "en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
}
