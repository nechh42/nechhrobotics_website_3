/** Evidence Grid: mineral-white surfaces, a visible information rail, and restrained audit-blue interaction. */
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { assets, englishNavItems, navItems, products } from "@/lib/site";
import { SITE, aciklamaYap, baslikYap, dilCifti, yolDuzelt } from "@/lib/seo";
import { ssrMeta } from "@/lib/ssrMeta";

type PageFrameProps = {
  children: ReactNode;
  title?: string;
  description?: string;
  locale?: "tr" | "en";
  /** 4 Eki 2026: olmayan yollar icin noindex. Soft-404 duzeltmesi. */
  noindex?: boolean;
  /** Paylaşım görseli (site köküne göre yol). Boşsa dilin genel görseli kullanılır. */
  ogImage?: string;
  ogType?: "website" | "article";
  jsonLd?: object[];
};

function BrandLockup({ locale }: { locale: "tr" | "en" }) {
  return (
    <Link href={locale === "en" ? "/en" : "/"} className="brand-lockup" aria-label={locale === "en" ? "Nechh Robotics home" : "Nechh Robotics ana sayfa"}>
      <img src={assets.mark} alt="" className="brand-mark" width={43} height={43} />
      <span className="brand-wordmark">
        <strong>NECHH</strong>
        <small>ROBOTICS</small>
      </span>
    </Link>
  );
}

export function SiteHeader({ locale = "tr" }: { locale?: "tr" | "en" }) {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const isEnglish = locale === "en";
  const items = isEnglish ? englishNavItems : navItems;
  const cift = dilCifti(location);
  const digerDil = isEnglish ? (cift?.tr ?? "/") : (cift?.en ?? "/en");
  const ust = useRef<HTMLElement>(null);
  const dugme = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Menü açıkken odak başlık + panel içinde döner; Escape kapatır.
  function klavye(event: KeyboardEvent) {
    if (!isOpen) return;
    if (event.key === "Escape") {
      setIsOpen(false);
      dugme.current?.focus();
      return;
    }
    if (event.key !== "Tab") return;
    const odaklar = Array.from(ust.current?.querySelectorAll<HTMLElement>("a[href], button") ?? []).filter((el) => el.offsetParent !== null);
    const ilk = odaklar[0];
    const son = odaklar[odaklar.length - 1];
    if (event.shiftKey && document.activeElement === ilk) {
      event.preventDefault();
      son?.focus();
    } else if (!event.shiftKey && document.activeElement === son) {
      event.preventDefault();
      ilk?.focus();
    }
  }

  return (
    <header className="site-header" ref={ust} onKeyDown={klavye}>
      <div className="header-frame">
        <BrandLockup locale={locale} />
        <nav className="desktop-nav" aria-label={isEnglish ? "Main navigation" : "Ana navigasyon"}>
          {items.map((item) => (
            <Link key={item.href} href={item.href} className={location === item.href ? "nav-link is-active" : "nav-link"} aria-current={location === item.href ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <Link href={digerDil} hrefLang={isEnglish ? "tr" : "en"} className="language-switch" aria-label={isEnglish ? "Türkçe siteye geç" : "Switch to English site"}>{isEnglish ? "TR" : "EN"}</Link>
          <button ref={dugme} className="menu-toggle" type="button" aria-controls="mobil-menu" onClick={() => setIsOpen((value) => !value)} aria-label={isOpen ? (isEnglish ? "Close menu" : "Menüyü kapat") : (isEnglish ? "Open menu" : "Menüyü aç")} aria-expanded={isOpen}>
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <div id="mobil-menu" className={isOpen ? "mobile-panel is-open" : "mobile-panel"} inert={!isOpen}>
        <nav aria-label={isEnglish ? "Mobile navigation" : "Mobil navigasyon"}>
          {items.map((item, index) => (
            <Link key={item.href} href={item.href} className="mobile-nav-link">
              <span>0{index + 1}</span>{item.label}<ArrowUpRight size={18} />
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter({ locale = "tr" }: { locale?: "tr" | "en" }) {
  const isEnglish = locale === "en";
  const labels = isEnglish
    ? { intro: "Apps and digital products that make everyday work easier, designed for each field.", discover: "Discover", products: "Products", contact: "Contact", request: "Contact page", mail: "Email", country: "Apps and digital products, made in Türkiye" }
    : { intro: "Günlük işi kolaylaştıran, sektöre göre tasarlanmış uygulamalar ve dijital ürünler.", discover: "Keşfedin", products: "Ürünler", contact: "İletişim", request: "İletişim sayfası", mail: "E-posta", country: "Türkiye merkezli uygulama ve dijital ürün girişimi" };
  const kesfet = isEnglish
    ? [...englishNavItems.slice(0, -1), { label: "Product Updates", href: "/en/updates" }, { label: "Gallery", href: "/en/gallery" }]
    : [...navItems.slice(0, -1), { label: "Ürün Güncellemeleri", href: "/guncellemeler" }, { label: "Galeri", href: "/galeri" }, { label: "Basın", href: "/basin" }];
  return (
    <footer className="site-footer">
      <div className="footer-topline" />
      <div className="footer-grid">
        <div className="footer-intro">
          <BrandLockup locale={locale} />
          <p>{labels.intro}</p>
          <a href="mailto:nechhlab.global@gmail.com" className="footer-mail">nechhlab.global@gmail.com <ArrowUpRight size={15} /></a>
        </div>
        <div className="footer-column">
          <span className="footer-label">{labels.discover}</span>
          {kesfet.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </div>
        <div className="footer-column">
          <span className="footer-label">{labels.products}</span>
          {products.map((product) => <Link key={product.slug} href={isEnglish ? `/en/solutions/${product.slug}` : `/cozumler/${product.slug}`}>{product.name}</Link>)}
        </div>
        <div className="footer-column">
          <span className="footer-label">{labels.contact}</span>
          <Link href={isEnglish ? "/en/contact" : "/iletisim"}>{labels.request}</Link>
          <a href="https://www.linkedin.com/in/nechh-r-5358a737a" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13} /></a>
          <a href="https://www.instagram.com/nechhrobotics" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13} /></a>
          <a href="https://www.tiktok.com/@nechhrobotics" target="_blank" rel="noreferrer">TikTok <ArrowUpRight size={13} /></a>
          <a href="https://x.com/nechhrobotics" target="_blank" rel="noreferrer">X <ArrowUpRight size={13} /></a>
          <a href="mailto:nechhlab.global@gmail.com">{labels.mail} <ArrowUpRight size={13} /></a>
        </div>
        <div className="footer-column">
          <span className="footer-label">{isEnglish ? "Legal" : "Yasal"}</span>
          <Link href={isEnglish ? "/en/trust" : "/guven"}>{isEnglish ? "Trust centre" : "Güven ve gizlilik"}</Link>
          <Link href="/kvkk">KVKK</Link>
          <Link href="/gizlilik">{isEnglish ? "Privacy" : "Gizlilik"}</Link>
          <Link href="/iade">{isEnglish ? "Refunds" : "İade"}</Link>
          <Link href="/sorumluluk">{isEnglish ? "Disclaimer" : "Sorumluluk"}</Link>
          <Link href="/sss">{isEnglish ? "FAQ" : "SSS"}</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Nechh Robotics</span>
        <span>{labels.country}</span>
      </div>
    </footer>
  );
}

export function PageFrame({ children, title, description, locale = "tr", noindex = false, ogImage, ogType = "website", jsonLd }: PageFrameProps) {
  const [location] = useLocation();
  const baslik = baslikYap(location, title);
  const aciklama = aciklamaYap(location, description);

  // Prerender sırasında (window yokken) <head> bilgisini topla; tarayıcıda etkisiz.
  if (typeof window === "undefined") {
    ssrMeta.current = { title: baslik, description: aciklama, locale, ogImage, ogType, jsonLd: jsonLd ?? [], alternates: noindex ? undefined : dilCifti(location) };
  }

  useEffect(() => {
    document.title = baslik;
    document.documentElement.lang = locale;
    document.querySelector('meta[name="description"]')?.setAttribute("content", aciklama);

    // Canonical HER SAYFA İÇİN kendi adresini gösterir.
    // 12 Ağu 2026 dersi: kökte sabit "/" canonical bırakmak tüm siteyi
    // dizinden düşürüyor — bu yüzden burada yola göre üretiliyor.
    {
      // 4 Eki 2026 soft-404 duzeltmesi: olmayan yolda canonical ANASAYFAYI gostermemeli ve
      // sayfa dizine girmemeli. noindex ise canonical silinir, robots meta eklenir.
      const mevcutCanonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
      let robots = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
      if (noindex) {
        if (mevcutCanonical) mevcutCanonical.remove();
        if (!robots) {
          robots = document.createElement("meta");
          robots.name = "robots";
          document.head.appendChild(robots);
        }
        robots.content = "noindex,follow";
      } else {
        if (robots) robots.remove();
        const yol = yolDuzelt(window.location.pathname);
        const adres = SITE + (yol === "/" ? "" : yol);
        let bag = mevcutCanonical;
        if (!bag) {
          bag = document.createElement("link");
          bag.rel = "canonical";
          document.head.appendChild(bag);
        }
        bag.href = adres;
      }
    }
  }, [baslik, aciklama, locale, noindex]);

  return (
    <div className="site-root">
      <a href="#icerik" className="atla">{locale === "en" ? "Skip to content" : "İçeriğe geç"}</a>
      <SiteHeader locale={locale} />
      <main id="icerik">{children}</main>
      <SiteFooter locale={locale} />
    </div>
  );
}
