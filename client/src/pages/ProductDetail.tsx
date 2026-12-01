/** Ürün sayfası — TR ve EN aynı şablon: değer önerisi, hedef kullanıcı, problem, özellikler, mağaza, veri/gizlilik, SSS, sonraki adım. */
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { Link } from "wouter";
import { PageFrame } from "@/components/SiteShell";
import { MagazaRozetleri } from "@/components/MagazaRozetleri";
import { DurumEtiketleri, UrunLogo } from "@/components/ProductCard";
import { SITE } from "@/lib/seo";
import { cbamMaliyet, getEnglishProduct, getProduct, paketler } from "@/lib/site";
import { ayYaz, durumlar, turAdi, urunEk } from "@/lib/urunEk";

type ProductDetailProps = { params?: { slug?: string }; locale?: "tr" | "en" };

const METIN = {
  tr: {
    liste: "/cozumler", listeAd: "UYGULAMALAR", yok: "Bu ürün rotası bulunamadı.", don: "Uygulamalara dönün",
    kime: "Kimin için?", sorun: "Hangi problemi çözüyor?", baglam: "NE YAPAR?", yaklasim: "ÖNE ÇIKANLAR", yaklasimH: <>Öne çıkan<br /><em>özellikler.</em></>,
    modEyebrow: "MEVZUAT MODÜLLERİ", modP: "Her modül kararını resmî metne dayandırır; cevaplanmayan soruyu tahmin etmez. Hazırlık taslağı üretir, hukuki görüş vermez.", uygulamada: "Uygulamada aç",
    guvenEyebrow: "VERİ VE GİZLİLİK", guvenH: <>Veriniz nerede<br /><em>durur?</em></>, servis: "Kullanılan servisler", gizlilik: "Gizlilik politikası", destek: "Destek", surum: "Son sürüm", tumu: "Tüm ürün güncellemeleri", guven: "Güven ve gizlilik merkezi",
    sss: "SIK SORULANLAR", nerede: "Nereden indirilir veya açılır?", kimlere: "Kimler kullanabilir?", veri: "Verilerim nerede tutuluyor?", yardim: "Sorun yaşarsam kime yazarım?", yardimC: "nechhlab.global@gmail.com adresine ya da iletişim formuna yazabilirsiniz. Mesajlar genellikle 2 iş günü içinde yanıtlanır.",
    sonEyebrow: "SONRAKİ ADIM", sonH: <>Denemek için<br /><em>bir dokunuş yeter.</em></>, konus: "Ekiple konuş", web: "Web sürümünü aç",
  },
  en: {
    liste: "/en/solutions", listeAd: "APPS", yok: "This product route is not available.", don: "Back to apps",
    kime: "Who is it for?", sorun: "What problem does it solve?", baglam: "WHAT IT DOES", yaklasim: "HIGHLIGHTS", yaklasimH: <>What<br /><em>stands out.</em></>,
    modEyebrow: "REGULATION MODULES", modP: "Every module bases its decision on the official text and never guesses an unanswered question. It produces a preparation draft, not legal advice.", uygulamada: "Open in the app",
    guvenEyebrow: "DATA AND PRIVACY", guvenH: <>Where does your<br /><em>data stay?</em></>, servis: "Services used", gizlilik: "Privacy policy", destek: "Support", surum: "Latest release", tumu: "All product updates", guven: "Trust and privacy centre",
    sss: "FREQUENTLY ASKED", nerede: "Where can I get it?", kimlere: "Who can use it?", veri: "Where is my data kept?", yardim: "Who do I contact if I have a problem?", yardimC: "Write to nechhlab.global@gmail.com or use the contact form. We usually reply within 2 business days.",
    sonEyebrow: "NEXT STEP", sonH: <>Ready to<br /><em>try it?</em></>, konus: "Talk to the team", web: "Open the web version",
  },
};

export default function ProductDetail({ params, locale = "tr" }: ProductDetailProps) {
  const en = locale === "en";
  const t = METIN[locale];
  const product = en ? getEnglishProduct(params?.slug) : getProduct(params?.slug);
  if (!product) {
    return <PageFrame locale={locale} title={en ? "Product not found" : "Ürün bulunamadı"} noindex><section className="not-found"><p className="eyebrow">404</p><h1>{t.yok}</h1><Link href={t.liste} className="button button-primary"><ArrowLeft size={17} /> {t.don}</Link></section></PageFrame>;
  }

  const ek = urunEk[product.slug];
  const uygulama = ek.tur === "uygulama";
  const platform = [product.stores?.appStore && "iOS", product.stores?.play && "Android", ek.web && "Web"].filter(Boolean).join(", ");
  const jsonLd = [{
    "@type": uygulama ? "MobileApplication" : "WebApplication",
    name: product.name,
    description: product.summary,
    url: `${SITE}${t.liste}/${product.slug}`,
    operatingSystem: platform,
    applicationCategory: product.category,
    ...(ek.logo && { image: `${SITE}/medya/logolar/${ek.logo}.png` }),
    ...(ek.surum?.no && { softwareVersion: ek.surum.no }),
    sameAs: [product.stores?.appStore, product.stores?.play, ek.web].filter(Boolean),
    publisher: { "@type": "Organization", name: "Nechh Robotics", url: SITE },
  }];
  const sorular = [
    [t.kimlere, ek.kitle[locale]],
    [t.nerede, `${durumlar(product, locale).join(" · ")}.`],
    [t.veri, ek.veri[locale]],
    [t.yardim, t.yardimC],
  ];
  const destek = ek.destek.startsWith("mailto:") ? "nechhlab.global@gmail.com" : `nechhrobotics.com${ek.destek}`;

  return (
    <PageFrame locale={locale} title={product.seoTitle ?? product.name} description={product.summary} jsonLd={jsonLd} ogImage={ek.logo && `/medya/logolar/${ek.logo}.png`}>
      <section className={`product-hero tone-${product.tone}`}>
        <div className="product-hero-rail"><Link href={t.liste}><ArrowLeft size={16} /> {t.listeAd}</Link><i /></div>
        <div className="product-hero-content">
          <p className="eyebrow">{product.eyebrow} · {turAdi(product.slug, locale)}</p>
          <h1>{product.name}</h1>
          <p className="product-hero-category">{product.category}</p>
          <p className="product-hero-summary">{product.summary}</p>
          <DurumEtiketleri product={product} locale={locale} />
          <div className="hero-actions">
            {uygulama ? null : <a href={product.externalUrl} target="_blank" rel="noreferrer" className="button button-primary">{product.externalLabel} <ExternalLink size={17} /></a>}
            {uygulama && ek.web ? <a href={ek.web} target="_blank" rel="noreferrer" className="button button-text">{t.web} <ArrowUpRight size={16} /></a> : null}
          </div>
          <MagazaRozetleri stores={product.stores} locale={locale} />
        </div>
        <div className="product-orbit" aria-hidden="true"><span className="orbit-dot dot-a" /><span className="orbit-dot dot-b" /><span className="orbit-dot dot-c" />{ek.logo ? <span className="orbit-logo"><UrunLogo slug={product.slug} boyut={168} /></span> : <b>{product.eyebrow.split(" /")[0]}</b>}</div>
      </section>

      <section className="urun-kime">
        <article><h2>{t.kime}</h2><p>{ek.kitle[locale]}</p></article>
        <article><h2>{t.sorun}</h2><p>{ek.sorun[locale]}</p></article>
      </section>

      {/* MALIYET SERIDI — 13 Eyl 2026. "Resmi degilse neden para odeyeyim" sorusunun cevabi;
          sayilar Eco-Report'un kendi motorundan olculdu. */}
      {!en && product.slug === "eco-report" && (
        <section className="maliyet-serit">
          <div className="maliyet-baslik">
            <p className="eyebrow">NEDEN GEREKLİ</p>
            <h2>{cbamMaliyet.baslik}</h2>
            <p>{cbamMaliyet.altBaslik}</p>
          </div>
          <div className="maliyet-kutular">
            {cbamMaliyet.yillar.map((y) => (
              <article key={y.yil} className="maliyet-kutu">
                <span className="maliyet-yil">{y.yil}</span>
                <strong>{y.tutar}</strong>
                <small>varsayılan değer {y.ceza} cezalı</small>
              </article>
            ))}
          </div>
          <p className="maliyet-ornek">{cbamMaliyet.ornek}</p>
          <p className="maliyet-kapanis">{cbamMaliyet.kapanis}</p>
          <p className="maliyet-dipnot">{cbamMaliyet.dipnot}</p>
        </section>
      )}

      <section className="product-context">
        <div className="context-label"><span>{t.baglam}</span><i /></div>
        <div className="context-copy"><h2>{product.useCase}</h2><p>{product.longDescription}</p></div>
      </section>

      <section className="product-principles">
        <div className="principle-intro"><p className="eyebrow">{t.yaklasim}</p><h2>{t.yaklasimH}</h2></div>
        <div className="principle-detail-list">{product.principles.map((principle, index) => <article key={principle.label}><span>0{index + 1}</span><div><h3>{principle.label}</h3><p>{principle.detail}</p></div></article>)}</div>
      </section>

      {ek.ekran ? (
        <section className="urun-ekran">
          <p className="eyebrow">{en ? "SCREENSHOTS" : "EKRAN GÖRÜNTÜLERİ"}</p>
          <h2>{en ? (ek.ekran.en ? "Inside the app" : "Inside the app (Turkish)") : "Uygulamanın içinden"}</h2>
          <ul tabIndex={0} aria-label={en ? "Screenshots" : "Ekran görüntüleri"}>
            {(ek.ekran[locale] ?? ek.ekran.tr).map((alt, i) => (
              <li key={alt}><img src={`/medya/ekran/${product.slug}-${ek.ekran?.[locale] ? locale : "tr"}-${i + 1}.webp`} alt={alt} width={480} height={1040} loading="lazy" /></li>
            ))}
          </ul>
        </section>
      ) : null}

      {product.modules ? (
        <section className="product-modules">
          <div className="section-head"><p className="eyebrow">{t.modEyebrow}</p><h2>{en ? <>Modules running<br /><em>inside the product.</em></> : <>Ürünün içinde çalışan<br /><em>{product.modules.length} modül.</em></>}</h2><p>{t.modP}</p></div>
          <div className="module-list">{product.modules.map((modul) => { const paket = !en && modul.paket ? paketler.find((p) => p.slug === modul.paket) : undefined; return <article key={modul.name}><h3>{modul.name}</h3><p className="module-basis">{modul.basis}</p><p>{modul.detail}</p>{paket ? <Link href={`/magaza/${paket.slug}`} className="module-action">{paket.ad} · {paket.fiyat} <ArrowUpRight size={14} /></Link> : modul.uygulama ? <a href={modul.uygulama} target="_blank" rel="noreferrer" className="module-action">{t.uygulamada} <ExternalLink size={14} /></a> : null}</article>; })}</div>
        </section>
      ) : null}

      <section className="urun-guven">
        <div><p className="eyebrow">{t.guvenEyebrow}</p><h2>{t.guvenH}</h2></div>
        <div>
          <p>{ek.veri[locale]}</p>
          <dl className="kart-bilgi">
            <div><dt>{t.servis}</dt><dd>{ek.ucuncuTaraf[locale]}</dd></div>
            <div><dt>{t.gizlilik}</dt><dd><a href={ek.gizlilik[locale]}>nechhrobotics.com{ek.gizlilik[locale]}</a></dd></div>
            <div><dt>{t.destek}</dt><dd><a href={ek.destek}>{destek}</a></dd></div>
            {ek.surum ? <div><dt>{t.surum}</dt><dd>{ek.surum.no} · {ayYaz(ek.surum.tarih, locale)}. {ek.surum.not[locale]} <Link href={en ? "/en/updates" : "/guncellemeler"}>{t.tumu}</Link></dd></div> : null}
          </dl>
          <Link href={en ? "/en/trust" : "/guven"} className="route-link">{t.guven} <ArrowUpRight size={17} /></Link>
        </div>
      </section>

      <section className="sss-bolum">
        <p className="eyebrow">{t.sss}</p>
        <div className="sss-liste">{sorular.map(([soru, cevap]) => <details key={soru}><summary>{soru}</summary><p>{cevap}</p></details>)}</div>
      </section>

      <section className="product-outbound">
        <div><p className="eyebrow">{t.sonEyebrow}</p><h2>{t.sonH}</h2></div>
        <div className="sonraki-adim">
          {uygulama ? <MagazaRozetleri stores={product.stores} locale={locale} /> : <a href={product.externalUrl} target="_blank" rel="noreferrer" className="route-link">{product.externalLabel} <ArrowUpRight size={19} /></a>}
          <Link href={en ? "/en/contact" : "/iletisim"} className="route-link">{t.konus} <ArrowUpRight size={17} /></Link>
        </div>
      </section>
    </PageFrame>
  );
}

export function EnglishProductDetail(props: Omit<ProductDetailProps, "locale">) { return <ProductDetail {...props} locale="en" />; }
