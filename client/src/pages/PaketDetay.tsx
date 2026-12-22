/** Evidence Grid: fiyat, kapsam, sınır ve ödeme adımları aynı sayfada; satın almadan önce her şey görünür. */
import { ArrowLeft, ArrowUpRight, Building2, Check, ShieldCheck } from "lucide-react";
import { Link, useRoute } from "wouter";
import { PageFrame } from "@/components/SiteShell";
import { paketSorulari, TESLIM_METNI, UYGULAMA_SIPARISI, VARSAYILAN_TESLIM } from "@/lib/paketBilgi";
import { SITE } from "@/lib/seo";
import { magazaGrubu, odeme, paketler, ucretliHizmetler } from "@/lib/site";

const SIPARIS_ADRESI = "https://ecoreport.nechhrobotics.com/";

// 21 Eki 2026: odemeden once guven — paketin modulune ait ornek rapor (kurgusal veri, gecersiz
// Rapor No) ve firma basina bir ucretsiz ilk rapor. Uygulamada raporu olmayan sablon paketlerinde yok.
const ORNEK_RAPOR_MODULU: Record<string, string> = {
  "PRICE-002": "cbam",
  "PRICE-004": "cbam",
  "PRICE-005": "cbam",
  "PRICE-006": "cbam",
  "PRICE-008": "dora",
  "PRICE-014": "cra",
  "PRICE-015": "nis2",
  "PRICE-016": "ai-act",
  "PRICE-017": "csrd",
  "PRICE-018": "eudr",
  "PRICE-019": "dpp",
  "PRICE-009": "kvkk-gdpr",
  "PRICE-011": "kvkk-gdpr",
};

function UygulamaSiparisKutusu({ paketKodu }: { paketKodu: string }) {
  const ornekModul = ORNEK_RAPOR_MODULU[paketKodu];
  return (
    <div className="odeme-kutusu">
      <div className="odeme-baslik">
        <Building2 size={20} />
        <span>Ödeme: banka havalesi / EFT</span>
      </div>
      {ornekModul ? (
        <div className="odeme-once">
          <p>
            <strong>Ödemeden önce:</strong> alacağınız raporun birebir örneğine bakın (kurgusal veriyle,
            "ÖRNEK" filigranlı). İlk raporunuz ücretsiz — firma başına bir kez, onaylı.
          </p>
          <p>
            <a href={`${SIPARIS_ADRESI}api/ornek-rapor.pdf?modul=${ornekModul}`} target="_blank" rel="noopener noreferrer">
              Örnek raporu açın <ArrowUpRight size={14} />
            </a>
            {" · "}
            <a href={`${SIPARIS_ADRESI}?view=order&paket=PRICE-000`}>
              Ücretsiz ilk raporu talep edin <ArrowUpRight size={14} />
            </a>
          </p>
        </div>
      ) : null}
      <p className="odeme-para-birimi">{odeme.paraBirimiNotu}</p>
      <a
        className="button button-primary"
        href={`${SIPARIS_ADRESI}?view=order&paket=${paketKodu}`}
      >
        Sipariş formunu açın <ArrowUpRight size={17} />
      </a>
      <ol className="odeme-adimlar">
        <li>
          <span>1</span>
          <p>Formu doldurun ve onayları verin. Size bir <strong>referans kodu</strong> ve ödenecek TL tutarı verilir.</p>
        </li>
        <li>
          <span>2</span>
          <p>Tutarı gösterilen IBAN'a gönderin; açıklamaya <strong>yalnızca referans kodunu</strong> yazın.</p>
        </li>
        <li>
          <span>3</span>
          <p>
            {TESLIM_METNI[paketKodu] ?? VARSAYILAN_TESLIM}
          </p>
        </li>
      </ol>
      <p className="odeme-not">
        Kredi kartı ile çevrimiçi ödeme alınmamaktadır.
      </p>
    </div>
  );
}

function OdemeKutusu({ urunAdi }: { urunAdi: string }) {
  const hazir = Boolean(odeme.iban);
  return (
    <div className="odeme-kutusu">
      <div className="odeme-baslik">
        <Building2 size={20} />
        <span>Ödeme: banka havalesi / EFT</span>
      </div>
      <p className="odeme-para-birimi">{odeme.paraBirimiNotu}</p>
      {hazir ? (
        <dl className="odeme-bilgi">
          <div><dt>Hesap sahibi</dt><dd>{odeme.sahip}</dd></div>
          <div><dt>IBAN</dt><dd className="odeme-iban">{odeme.iban}</dd></div>
        </dl>
      ) : (
        <p className="odeme-bekliyor">
          Havale bilgileri hazırlanıyor. Bu arada aşağıdaki adresten bize
          yazarsanız hesap bilgilerini e-posta ile iletiriz.
        </p>
      )}
      <ol className="odeme-adimlar">
        <li>
          <span>1</span>
          <p>
            Havale açıklamasına <strong>“{urunAdi}”</strong> yazın ve firma
            unvanınızı ekleyin.
          </p>
        </li>
        <li>
          <span>2</span>
          <p>
            Dekontu <a href={`mailto:${odeme.eposta}?subject=${encodeURIComponent(urunAdi + " — sipariş")}`}>{odeme.eposta}</a>{" "}
            adresine gönderin. <small>Bu adres siparişinizi ulaştırmanız içindir; başka bir işlem gerekmez.</small>
          </p>
        </li>
        <li>
          <span>3</span>
          <p>
            Paket, firmanız adına lisanslanmış olarak <strong>aynı gün</strong>{" "}
            e-postanıza gelir.
          </p>
        </li>
      </ol>
      <p className="odeme-not">
        Kredi kartı ile çevrimiçi ödeme alınmamaktadır.
      </p>
    </div>
  );
}

export default function PaketDetay() {
  const [, params] = useRoute("/magaza/:slug");
  const slug = params?.slug;
  const paket = paketler.find((p) => p.slug === slug);
  const hizmet = ucretliHizmetler.find((h) => h.slug === slug);

  if (!paket && !hizmet) {
    return (
      <PageFrame title="Paket bulunamadı" description="Aradığınız paket mağazada yer almıyor." noindex>
        <section className="not-found">
          <h1>Bu paket mağazada yok.</h1>
          <p>Adres değişmiş olabilir. Mağazadaki güncel listeye göz atın.</p>
          <Link href="/magaza" className="route-link">Mağazaya dön <ArrowUpRight size={18} /></Link>
        </section>
      </PageFrame>
    );
  }

  const ad = paket?.ad ?? hizmet!.ad;
  const aile = paket?.aile ?? hizmet!.aile;
  const ozet = paket?.ozet ?? hizmet!.ozet;
  const fiyat = paket?.fiyat ?? hizmet!.fiyat;
  const fiyatNot = paket?.fiyatNot ?? hizmet!.fiyatNot;
  const sinir = paket?.sinir ?? hizmet!.sinir;

  return (
    <PageFrame
      title={paket?.seoBaslik ?? hizmet?.seoBaslik ?? ad}
      description={ozet}
      jsonLd={[{
        "@type": hizmet ? "Service" : "Product",
        name: ad,
        description: ozet,
        ...(hizmet ? { provider: { "@type": "Organization", name: "Nechh Robotics", url: SITE } } : { brand: { "@type": "Brand", name: "Nechh Robotics" }, image: `${SITE}/medya/og-tr.jpg` }),
        offers: { "@type": "Offer", price: fiyat.replace(/[^0-9,]/g, "").replace(",", "."), priceCurrency: "EUR", availability: "https://schema.org/InStock", url: `${SITE}/magaza/${slug}`,
          // Search Console 19 Ara 2026: iade şartı istendi; /iade sayfasındaki "ilk 7 gün tam iade" kuralıyla aynı
          hasMerchantReturnPolicy: { "@type": "MerchantReturnPolicy", applicableCountry: "TR", returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow", merchantReturnDays: 7, returnFees: "https://schema.org/FreeReturn", merchantReturnLink: `${SITE}/iade` } },
      }]}
    >
      <section className="paket-hero">
        <Link href="/magaza" className="article-back"><ArrowLeft size={15} /> MAĞAZA</Link>
        <p className="eyebrow">{magazaGrubu(slug!)?.ad} · {aile}</p>
        <h1>{ad}</h1>
        <p className="paket-hero-ozet">{ozet}</p>
        <div className="paket-hero-fiyat">
          <strong>{fiyat}</strong>
          <small>{fiyatNot}</small>
        </div>
      </section>

      <section className="sss-bolum">
        <p className="eyebrow">SATIN ALMADAN ÖNCE</p>
        <dl className="paket-sorular">
          {paketSorulari(slug!, ozet, sinir, Boolean(hizmet)).map(([soru, cevap]) => <div key={soru}><dt>{soru}</dt><dd>{cevap}</dd></div>)}
        </dl>
      </section>

      <section className="paket-govde">
        <div className="paket-kapsam">
          {paket && (
            <>
              <p className="eyebrow">PAKETTE NE VAR</p>
              <ul className="paket-icerik">
                {paket.icerik.map((satir) => (
                  <li key={satir}><Check size={16} /> {satir}</li>
                ))}
              </ul>
            </>
          )}
          <div className="service-boundary">
            <span>SINIR</span>
            <small>{sinir}</small>
          </div>
          <div className="paket-guvence">
            <article>
              <ShieldCheck size={19} />
              <h3>Lisanslı teslimat</h3>
              <p>Dijital paketler firmanızın adıyla damgalanır; firma içi kullanım içindir.</p>
            </article>
            <article>
              <Check size={19} />
              <h3>Dürüst kapsam</h3>
              <p>Hazırlık ve şablon hizmeti veriyoruz; akredite doğrulama yapmıyoruz.</p>
            </article>
          </div>
        </div>
        <aside className="paket-yan">
          {slug && UYGULAMA_SIPARISI[slug] ? (
            <UygulamaSiparisKutusu paketKodu={UYGULAMA_SIPARISI[slug]} />
          ) : (
            <OdemeKutusu urunAdi={ad} />
          )}
          <div className="paket-soru">
            <p>Emin değil misiniz?</p>
            <Link href="/iletisim" className="route-link">Önce soru sorun <ArrowUpRight size={17} /></Link>
          </div>
        </aside>
      </section>
    </PageFrame>
  );
}
