/** Ürün güncellemeleri — urunEk.surum'dan okunur (mağazada görülen son sürüm). */
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { PageFrame } from "@/components/SiteShell";
import { DurumEtiketleri } from "@/components/ProductCard";
import { englishProducts, products } from "@/lib/site";
import { ayYaz, urunEk } from "@/lib/urunEk";

function Liste({ locale }: { locale: "tr" | "en" }) {
  const en = locale === "en";
  const liste = (en ? englishProducts : products)
    .filter((p) => urunEk[p.slug].surum)
    .sort((a, b) => urunEk[b.slug].surum!.tarih.localeCompare(urunEk[a.slug].surum!.tarih));
  return (
    <PageFrame locale={locale} title={en ? "Product Updates" : "Ürün Güncellemeleri"}>
      <section className="services-hero">
        <div className="page-hero-rail"><span>RELEASES / 01</span><i /></div>
        <div><p className="eyebrow">{en ? "PRODUCT UPDATES" : "ÜRÜN GÜNCELLEMELERİ"}</p><h1>{en ? <>What changed<br /><em>in our apps.</em></> : <>Son sürümlerde<br /><em>neler değişti?</em></>}</h1></div>
        <p>{en ? "Latest version available in the stores for each app." : "Her uygulamanın mağazada bulunan son sürümü."}</p>
      </section>
      <section className="guven-liste">
        {liste.map((p) => {
          const s = urunEk[p.slug].surum!;
          return (
            <article key={p.slug}>
              <div><h2>{p.name} {s.no}</h2><small>{ayYaz(s.tarih, locale)}</small></div>
              <div>
                <p>{s.not[locale]}</p>
                <DurumEtiketleri product={p} locale={locale} />
                <p className="guven-baglar"><Link href={`${en ? "/en/solutions" : "/cozumler"}/${p.slug}`}>{urunEk[p.slug].cta[locale]} <ArrowUpRight size={14} /></Link></p>
              </div>
            </article>
          );
        })}
      </section>
    </PageFrame>
  );
}

export default function Guncellemeler() { return <Liste locale="tr" />; }
export function EnglishUpdates() { return <Liste locale="en" />; }
