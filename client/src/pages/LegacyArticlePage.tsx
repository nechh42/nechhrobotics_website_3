/** Evidence Grid: migrated articles retain their original public text while gaining readable typography and clear archive provenance.
 *  18 Eyl 2026: `date` taşıyan yazı yeni yazıdır — "taşınmış arşiv" damgası yerine tarih ve ürün bağlantısı gösterilir. */
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { PageFrame } from "@/components/SiteShell";
import { legacyArticles, legacyEnglishArticles } from "@/lib/legacyArticles";
import { useEffect } from "react";
import { kategoriUrunu } from "@/lib/kaynakTuru";
import { SITE } from "@/lib/seo";
import { englishProducts, products } from "@/lib/site";

type ArticleProps = { params?: { slug?: string }; locale?: "tr" | "en" };

function tarihYaz(date: string, isEnglish: boolean) {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(isEnglish ? "en-GB" : "tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/** 13 Eki 2026: yazılardaki **kalın** işaretleri canlıda yıldız olarak görünüyordu (ölçüldü). */
function kalinla(metin: string) {
  return metin.split(/(\*\*[^*]+\*\*)/g).map((parca, i) =>
    parca.length > 4 && parca.startsWith("**") && parca.endsWith("**") ? <strong key={i}>{parca.slice(2, -2)}</strong> : parca,
  );
}

/** AdSense yalnız yazı sayfalarında yüklenir (1 Ara 2026); kurumsal ve ürün sayfalarında yoktur. */
function reklamYukle() {
  if (document.getElementById("adsense")) return;
  const s = document.createElement("script");
  s.id = "adsense";
  s.async = true;
  s.crossOrigin = "anonymous";
  s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7812184746705631";
  document.head.appendChild(s);
}

export default function LegacyArticlePage({ params, locale = "tr" }: ArticleProps) {
  useEffect(reklamYukle, []);
  const isEnglish = locale === "en";
  const article = (isEnglish ? legacyEnglishArticles : legacyArticles).find((item) => item.slug === params?.slug);
  const backHref = isEnglish ? "/en/blog" : "/blog";
  if (!article) return <PageFrame locale={locale} title={isEnglish ? "Article not found" : "Makale bulunamadı"} noindex><section className="not-found"><p className="eyebrow">404 / ARCHIVE</p><h1>{isEnglish ? "This note is not in the archive." : "Bu not arşivde bulunamadı."}</h1><Link href={backHref} className="button button-primary"><ArrowLeft size={17} /> {isEnglish ? "Back to blog" : "Blog yazılarına dönün"}</Link></section></PageFrame>;

  const urun = article.product ?? kategoriUrunu(article.category);
  const product = urun ? (isEnglish ? englishProducts : products).find((item) => item.slug === urun) : undefined;
  const productHref = product ? (isEnglish ? `/en/solutions/${product.slug}` : `/cozumler/${product.slug}`) : undefined;

  const hero = article.date ? (
    <>
      <p className="eyebrow">{article.category} / NECHH ROBOTICS</p>
      <h1>{article.title}</h1>
      <p>{article.excerpt}</p>
      <div className="article-metadata"><span>{tarihYaz(article.date, isEnglish).toLocaleUpperCase(isEnglish ? "en-GB" : "tr-TR")}</span><span>NECHH ROBOTICS</span><span>{article.category}</span></div>
    </>
  ) : (
    <>
      <p className="eyebrow">{article.category} / {isEnglish ? "ARCHIVE" : "ARŞİV"}</p>
      <h1>{article.title}</h1>
      <p>{article.excerpt}</p>
      <div className="article-metadata"><span>{isEnglish ? "MAY–JULY 2026" : "MAYIS–TEMMUZ 2026"}</span><span>NECHH ROBOTICS</span><span>{isEnglish ? "CURRENTNESS REVIEW REQUIRED" : "GÜNCELLİK KONTROLÜ GEREKİR"}</span><span>{article.category}</span></div>
    </>
  );

  const note = article.date
    ? (isEnglish
      ? `Written by Nechh Robotics on ${tarihYaz(article.date, true)}. Regulatory details reflect the position on that date; check current official sources before acting.`
      : `Nechh Robotics tarafından ${tarihYaz(article.date, false)} tarihinde yazıldı. Mevzuat bilgileri o günün durumunu yansıtır; uygulamadan önce güncel resmî kaynaklardan kontrol edin.`)
    : (isEnglish
      ? "Written by Nechh Robotics between May and July 2026. Verify time-sensitive regulatory details against current official sources before acting."
      : "Nechh Robotics tarafından Mayıs–Temmuz 2026 döneminde yazıldı. Zaman duyarlı düzenleyici ayrıntıları uygulamaya geçmeden önce güncel resmî kaynaklardan doğrulayın.");

  const url = `${SITE}${backHref}/${article.slug}`;
  const sema = {
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    inLanguage: locale,
    mainEntityOfPage: url,
    image: `${SITE}/medya/og-${locale}.jpg`,
    author: { "@type": "Organization", name: "Nechh Robotics", url: SITE },
    publisher: { "@type": "Organization", name: "Nechh Robotics", url: SITE },
    ...(article.date && { datePublished: article.date, dateModified: article.date }),
  };

  return <PageFrame locale={locale} title={article.title} description={article.excerpt} ogType="article" jsonLd={[sema]}><section className="article-hero"><Link href={backHref} className="article-back"><ArrowLeft size={16} /> {isEnglish ? "RESOURCES" : "KAYNAKLAR"}</Link>{hero}</section><article className="article-body"><aside><span>{article.date ? (isEnglish ? "ABOUT THIS ARTICLE" : "BU YAZI HAKKINDA") : (isEnglish ? "ARCHIVE NOTE" : "ARŞİV NOTU")}</span><i /><p>{note}</p></aside><div>{article.body.map((paragraph, index) => <p key={`${article.slug}-${index}`}>{kalinla(paragraph)}</p>)}</div></article>{product && productHref ? <section className="article-cta"><div><p className="eyebrow">{product.name}</p><h2>{product.category}<br /><em>{isEnglish ? "see how it works." : "nasıl çalıştığına bakın."}</em></h2></div><Link href={productHref} className="route-link">{isEnglish ? `Open ${product.name}` : `${product.name} sayfasına gidin`} <ArrowUpRight size={18} /></Link></section> : <section className="article-cta"><div><p className="eyebrow">{isEnglish ? "NEXT CONTEXT" : "SONRAKİ BAĞLAM"}</p><h2>{isEnglish ? <>Discuss the workflow<br /><em>behind the question.</em></> : <>Sorunun arkasındaki iş akışını<br /><em>birlikte konuşalım.</em></>}</h2></div><Link href={isEnglish ? "/en/contact" : "/iletisim"} className="route-link">{isEnglish ? "Contact Nechh" : "Nechh ile iletişime geçin"} <ArrowUpRight size={18} /></Link></section>}</PageFrame>;
}

export function EnglishLegacyArticlePage(props: Omit<ArticleProps, "locale">) { return <LegacyArticlePage {...props} locale="en" />; }
