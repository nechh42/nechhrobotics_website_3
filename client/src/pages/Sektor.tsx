/** Sektör sayfaları: sağlık, hukuk, AB uyum, küçük işletme. */
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { PageFrame } from "@/components/SiteShell";
import { ProductCard } from "@/components/ProductCard";
import { englishProducts, products, type Product } from "@/lib/site";

type Metin = { slug: string; ad: string; seo: string; aciklama: string; h1: string; vurgu: string; giris: string; sorunlar: [string, string][]; yazilar: [string, string][] };
type SektorVerisi = { urunler: Product["slug"][]; tr: Metin; en: Metin };

const SEKTORLER: SektorVerisi[] = [
  {
    urunler: ["helialoop"],
    tr: {
      slug: "saglik", ad: "Sağlık", seo: "Sağlık: Hasta Yönlendirme Uygulaması | Nechh",
      aciklama: "Hekimler ve klinikler için hasta yönlendirme ve randevu koordinasyonu. HeliaLoop ve sağlıkta dijital iş birliği yazıları.",
      h1: "Hasta yönlendirmesi", vurgu: "kayıtta kalsın.",
      giris: "Hekimden hekime yönlendirme çoğu zaman telefonla ya da mesajla yapılır. HeliaLoop bu adımları tek yerde toplar.",
      sorunlar: [["Kayıt kalmıyor", "Telefonla yapılan yönlendirmenin sonucu bilinmez."], ["Hasta verisi dağılıyor", "Mesaj uygulamalarında paylaşılan bilgi kontrol dışına çıkar."], ["Sonraki adım belirsiz", "Randevunun alınıp alınmadığı ancak sorularak öğrenilir."]],
      yazilar: [["Hasta Sevkinde WhatsApp Neden Yetmiyor?", "/blog/blog-hasta-sevkinde-whatsapp-neden-yetmiyor"], ["İyi Bir Sevk Notunda Neler Olmalı?", "/blog/blog-sevk-notunda-olmasi-gerekenler"], ["Hekimler Arası İş Birliğinde Hasta Verisini Korumak", "/blog/blog-hekimler-arasi-is-birliginde-hasta-verisi"]],
    },
    en: {
      slug: "health", ad: "Health", seo: "Health: Patient Referral App | Nechh Robotics",
      aciklama: "Patient referral and appointment coordination for physicians and clinics: HeliaLoop and articles on digital collaboration in health.",
      h1: "Keep patient referrals", vurgu: "on record.",
      giris: "Physician-to-physician referrals often happen by phone or chat. HeliaLoop brings those steps together.",
      sorunlar: [["No record", "The outcome of a phone referral is unknown."], ["Patient data spreads", "Information shared in chat apps goes out of control."], ["Unclear next step", "Whether the appointment was made is learned only by asking."]],
      yazilar: [["Why WhatsApp Is Not Enough for Patient Referrals", "/en/blog/blog-why-whatsapp-is-not-enough-for-patient-referrals"], ["What Should a Good Referral Note Contain?", "/en/blog/blog-what-a-good-referral-note-should-contain"], ["Protecting Patient Data in Physician Collaboration", "/en/blog/blog-protecting-patient-data-in-physician-collaboration"]],
    },
  },
  {
    urunler: ["juriloop"],
    tr: {
      slug: "hukuk", ad: "Hukuk", seo: "Hukuk: Avukatlar İçin İş Birliği Uygulaması | Nechh",
      aciklama: "Avukatlar ve hukuk büroları için dava yönlendirme ve iş birliği. JuriLoop ve hukuk bürosunda dijital çalışma yazıları.",
      h1: "Dava yönlendirmesi", vurgu: "takip edilebilir olsun.",
      giris: "Avukatlar arası yönlendirme ve ortak çalışma mesajlarda kaybolur. JuriLoop süreci görünür kılar.",
      sorunlar: [["Bağlam kaybı", "Dosyanın neden ve kime yönlendirildiği hatırlanmaz."], ["Sır saklama", "Dava bilgisinin genel mesaj uygulamalarında paylaşılması risklidir."], ["Takvim dağınıklığı", "Görev ve duruşma bilgisi birden çok yerde tutulur."]],
      yazilar: [["Avukatlar Arası Dava Yönlendirme", "/blog/blog-avukatlar-arasi-dava-yonlendirme"], ["Hukuk Bürosunda Dijital İş Birliği ve Sır Saklama", "/blog/blog-hukuk-burosunda-dijital-is-birligi-ve-sir-saklama"], ["CMK Görevleri ve Duruşma Takvimi", "/blog/blog-cmk-gorevlerini-ve-durusma-takvimini-yonetmek"]],
    },
    en: {
      slug: "legal", ad: "Legal", seo: "Legal: Collaboration App for Lawyers | Nechh",
      aciklama: "Case referral and collaboration for lawyers and law firms: JuriLoop and articles on digital work in law offices.",
      h1: "Make case referrals", vurgu: "easy to follow.",
      giris: "Referrals and joint work between lawyers get lost in chats. JuriLoop makes the process visible.",
      sorunlar: [["Lost context", "Why a file was referred, and to whom, is forgotten."], ["Confidentiality", "Sharing case details in general chat apps is risky."], ["Scattered calendar", "Duties and hearings are kept in several places."]],
      yazilar: [["Case Referrals Between Lawyers", "/en/blog/blog-case-referrals-between-lawyers"], ["Digital Collaboration and Confidentiality in Law Firms", "/en/blog/blog-digital-collaboration-and-confidentiality-in-law-firms"], ["Keeping Court Dates and Duty Assignments in One Place", "/en/blog/blog-managing-court-dates-and-duty-assignments-in-one-place"]],
    },
  },
  {
    urunler: ["eco-report"],
    tr: {
      slug: "ab-uyum", ad: "AB uyum", seo: "AB Uyum: CBAM, DORA, CRA ve NIS2 Hazırlığı | Nechh",
      aciklama: "AB'ye satış yapan firmalar için CBAM, DORA, CRA, NIS2 ve AI Act hazırlığı: Eco-Report çalışma alanı ve hazırlık kitleri.",
      h1: "AB'ye satış yapıyorsanız", vurgu: "dosyanız hazır olsun.",
      giris: "Alıcınız sizden veri istediğinde dosyanız kaynaklı ve düzenli olmalı. Eco-Report ve kitler hazırlık içindir; resmî beyan veya hukuki görüş değildir.",
      sorunlar: [["Veri dağınık", "Emisyon ve sözleşme bilgisi farklı kişilerde durur."], ["Mevzuat değişiyor", "Tarih ve eşikler güncellenir; eski bilgiyle hazırlık boşa gider."], ["Karar gerekçesiz", "Hangi sonucun hangi maddeye dayandığı yazılmaz."]],
      yazilar: [["CBAM (SKDM) 2026 Rehberi", "/blog/blog-cbam-2026-tam-rehber"], ["DORA Türk Yazılım Firmasını Bağlar mı?", "/blog/blog-dora-turk-yazilim-firmasini-baglar-mi-ab-bankasina-hizmet-veren-tedarikci"], ["CRA Nedir?", "/blog/blog-cra-nedir-ab-ye-yazilim-satan-uretici-kapsamda-mi"]],
    },
    en: {
      slug: "eu-compliance", ad: "EU compliance", seo: "EU Compliance: CBAM, DORA, CRA and NIS2 | Nechh",
      aciklama: "CBAM, DORA, CRA, NIS2 and AI Act preparation for companies selling into the EU: the Eco-Report workspace and preparation kits.",
      h1: "Selling into the EU?", vurgu: "Have your file ready.",
      giris: "When a buyer asks for data, your file should be sourced and tidy. Eco-Report and the kits are for preparation; they are not an official declaration or legal advice.",
      sorunlar: [["Scattered data", "Emission and contract details sit with different people."], ["Moving rules", "Dates and thresholds change; preparing on old information is wasted work."], ["No reasoning", "Nobody writes down which article a result rests on."]],
      yazilar: [["What Is CBAM?", "/en/blog/blog-what-is-cbam-europes-response-to-carbon-leakage"], ["What Is the Cyber Resilience Act?", "/en/blog/blog-what-is-the-cra-are-non-eu-software-makers-in-scope"], ["What Is DORA?", "/en/blog/blog-what-is-dora-digital-operational-resilience-in-finance"]],
    },
  },
  {
    urunler: ["tonsora", "paletra"],
    tr: {
      slug: "isletme", ad: "Küçük işletme", seo: "Küçük İşletme: Salon ve Kiralama Uygulamaları | Nechh",
      aciklama: "Berber, kuaför ve ekipman kiralama işletmeleri için randevu, sözleşme, iade ve alacak takibi: TONSORA ve PALETRA.",
      h1: "Defteri bırakın,", vurgu: "işi telefonda tutun.",
      giris: "Salon randevusu ve makine kiralama takibi için iki ayrı uygulama. İkisi de App Store ve Google Play'de.",
      sorunlar: [["Karışan saatler", "Kâğıt defterde randevular üst üste gelir."], ["Unutulan alacak", "Kimden ne kadar kaldığı iade günü hatırlanmaz."], ["Boş duran makine", "Hangi ekipmanın kiralanmadığı fark edilmez."]],
      yazilar: [["E-Fatura Geçiş Rehberi 2026", "/blog/blog-efatura-gecis-rehberi-2026"], ["İSG Denetimi Öncesi Kontrol Listesi", "/blog/blog-isg-denetimi-oncesi-kontrol-listesi"], ["KVKK Aydınlatma Metni Nasıl Hazırlanır?", "/blog/blog-kvkk-aydinlatma-metni"]],
    },
    en: {
      slug: "business", ad: "Small business", seo: "Small Business: Salon and Rental Apps | Nechh",
      aciklama: "Appointments, contracts, returns and receivables for barbershops, salons and equipment rental businesses: TONSORA and PALETRA.",
      h1: "Put the paper book down,", vurgu: "run it on your phone.",
      giris: "Two separate apps for salon appointments and equipment rental. Both are on the App Store and Google Play.",
      sorunlar: [["Mixed-up times", "Appointments overlap in a paper book."], ["Forgotten receivables", "Who owes what is not remembered on return day."], ["Idle machines", "Nobody notices which equipment is not rented."]],
      yazilar: [],
    },
  },
];

function SektorSayfasi({ slug, locale }: { slug?: string; locale: "tr" | "en" }) {
  const en = locale === "en";
  const sektor = SEKTORLER.find((s) => s[locale].slug === slug);
  if (!sektor) return <PageFrame locale={locale} title={en ? "Page not found" : "Sayfa bulunamadı"} noindex><section className="not-found"><p className="eyebrow">404</p><h1>{en ? "This page is not here." : "Bu sayfa burada değil."}</h1></section></PageFrame>;
  const t = sektor[locale];
  const urunler = (en ? englishProducts : products).filter((p) => sektor.urunler.includes(p.slug));
  const uyum = t.slug === "ab-uyum" || t.slug === "eu-compliance";
  return (
    <PageFrame locale={locale} title={t.seo} description={t.aciklama}>
      <section className="page-hero page-hero-solutions">
        <div className="page-hero-rail"><span>SECTOR</span><i /></div>
        <div><p className="eyebrow">{t.ad.toLocaleUpperCase(en ? "en" : "tr")}</p><h1>{t.h1}<br /><em>{t.vurgu}</em></h1></div>
        <p className="page-hero-copy">{t.giris}</p>
      </section>
      <section className="problem-section">
        <div className="problem-grid">{t.sorunlar.map(([ad, metin], i) => <article className="problem-card" key={ad}><span className="problem-index">{"ABC"[i]}</span><h3>{ad}</h3><p>{metin}</p></article>)}</div>
      </section>
      <section className="solutions-index"><div className="solutions-list">{urunler.map((p) => <ProductCard key={p.slug} product={p} locale={locale} />)}</div>
        {uyum ? <Link href={en ? "/en/store" : "/magaza"} className="route-link sektor-kit">{en ? "See the preparation kits" : "Hazırlık kitlerini gör"} <ArrowUpRight size={17} /></Link> : null}
      </section>
      {t.yazilar.length ? (
        <section className="kaynak-serit">
          <p className="eyebrow">{en ? "RELATED READING" : "İLGİLİ YAZILAR"}</p>
          <ul>{t.yazilar.map(([ad, yol]) => <li key={yol}><Link href={yol}>{ad} <ArrowUpRight size={16} /></Link></li>)}</ul>
        </section>
      ) : null}
      <section className="contact-cta">
        <div><p className="eyebrow">{en ? "NEXT STEP" : "SONRAKİ ADIM"}</p><h2>{en ? <>Have a question<br /><em>about your work?</em></> : <>İşinizle ilgili<br /><em>bir sorunuz mu var?</em></>}</h2></div>
        <Link href={en ? "/en/contact" : "/iletisim"} className="button button-primary button-large">{en ? "Talk to the team" : "Ekiple konuş"} <ArrowUpRight size={19} /></Link>
      </section>
    </PageFrame>
  );
}

type P = { params?: { slug?: string } };
export default function Sektor({ params }: P) { return <SektorSayfasi slug={params?.slug} locale="tr" />; }
export function EnglishSector({ params }: P) { return <SektorSayfasi slug={params?.slug} locale="en" />; }
