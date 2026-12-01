/** Sitenin üç katmanı: Uygulamalar, Uyum Araçları, Profesyonel Hizmetler. */
import { ArrowUpRight, FileCheck2, Smartphone, Wrench } from "lucide-react";
import { Link } from "wouter";

const KATEGORILER = [
  {
    id: "uygulama", Ikon: Smartphone,
    tr: { ad: "Uygulamalar", metin: "Telefonunuza indirip hemen kullanacağınız ürünler: evcil hayvan, cilt bakımı, salon, kiralama, astroloji, sağlık ve hukuk.", cta: "Uygulamaları keşfet", href: "/cozumler" },
    en: { ad: "Apps", metin: "Products you download and use right away: pets, skincare, salons, rental, astrology, health and law.", cta: "Explore the apps", href: "/en/solutions" },
  },
  {
    id: "uyum", Ikon: FileCheck2,
    tr: { ad: "Uyum Araçları", metin: "Eco-Report çalışma alanı ve CBAM, DORA, NIS2, KVKK gibi konularda hazırlık kitleri.", cta: "Araçları incele", href: "/magaza" },
    en: { ad: "Compliance Tools", metin: "The Eco-Report workspace and preparation kits for CBAM, DORA, NIS2, KVKK and similar rules.", cta: "See the tools", href: "/en/store" },
  },
  {
    id: "hizmet", Ikon: Wrench,
    tr: { ad: "Profesyonel Hizmetler", metin: "Özel uygulama ve yazılım geliştirme, iş akışı otomasyonu, veri hazırlığı ve danışmanlık.", cta: "Ekiple konuş", href: "/hizmetler" },
    en: { ad: "Professional Services", metin: "Custom app and software development, workflow automation, data preparation and consulting.", cta: "Talk to the team", href: "/en/services" },
  },
];

export function UcKategori({ locale, yalniz }: { locale: "tr" | "en"; yalniz?: string }) {
  return (
    <section className="uc-kategori">
      {KATEGORILER.filter((k) => !yalniz || k.id === yalniz).map((k) => {
        const t = k[locale];
        return (
          <article key={k.id}>
            <k.Ikon size={26} strokeWidth={1.6} aria-hidden="true" />
            <h2>{t.ad}</h2>
            <p>{t.metin}</p>
            <Link href={t.href} className="route-link">{t.cta} <ArrowUpRight size={17} /></Link>
          </article>
        );
      })}
    </section>
  );
}
