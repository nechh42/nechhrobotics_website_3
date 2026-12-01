/** Güven ve gizlilik merkezi — ürün bilgisi urunEk'ten okunur, burada tekrar yazılmaz. */
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { PageFrame } from "@/components/SiteShell";
import { englishProducts, products } from "@/lib/site";
import { durumlar, urunEk } from "@/lib/urunEk";

const ILKELER = {
  tr: [
    ["Veriyi az topla", "Uygulama hesapsız çalışabiliyorsa hesap istemeyiz. Kayıtlar mümkün olan yerde telefonda kalır."],
    ["Satış yok", "Kişisel verileri satmayız ve pazarlama için kimseyle paylaşmayız."],
    ["Yapay zekâ izinle", "Yapay zekâ kullanan uygulamalarda içerik yalnız siz istediğinizde ve izin verdiğinizde gönderilir."],
    ["Sorumluluk paylaşımı", "Sunucu ve uygulama güvenliği bizim; hesap bilgisinin ve cihaz yedeğinin korunması kullanıcının sorumluluğundadır."],
  ],
  en: [
    ["Collect little", "If an app can work without an account, we do not ask for one. Records stay on the phone where possible."],
    ["No selling", "We do not sell personal data or share it with anyone for marketing."],
    ["AI with permission", "In apps that use AI, content is sent only when you ask for it and give permission."],
    ["Shared responsibility", "Server and app security is ours; keeping account details and device backups safe is the user's."],
  ],
};

const YASAL: [string, string, string][] = [
  ["/kvkk", "KVKK Aydınlatma Metni", "KVKK notice (Turkish)"],
  ["/gizlilik", "Gizlilik Politikası", "Privacy policy (Turkish)"],
  ["/kullanim-kosullari", "Kullanım Koşulları", "Terms of use"],
  ["/hesap-sil", "Hesap ve Veri Silme", "Account and data deletion"],
  ["/sorumluluk", "Sorumluluk Reddi", "Disclaimer"],
  ["/iade", "İptal ve İade", "Refunds"],
];

function GuvenMerkezi({ locale }: { locale: "tr" | "en" }) {
  const en = locale === "en";
  return (
    <PageFrame locale={locale} title={en ? "Trust and Privacy" : "Güven ve Gizlilik"}>
      <section className="services-hero">
        <div className="page-hero-rail"><span>TRUST / 01</span><i /></div>
        <div><p className="eyebrow">{en ? "TRUST AND PRIVACY" : "GÜVEN VE GİZLİLİK"}</p><h1>{en ? <>Which app uses<br /><em>which data?</em></> : <>Hangi uygulama<br /><em>hangi veriyi kullanır?</em></>}</h1></div>
        <p>{en ? "A short summary per product. The privacy policy linked in each row is the binding text." : "Ürün ürün kısa özet. Bağlayıcı olan, her satırdaki gizlilik politikasıdır."}</p>
      </section>

      <section className="guven-liste">
        {(en ? englishProducts : products).map((p) => {
          const ek = urunEk[p.slug];
          return (
            <article key={p.slug}>
              <div><h2>{p.name}</h2><small>{durumlar(p, locale).join(" · ")}</small></div>
              <div>
                <p>{ek.veri[locale]}</p>
                <p><strong>{en ? "Services used:" : "Kullanılan servisler:"}</strong> {ek.ucuncuTaraf[locale]}</p>
                <p className="guven-baglar">
                  <a href={ek.gizlilik[locale]} aria-label={`${p.name}: ${en ? "privacy policy" : "gizlilik politikası"}`}>{en ? "Privacy policy" : "Gizlilik politikası"} <ArrowUpRight size={14} /></a>
                  <a href={ek.destek} aria-label={`${p.name}: ${en ? "support" : "destek"}`}>{en ? "Support" : "Destek"} <ArrowUpRight size={14} /></a>
                </p>
              </div>
            </article>
          );
        })}
      </section>

      <section className="service-process">
        <div><p className="eyebrow">{en ? "OUR APPROACH" : "YAKLAŞIMIMIZ"}</p><h2>{en ? <>Four rules<br /><em>we keep.</em></> : <>Uyduğumuz<br /><em>dört kural.</em></>}</h2></div>
        <div className="service-steps">{ILKELER[locale].map(([ad, metin], i) => <article key={ad}><span>0{i + 1}</span><h3>{ad}</h3><p>{metin}</p></article>)}</div>
      </section>

      <section className="guven-liste">
        <article>
          <div><h2>{en ? "This website" : "Bu web sitesi"}</h2></div>
          <div>
            <p>{en ? "Contact form messages are stored on Cloudflare and delivered to our mailbox through Resend, so that we can reply. The chat bubble (Tawk.to) loads only after you interact with the page; what you write there is kept by Tawk.to. Google AdSense may load on blog article pages." : "İletişim formu mesajları, yanıt verebilmemiz için Cloudflare'da saklanır ve Resend ile e-posta kutumuza iletilir. Sohbet balonu (Tawk.to) siz sayfayla etkileşime geçince yüklenir; orada yazdıklarınız Tawk.to tarafından saklanır. Blog yazısı sayfalarında Google AdSense yüklenebilir."}</p>
            <p>{en ? "The chat has no fixed hours; if nobody is online, leave a message or use the form. Please do not send health data, case files, ID numbers or passwords through the form or chat." : "Sohbetin sabit saati yoktur; çevrimiçi kimse yoksa mesaj bırakın veya formu kullanın. Formdan ve sohbetten sağlık verisi, dava dosyası, kimlik numarası veya şifre göndermeyin."}</p>
          </div>
        </article>
        <article>
          <div><h2>{en ? "Legal documents" : "Yasal belgeler"}</h2></div>
          <div><p className="guven-baglar">{YASAL.map(([yol, tr, eng]) => <Link key={yol} href={yol}>{en ? eng : tr} <ArrowUpRight size={14} /></Link>)}</p></div>
        </article>
      </section>
    </PageFrame>
  );
}

export default function Guven() { return <GuvenMerkezi locale="tr" />; }
export function EnglishTrust() { return <GuvenMerkezi locale="en" />; }
