/** Galeri (11 Kas 2026): yalnız kurumsal tanıtım videosu + her uygulamanın logosu. */
import { PageFrame } from "@/components/SiteShell";
import KurumsalVideo from "@/components/KurumsalVideo";
import { englishProducts, galeriLogolar } from "@/lib/site";
import { urunEk } from "@/lib/urunEk";

function GaleriSayfasi({ locale }: { locale: "tr" | "en" }) {
  const en = locale === "en";
  const logolar = en
    ? englishProducts.filter((p) => urunEk[p.slug].logo).map((p) => ({ dosya: `/medya/logolar/${urunEk[p.slug].logo}-192.webp`, baslik: `${p.name} · ${p.category}` }))
    : galeriLogolar;
  return (
    <PageFrame locale={locale} title={en ? "Gallery" : "Galeri"}>
      <section className="services-hero">
        <div className="page-hero-rail"><span>GALLERY / 01</span><i /></div>
        <div>
          <p className="eyebrow">{en ? "GALLERY" : "GALERİ"}</p>
          <h1>Nechh Robotics,<br /><em>{en ? "in short." : "kısaca."}</em></h1>
        </div>
        <p>{en ? "Our introduction video (in Turkish) and the apps we build." : "Kurumsal tanıtım videomuz ve geliştirdiğimiz uygulamalar."}</p>
      </section>

      <section className="galeri-bolum is-koyu">
        <div className="galeri-baslik">
          <p className="eyebrow">{en ? "INTRODUCTION VIDEO" : "TANITIM VİDEOSU"}</p>
          <h2>{en ? "In motion" : "Hareket halinde"}</h2>
        </div>
        <KurumsalVideo />
      </section>

      <section className="galeri-bolum">
        <div className="galeri-baslik">
          <p className="eyebrow">{en ? "OUR APPS" : "UYGULAMALARIMIZ"}</p>
          <h2>{en ? "Logos" : "Logolar"}</h2>
        </div>
        <div className="galeri-logo-grid">
          {logolar.map((logo) => (
            <figure key={logo.dosya} className="galeri-logo">
              <img src={logo.dosya} alt={logo.baslik} width={192} height={192} loading="lazy" />
              <figcaption>{logo.baslik}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </PageFrame>
  );
}

export default function Galeri() { return <GaleriSayfasi locale="tr" />; }
export function EnglishGallery() { return <GaleriSayfasi locale="en" />; }
