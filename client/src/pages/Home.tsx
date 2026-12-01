/** Ana sayfa (TR + EN): uygulama odaklı hero → üç kategori → öne çıkan uygulamalar → yönlendirme → güven → senaryolar → kaynaklar → iletişim. */
import { ArrowDownRight, ArrowUpRight, CheckCircle2, Network, ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import { PageFrame } from "@/components/SiteShell";
import { ProductCard } from "@/components/ProductCard";
import { SectionLead } from "@/components/SectionLead";
import { UcKategori } from "@/components/UcKategori";
import { UrunBul } from "@/components/UrunBul";
import KurumsalVideo from "@/components/KurumsalVideo";
import { SITE } from "@/lib/seo";
import { assets, englishProducts, paketler, products, yolHaritasi } from "@/lib/site";

/** 13 Eyl 2026 (Hasan: "DORA icin ana sayfaya bir yer ekle, taninsin").
 *  Fiyat ELLE yazilmaz: magaza kaydindan okunur. */
const doraKiti = paketler.find((p) => p.slug === "dora-tedarikci-hazirlik-kiti");

const SEKTOR_BAGLARI = {
  tr: [["Sağlık", "Hekimler arası hasta yönlendirmesi kayıtta kalsın.", "/sektor/saglik"], ["Hukuk", "Dava yönlendirmesi ve iş birliği takip edilebilir olsun.", "/sektor/hukuk"], ["AB uyum", "Alıcınız veri istediğinde dosyanız hazır olsun.", "/sektor/ab-uyum"], ["Küçük işletme", "Salon randevusu ve kiralama telefonda yönetilsin.", "/sektor/isletme"]],
  en: [["Health", "Keep physician-to-physician referrals on record.", "/en/sector/health"], ["Legal", "Make case referrals and collaboration easy to follow.", "/en/sector/legal"], ["EU compliance", "Have your file ready when a buyer asks for data.", "/en/sector/eu-compliance"], ["Small business", "Run salon appointments and rentals on your phone.", "/en/sector/business"]],
};

const KAYNAKLAR = {
  tr: [["CBAM (SKDM) 2026: AB’ye İhracat Yapanlar İçin Tam Rehber", "/blog/blog-cbam-2026-tam-rehber"], ["AI Act: Yüksek Risk Ertelendi, İki Yeni Yasak Geldi", "/blog/blog-ai-act-yuksek-risk-ertelendi-ama-2-aralik-2026-iki-yeni-yasak-geliyor"], ["Hasta Sevkinde WhatsApp Neden Yetmiyor?", "/blog/blog-hasta-sevkinde-whatsapp-neden-yetmiyor"], ["Avukatlar Arası Dava Yönlendirme", "/blog/blog-avukatlar-arasi-dava-yonlendirme"]],
  en: [["What Is CBAM? Europe’s Response to Carbon Leakage", "/en/blog/blog-what-is-cbam-europes-response-to-carbon-leakage"], ["AI Act: High-Risk Delayed, Two New Prohibitions", "/en/blog/blog-ai-act-high-risk-delayed-two-new-prohibitions-from-december-2026"], ["Why WhatsApp Is Not Enough for Patient Referrals", "/en/blog/blog-why-whatsapp-is-not-enough-for-patient-referrals"], ["Case Referrals Between Lawyers", "/en/blog/blog-case-referrals-between-lawyers"]],
};

function AnaSayfa({ locale }: { locale: "tr" | "en" }) {
  const en = locale === "en";
  const liste = en ? englishProducts : products;
  // Öne çıkanlar: iki mağazada birden yayında olan uygulamalar.
  const one = liste.filter((p) => p.stores?.play && p.stores?.appStore);
  // Modul listesi KOPYALANMAZ; urun kaydindan okunur.
  const ecoModulleri = liste.find((urun) => urun.slug === "eco-report")?.modules ?? [];

  return (
    <PageFrame locale={locale} jsonLd={[{ "@type": "WebSite", name: "Nechh Robotics", url: en ? `${SITE}/en` : SITE, inLanguage: locale }]}>
      <section className="hero">
        <div className="hero-reference"><span>NR / 01</span><i /></div>
        <div className="hero-copy">
          <p className="eyebrow">{en ? "APPS AND DIGITAL PRODUCTS" : "UYGULAMALAR VE DİJİTAL ÜRÜNLER"}</p>
          <h1>{en ? <>Apps that make<br /><em>daily work</em> easier.</> : <>Günlük işi kolaylaştıran<br /><em>uygulamalar.</em></>}</h1>
          <p className="hero-description">{en ? "Mobile apps for pets, skincare, salons, rental, health and law. Plus preparation tools for EU compliance and custom software." : "Evcil hayvan, cilt bakımı, salon, kiralama, sağlık ve hukuk için mobil uygulamalar. AB uyumu için hazırlık araçları ve özel yazılım."}</p>
          <div className="hero-actions">
            <Link href={en ? "/en/solutions" : "/cozumler"} className="button button-primary">{en ? "Explore the apps" : "Uygulamaları keşfet"} <ArrowDownRight size={18} /></Link>
            <Link href={en ? "/en/contact" : "/iletisim"} className="button button-text">{en ? "Talk to the team" : "Ekiple konuş"} <ArrowUpRight size={17} /></Link>
          </div>
          <div className="hero-note"><span className="signal-dot" /> {en ? "For: individuals, small businesses, physicians, lawyers and companies selling into the EU." : "Kimin için: bireyler, küçük işletmeler, hekimler, avukatlar ve AB'ye satış yapan firmalar."}</div>
        </div>
        <div className="hero-visual-wrap">
          <div className="hero-visual-label"><span>APPS</span><span>iOS · ANDROID · WEB</span></div>
          <img src={assets.hero} srcSet="/medya/hero-800.webp 800w, /medya/hero.webp 1920w" sizes="(max-width: 960px) 100vw, 50vw" width={1920} height={1080} fetchPriority="high" alt={en ? "Abstract network representing connected products" : "Birbirine bağlı ürünleri temsil eden soyut ağ"} className="hero-visual" />
          <div className="hero-annotation annotation-one"><span /> {en ? "DATA CONTROL" : "VERİ KONTROLÜ"}</div>
          <div className="hero-annotation annotation-two"><span /> {en ? "TRACEABLE FLOW" : "İZLENEBİLİR AKIŞ"}</div>
        </div>
      </section>

      <UcKategori locale={locale} />

      <section className="solutions-section" id="cozumler">
        <SectionLead number="02" eyebrow={en ? "FEATURED APPS" : "ÖNE ÇIKAN UYGULAMALAR"} title={en ? <>On the App Store<br /><em>and Google Play.</em></> : <>App Store'da<br /><em>ve Google Play'de.</em></>} copy={en ? "Apps that are live in both stores today." : "Bugün iki mağazada birden yayında olan uygulamalar."} />
        <div className="solutions-list">{one.map((product) => <ProductCard key={product.slug} product={product} locale={locale} />)}</div>
        <Link href={en ? "/en/solutions" : "/cozumler"} className="route-link">{en ? "See all apps and tools" : "Tüm uygulama ve araçları görün"} <ArrowUpRight size={18} /></Link>
      </section>

      <UrunBul locale={locale} />

      <section className="principles-section">
        <div className="principles-background">N</div>
        <SectionLead number="03" eyebrow={en ? "WORKING PRINCIPLES" : "ÇALIŞMA İLKELERİ"} dark title={en ? <>Before the promise,<br /><em>the way we work.</em></> : <>Sözümüzden önce,<br /><em>çalışma biçimimiz.</em></>} copy={en ? "Our method is vertical AI: each product is built around the workflow of a single field, with clear limits." : "Yöntemimiz dikey yapay zekâ: her ürün tek bir alanın iş akışına göre, sınırları açık yazılarak kurulur."} />
        <div className="principles-list">
          <article><span><Network size={22} /></span><div><h3>{en ? "Sector context" : "Sektör bağlamı"}</h3><p>{en ? "We build for the particular flow and language of a field rather than one generic tool." : "Tek bir yatay araç yerine, her alanın özel akışına ve diliyle uyumlu çözümler geliştirmeyi hedefleriz."}</p></div><b>01</b></article>
          <article><span><ShieldCheck size={22} /></span><div><h3>{en ? "Data control" : "Veri kontrolü"}</h3><p>{en ? "Where possible your records stay on your own device. " : "Kayıtlarınız mümkün olan yerde kendi cihazınızda kalır. "}<Link href={en ? "/en/trust" : "/guven"} className="koyu-bag">{en ? "See what each app uses" : "Hangi uygulama ne kullanıyor, bakın"}</Link></p></div><b>02</b></article>
          <article><span><CheckCircle2 size={22} /></span><div><h3>{en ? "Clear boundaries" : "Açık sınırlar"}</h3><p>{en ? "Stating where a product does not stand in formal processes is part of building trust." : "Bir ürünün rolünü ve resmî süreçlerde nerede durmadığını açıkça ifade etmek, güvenin parçasıdır."}</p></div><b>03</b></article>
        </div>
      </section>

      <section className="sektor-serit">
        <p className="eyebrow">{en ? "USE CASES" : "KULLANIM SENARYOLARI"}</p>
        <h2>{en ? <>Which problem<br /><em>are you solving?</em></> : <>Hangi sorunu<br /><em>çözmek istiyorsunuz?</em></>}</h2>
        <div>{SEKTOR_BAGLARI[locale].map(([ad, metin, yol]) => <Link key={yol} href={yol}><h3>{ad}</h3><p>{metin}</p><ArrowUpRight size={18} aria-hidden="true" /></Link>)}</div>
      </section>

      {!en && doraKiti && (
        <section className="dora-serit" id="dora">
          <div className="dora-serit-lead">
            <p className="eyebrow">DORA · AB FİNANS SEKTÖRÜ</p>
            <h2>AB bankasına yazılım mı veriyorsunuz?<br /><em>DORA sözleşmesi size de gelir.</em></h2>
            <p>
              DORA 17 Ocak 2025'ten beri uygulanıyor. Yükümlü olan banka; ama madde 30 gereği
              sözleşmede denetim hakkı, olay desteği, veri konumu ve çıkış planı <strong>sizden</strong> isteniyor.
            </p>
          </div>
          <div className="dora-serit-govde">
            <ul>
              {doraKiti.icerik.slice(0, 4).map((satir) => (
                <li key={satir}><CheckCircle2 size={16} /> {satir}</li>
              ))}
            </ul>
            <div className="dora-serit-eylem">
              <Link href="/magaza/dora-tedarikci-hazirlik-kiti" className="button button-primary">
                {doraKiti.ad} · {doraKiti.fiyat} <ArrowUpRight size={17} />
              </Link>
              <small>{doraKiti.sinir}</small>
            </div>
          </div>
        </section>
      )}

      <section className="uyum-serit" id="uyum">
        <div className="uyum-serit-lead">
          <p className="eyebrow">{en ? `EU COMPLIANCE · ${ecoModulleri.length} REGULATION MODULES` : `AB UYUMU · ${ecoModulleri.length} MEVZUAT MODÜLÜ`}</p>
          <h2>{en ? <>CBAM is not alone.<br /><em>{ecoModulleri.length} regulations, one tool.</em></> : <>CBAM tek başına değil.<br /><em>Aynı araçta {ecoModulleri.length} mevzuat.</em></>}</h2>
          {en ? (
            <p>Eco-Report bases every decision on the official text: regulation data is pulled by machine from the Official Journal of the EU and mevzuat.gov.tr, and amendments are tracked automatically. When a question is unanswered it <strong>does not guess</strong> — it says "cannot decide".</p>
          ) : (
            <p>Eco-Report her kararı resmî metne dayandırır: mevzuat verisi AB Resmî Gazetesi ve mevzuat.gov.tr metinlerinden makineyle çekilir, değişiklikler otomatik izlenir. Bir soru cevaplanmadığında <strong>tahmin etmez</strong>, "karar verilemedi" der.</p>
          )}
          <small>{en ? "It produces a preparation draft; it is not accredited verification, an official declaration or legal advice." : "Hazırlık taslağı üretir; akredite doğrulama, resmî beyan ya da hukuki görüş değildir."}</small>
        </div>
        <div className="uyum-serit-govde">
          <ul className="uyum-modul-listesi">
            {ecoModulleri.map((modul) => <li key={modul.name}><strong>{modul.name}</strong><span>{modul.basis}</span></li>)}
          </ul>
          <div className="uyum-serit-eylem">
            <Link href={en ? "/en/solutions/eco-report" : "/cozumler/eco-report"} className="button button-primary">{en ? "See the modules" : "Modülleri incele"} <ArrowUpRight size={17} /></Link>
            <a href="https://ecoreport.nechhrobotics.com" target="_blank" rel="noreferrer" className="button button-text">{en ? "Open the app" : "Uygulamayı aç"} <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>

      {!en && (
        <section className="yol-haritasi">
          <div className="yol-lead">
            <p className="eyebrow">SIRADAKİ ÇALIŞMALAR</p>
            <h2>Bugün çalışanlar bunlar.<br /><em>Üzerinde çalıştıklarımız da var.</em></h2>
            <p className="yol-uyari">
              Aşağıdakiler <strong>yayında olan ürünler değildir.</strong> Kanuni
              zemini, kapsamı ve veri ihtiyacı çıkarılmış; hazırlık ve geliştirme
              sırası budur. Bir tarih taahhüdü vermiyoruz.
            </p>
          </div>
          <div className="yol-liste">
            {yolHaritasi.map((kalem) => (
              <article key={kalem.kod} className={kalem.durum === "hazirlik" ? "yol-oge is-hazirlik" : "yol-oge"}>
                <span className="yol-kod">{kalem.kod}</span>
                <div className="yol-govde">
                  <h3>{kalem.ad}</h3>
                  <p>{kalem.aciklama}</p>
                </div>
                <div className="yol-etiketler">
                  <b>{kalem.bolge}</b>
                  <small>{kalem.faz}</small>
                  <em>{kalem.durum === "hazirlik" ? "Hazırlık aşamasında" : "Planlandı"}</em>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {!en && (
        <section className="video-serit">
          <div className="video-serit-lead">
            <p className="eyebrow">TANITIM</p>
            <h2>Uyum ürünlerimizi <em>videoda</em> izleyin.</h2>
            <p>Regülasyona tabi sektörler için geliştirdiğimiz ürünlerin tanıtımı (3,5 dakika).</p>
          </div>
          <KurumsalVideo />
        </section>
      )}

      <section className="kaynak-serit">
        <p className="eyebrow">{en ? "RESOURCES" : "KAYNAKLAR"}</p>
        <ul>{KAYNAKLAR[locale].map(([ad, yol]) => <li key={yol}><Link href={yol}>{ad} <ArrowUpRight size={16} /></Link></li>)}</ul>
        <Link href={en ? "/en/blog" : "/blog"} className="route-link">{en ? "All resources" : "Tüm kaynaklar"} <ArrowUpRight size={17} /></Link>
      </section>

      <section className="contact-cta">
        <div><p className="eyebrow">{en ? "NEXT STEP" : "BİR SONRAKİ ADIM"}</p><h2>{en ? <>Tell us what you need.<br /><em>We will point the way.</em></> : <>Ne aradığınızı yazın,<br /><em>doğru ürünü söyleyelim.</em></>}</h2></div>
        <Link href={en ? "/en/contact" : "/iletisim"} className="button button-primary button-large">{en ? "Talk to the team" : "Ekiple konuş"} <ArrowUpRight size={19} /></Link>
      </section>
    </PageFrame>
  );
}

export default function Home() { return <AnaSayfa locale="tr" />; }
export function EnglishHome() { return <AnaSayfa locale="en" />; }
