/** Mağaza: filtrelenebilir katalog. Kartta fiyat, teslim biçimi ve tür; kapsam paket sayfasında. */
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { PageFrame } from "@/components/SiteShell";
import { teslimOzeti } from "@/lib/paketBilgi";
import { SITE } from "@/lib/seo";
import { magazaGruplari, magazaGrubu, paketler, ucretliHizmetler } from "@/lib/site";

const kalemler = [...paketler, ...ucretliHizmetler];

function Katalog({ locale }: { locale: "tr" | "en" }) {
  const en = locale === "en";
  const [grup, setGrup] = useState("hepsi");
  const gorunen = kalemler.filter((k) => grup === "hepsi" || magazaGrubu(k.slug)?.id === grup);
  const filtre = (id: string, ad: string) => (
    <button key={id} type="button" className={grup === id ? "archive-category is-active" : "archive-category"} aria-pressed={grup === id} onClick={() => setGrup(id)}>{ad}</button>
  );
  return (
    <>
      <section className="magaza-filtre" aria-label={en ? "Filter products" : "Ürünleri filtrele"}>
        {filtre("hepsi", en ? "All" : "Tümü")}
        {magazaGruplari.map((g) => filtre(g.id, en ? g.en : g.ad))}
        <span role="status">{gorunen.length} / {kalemler.length}</span>
      </section>
      <section className="katalog-grid">
        {gorunen.map((k) => (
          <article className="katalog-karti" key={k.slug}>
            <p className="eyebrow">{en ? magazaGrubu(k.slug)?.en : magazaGrubu(k.slug)?.ad}</p>
            <h2>{k.ad}</h2>
            <p className="katalog-ozet">{k.ozet}</p>
            <p className="katalog-fiyat"><strong>{k.fiyat}</strong> <small>{k.fiyatNot}</small></p>
            {!en && <p className="katalog-teslim">{teslimOzeti(k.slug)}</p>}
            <Link href={en ? "/en/contact" : `/magaza/${k.slug}`} className="route-link" aria-label={en ? `Ask about ${k.ad}` : `${k.ad}: kapsamı gör`}>
              {en ? "Ask about this pack" : "Hazırlık kapsamını gör"} <ArrowUpRight size={18} />
            </Link>
          </article>
        ))}
      </section>
    </>
  );
}

export default function Store() {
  return (
    <PageFrame
      title="Mağaza"
      jsonLd={[{ "@type": "ItemList", itemListElement: kalemler.map((k, i) => ({ "@type": "ListItem", position: i + 1, name: k.ad, url: `${SITE}/magaza/${k.slug}` })) }]}
    >
      <section className="services-hero">
        <div className="page-hero-rail"><span>STORE / 01</span><i /></div>
        <div>
          <p className="eyebrow">UYUM ARAÇLARI VE MAĞAZA</p>
          <h1>Kendi ekibinizle başlayın,<br /><em>gerekirse biz devralalım.</em></h1>
        </div>
        <p>
          Dijital paketler kendi başınıza kullanabileceğiniz hazır çalışma
          materyalidir. Danışmanlık ise süreci birlikte yürüttüğümüz hizmettir.
          Mobil uygulamalarımız <Link href="/cozumler" className="metin-bag">Uygulamalar</Link> sayfasındadır.
        </p>
      </section>
      <Katalog locale="tr" />
    </PageFrame>
  );
}

export function EnglishStore() {
  return (
    <PageFrame
      locale="en"
      title="Store"
      description="Nechh Robotics compliance packs and services: CBAM, data protection, occupational safety, GDPR and e-invoicing."
    >
      <section className="services-hero">
        <div className="page-hero-rail"><span>STORE / 01</span><i /></div>
        <div>
          <p className="eyebrow">COMPLIANCE TOOLS AND STORE</p>
          <h1>Start with your own team,<br /><em>hand it over when needed.</em></h1>
        </div>
        <p>
          Digital packs are working materials you can use on your own.
          Consulting is a service we carry out together.
          Pack pages are in Turkish; write to us for scope in English.
        </p>
      </section>
      <Katalog locale="en" />
    </PageFrame>
  );
}
