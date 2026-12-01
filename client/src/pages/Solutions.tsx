/** Katalog: uygulamalar, uyum araçları ve profesyonel hizmetler üç ayrı bölümde. */
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { PageFrame } from "@/components/SiteShell";
import { ProductCard } from "@/components/ProductCard";
import { UcKategori } from "@/components/UcKategori";
import { SITE } from "@/lib/seo";
import { englishProducts, products } from "@/lib/site";
import { urunEk } from "@/lib/urunEk";

function Katalog({ locale }: { locale: "tr" | "en" }) {
  const en = locale === "en";
  const liste = en ? englishProducts : products;
  const taban = en ? "/en/solutions" : "/cozumler";
  const uygulamalar = liste.filter((p) => urunEk[p.slug].tur === "uygulama");
  const araclar = liste.filter((p) => urunEk[p.slug].tur === "web");
  return (
    <PageFrame
      locale={locale}
      title={en ? "Apps and Compliance Tools" : "Uygulamalar ve Uyum Araçları"}
      jsonLd={[{ "@type": "ItemList", itemListElement: liste.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: `${SITE}${taban}/${p.slug}` })) }]}
    >
      <section className="page-hero page-hero-solutions">
        <div className="page-hero-rail"><span>INDEX / 01</span><i /></div>
        <div>
          <p className="eyebrow">{en ? "APPS AND PRODUCTS" : "UYGULAMALAR VE ÜRÜNLER"}</p>
          <h1>{en ? <>Apps for daily work.<br /><em>Tools for compliance.</em></> : <>Günlük iş için uygulamalar.<br /><em>Uyum için araçlar.</em></>}</h1>
        </div>
        <p className="page-hero-copy">{en ? "Each card shows who the app is for, what it solves and where you can get it. Store links are shown only for apps that are live." : "Her kartta uygulamanın kimin için olduğu, neyi çözdüğü ve nereden indirildiği yazar. Mağaza bağlantısı yalnızca yayında olan uygulamada görünür."}</p>
      </section>

      <section className="solutions-index" id="uygulamalar">
        <div className="index-rule"><h2>{en ? `APPS / ${uygulamalar.length}` : `UYGULAMALAR / ${uygulamalar.length}`}</h2><i /></div>
        <div className="solutions-list">{uygulamalar.map((p) => <ProductCard key={p.slug} product={p} locale={locale} />)}</div>
        <div className="index-rule index-rule-ara" id="uyum"><h2>{en ? "COMPLIANCE TOOLS" : "UYUM ARAÇLARI"}</h2><i /></div>
        <div className="solutions-list">
          {araclar.map((p) => <ProductCard key={p.slug} product={p} locale={locale} />)}
          <article className="product-card product-dossier tone-compliance">
            <div className="product-card-topline"><span>{en ? "STORE" : "MAĞAZA"}</span><span className="tur-etiketi">{en ? "Preparation kit" : "Hazırlık kiti"}</span></div>
            <div className="product-card-body">
              <p className="product-category">CBAM · DORA · CRA · NIS2 · AI Act · EUDR · KVKK</p>
              <div className="product-name-line"><h3>{en ? "Preparation kits" : "Hazırlık kitleri"}</h3></div>
              <p>{en ? "Checklists, templates and guides your own team can work with. Each kit states its scope and limits." : "Kendi ekibinizle çalışacağınız kontrol listeleri, şablonlar ve rehberler. Her kit kapsamını ve sınırını yazar."}</p>
            </div>
            <Link href={en ? "/en/store" : "/magaza"} className="product-card-link">{en ? "See the kits" : "Hazırlık kapsamını gör"} <ArrowUpRight size={18} /></Link>
          </article>
        </div>
      </section>

      <UcKategori locale={locale} yalniz="hizmet" />

      <section className="contact-cta">
        <div><p className="eyebrow">{en ? "NOT SURE?" : "KARAR VEREMEDİNİZ Mİ?"}</p><h2>{en ? <>Answer three questions,<br /><em>see one or two products.</em></> : <>Üç soruyu yanıtlayın,<br /><em>bir iki ürün önerelim.</em></>}</h2></div>
        <Link href={en ? "/en#bul" : "/#bul"} className="button button-primary button-large">{en ? "Find my product" : "Bana uygun ürünü bul"} <ArrowUpRight size={19} /></Link>
      </section>
    </PageFrame>
  );
}

export default function Solutions() { return <Katalog locale="tr" />; }
export function EnglishSolutions() { return <Katalog locale="en" />; }
