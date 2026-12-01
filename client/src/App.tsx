/** Evidence Grid: routes preserve a simple, explicit public-site information architecture with legacy entry paths retained. */
import { lazy, Suspense, type ComponentType } from "react";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import Home, { EnglishHome } from "./pages/Home";
import NotFound from "./pages/NotFound";

/** Sayfalar ayrı dosyaya bölünür (1 Ara 2026); prerender lazy sayfaları bekler (entry-server). */
function sayfa<M>(yukle: () => Promise<M>, ad: keyof M) {
  return lazy(() => yukle().then((m) => ({ default: m[ad] as ComponentType<any> })));
}
const Solutions = sayfa(() => import("./pages/Solutions"), "default");
const EnglishSolutions = sayfa(() => import("./pages/Solutions"), "EnglishSolutions");
const ProductDetail = sayfa(() => import("./pages/ProductDetail"), "default");
const EnglishProductDetail = sayfa(() => import("./pages/ProductDetail"), "EnglishProductDetail");
const AiFabric = sayfa(() => import("./pages/AiFabric"), "default");
const About = sayfa(() => import("./pages/About"), "default");
const Contact = sayfa(() => import("./pages/Contact"), "default");
const Services = sayfa(() => import("./pages/Services"), "default");
const EnglishServices = sayfa(() => import("./pages/Services"), "EnglishServices");
const Store = sayfa(() => import("./pages/Store"), "default");
const EnglishStore = sayfa(() => import("./pages/Store"), "EnglishStore");
const PaketDetay = sayfa(() => import("./pages/PaketDetay"), "default");
const Galeri = sayfa(() => import("./pages/Galeri"), "default");
const EnglishGallery = sayfa(() => import("./pages/Galeri"), "EnglishGallery");
const SSS = sayfa(() => import("./pages/SSS"), "default");
const Basin = sayfa(() => import("./pages/Basin"), "default");
const HukukiSayfa = sayfa(() => import("./pages/HukukiSayfa"), "default");
const Guven = sayfa(() => import("./pages/Guven"), "default");
const EnglishTrust = sayfa(() => import("./pages/Guven"), "EnglishTrust");
const Guncellemeler = sayfa(() => import("./pages/Guncellemeler"), "default");
const EnglishUpdates = sayfa(() => import("./pages/Guncellemeler"), "EnglishUpdates");
const Sektor = sayfa(() => import("./pages/Sektor"), "default");
const EnglishSector = sayfa(() => import("./pages/Sektor"), "EnglishSector");
const TurkishArchive = sayfa(() => import("./pages/BlogArchive"), "TurkishArchive");
const EnglishArchive = sayfa(() => import("./pages/BlogArchive"), "EnglishArchive");
const LegacyArticlePage = sayfa(() => import("./pages/LegacyArticlePage"), "default");
const EnglishLegacyArticlePage = sayfa(() => import("./pages/LegacyArticlePage"), "EnglishLegacyArticlePage");
const EnglishAiFabric = sayfa(() => import("./pages/EnglishPages"), "EnglishAiFabric");
const EnglishAbout = sayfa(() => import("./pages/EnglishPages"), "EnglishAbout");
const EnglishContact = sayfa(() => import("./pages/EnglishPages"), "EnglishContact");

function Router() {
  const [location] = useLocation();
  // make sure to consider if you need authentication for certain routes
  return (
    <div key={location} className="route-transition"><Suspense fallback={<div className="sayfa-bekle" />}><Switch>
      <Route path="/" component={Home} />
      <Route path="/cozumler" component={Solutions} />
      <Route path="/cozumler/:slug" component={ProductDetail} />
      <Route path="/products/:slug" component={ProductDetail} />
      <Route path="/hizmetler" component={Services} />
      <Route path="/ai-fabric" component={AiFabric} />
      <Route path="/portfolio_nechh" component={AiFabric} />
      <Route path="/hakkimizda" component={About} />
      <Route path="/about" component={About} />
      <Route path="/kaynaklar/:slug" component={LegacyArticlePage} />
      <Route path="/kaynaklar" component={TurkishArchive} />
      <Route path="/blog/:slug" component={LegacyArticlePage} />
      <Route path="/blog" component={TurkishArchive} />
      <Route path="/galeri" component={Galeri} />
      <Route path="/sss" component={SSS} />
      <Route path="/basin" component={Basin} />
      <Route path="/faq" component={SSS} />
      <Route path="/kvkk" component={HukukiSayfa} />
      <Route path="/gizlilik" component={HukukiSayfa} />
      <Route path="/iade" component={HukukiSayfa} />
      <Route path="/sorumluluk" component={HukukiSayfa} />
      <Route path="/hesap-sil" component={HukukiSayfa} />
      <Route path="/kullanim-kosullari" component={HukukiSayfa} />
      <Route path="/en/gallery" component={EnglishGallery} />
      <Route path="/guven" component={Guven} />
      <Route path="/en/trust" component={EnglishTrust} />
      <Route path="/guncellemeler" component={Guncellemeler} />
      <Route path="/en/updates" component={EnglishUpdates} />
      <Route path="/sektor/:slug" component={Sektor} />
      <Route path="/en/sector/:slug" component={EnglishSector} />
      <Route path="/magaza/:slug" component={PaketDetay} />
      <Route path="/magaza" component={Store} />
      <Route path="/products/magaza" component={Store} />
      <Route path="/iletisim" component={Contact} />
      <Route path="/contact" component={Contact} />
      <Route path="/en" component={EnglishHome} />
      <Route path="/en/solutions" component={EnglishSolutions} />
      <Route path="/en/solutions/:slug" component={EnglishProductDetail} />
      <Route path="/en/services" component={EnglishServices} />
      <Route path="/en/ai-fabric" component={EnglishAiFabric} />
      <Route path="/en/about" component={EnglishAbout} />
      <Route path="/en/resources/:slug" component={EnglishLegacyArticlePage} />
      <Route path="/en/resources" component={EnglishArchive} />
      {/* 12 Eyl 2026: BU ROTA YOKTU. sitemap.xml Google'a /en/blog veriyor,
          vercel.json /en/resources -> /en/blog yonlendiriyor ve Ingilizce
          yazilardaki "Back to blog" baglantisi da oraya gidiyor -- ucu de
          NotFound'a dusuyordu. 12 Ingilizce yazi dogrudan adres bilinmeden
          ulasilamaz durumdaydi. */}
      <Route path="/en/blog" component={EnglishArchive} />
      <Route path="/en/blog/:slug" component={EnglishLegacyArticlePage} />
      <Route path="/en/store" component={EnglishStore} />
      <Route path="/en/contact" component={EnglishContact} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch></Suspense></div>
  );
}

export default function App() {
  return <ErrorBoundary><Router /></ErrorBoundary>;
}
