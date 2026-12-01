/** Katalog kartı: ürün türü, durum, hedef kullanıcı, çözdüğü problem ve ürüne özel CTA. */
import { ArrowUpRight, Leaf } from "lucide-react";
import { Link } from "wouter";
import type { Product } from "@/lib/site";
import { durumlar, turAdi, urunEk } from "@/lib/urunEk";

export function UrunLogo({ slug, boyut = 44 }: { slug: Product["slug"]; boyut?: number }) {
  const logo = urunEk[slug].logo;
  if (!logo) return <Leaf size={boyut / 2} strokeWidth={1.6} aria-hidden="true" />;
  return <img src={`/medya/logolar/${logo}-192.webp`} alt="" width={boyut} height={boyut} loading="lazy" className="urun-logo" />;
}

export function DurumEtiketleri({ product, locale }: { product: Product; locale: "tr" | "en" }) {
  return (
    <ul className="durum-etiketleri" aria-label={locale === "en" ? "Availability" : "Durum"}>
      {durumlar(product, locale).map((durum) => <li key={durum}>{durum}</li>)}
    </ul>
  );
}

export function ProductCard({ product, featured = false, locale = "tr" }: { product: Product; featured?: boolean; locale?: "tr" | "en" }) {
  const isEnglish = locale === "en";
  const ek = urunEk[product.slug];
  return (
    <article className={`product-card product-dossier tone-${product.tone}${featured ? " is-featured" : ""}`}>
      <div className="product-card-topline"><span>{product.eyebrow}</span><span className="tur-etiketi">{turAdi(product.slug, locale)}</span></div>
      <div className="product-card-body">
        <p className="product-category">{product.category}</p>
        <div className="product-name-line"><h3>{product.name}</h3><UrunLogo slug={product.slug} /></div>
        <p>{product.summary}</p>
      </div>
      <dl className="kart-bilgi">
        <div><dt>{isEnglish ? "For" : "Kimin için"}</dt><dd>{ek.kitle[locale]}</dd></div>
        <div><dt>{isEnglish ? "Problem" : "Çözdüğü"}</dt><dd>{ek.sorun[locale]}</dd></div>
      </dl>
      <DurumEtiketleri product={product} locale={locale} />
      <Link href={isEnglish ? `/en/solutions/${product.slug}` : `/cozumler/${product.slug}`} className="product-card-link">
        {ek.cta[locale]} <ArrowUpRight size={18} />
      </Link>
    </article>
  );
}
