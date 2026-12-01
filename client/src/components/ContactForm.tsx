/** İletişim formu: iletisim-api Worker'ına gönderir; e-posta uygulaması yalnız yedek yoldur. */
import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { buildContactMailto } from "@/lib/contactMailto";

type Locale = "tr" | "en";
/** 1 Ara 2026: sunucu hazır ama AÇILMADI (Resend anahtarı onayı bekliyor; bkz. iletisim-api/README.md).
 *  false iken form e-posta uygulamasını açar; true olunca doğrudan teslim eder. */
const SUNUCU_ACIK = false;
const ADRES = "https://iletisim-api.nechhrobotics.com/mesaj";
const BOS = { name: "", email: "", company: "", subject: "", message: "" };

const METIN = {
  tr: {
    eyebrow: "MESAJINIZ", title: <>Yazın,<br />doğru kişiye ulaşsın.</>, yanit: "Mesajlar genellikle 2 iş günü içinde yanıtlanır.", hassas: "Sağlık verisi, dava dosyası, kimlik numarası, kart bilgisi veya şifre göndermeyin.",
    name: "Ad soyad", email: "E-posta", company: "Kurum (isteğe bağlı)", subject: "Konu", message: "Mesajınız", submit: "Mesajı gönder", gidiyor: "Gönderiliyor…", mail: "E-posta uygulamamda aç",
    kvkk: "Gizlilik Politikası'nı (madde 4.a) okudum; mesajımın yanıtlanması için yurt dışındaki sunucularda işleneceğini biliyorum.",
    ok: "Mesajınız bize ulaştı. Genellikle 2 iş günü içinde yazdığınız e-posta adresine yanıt veririz.",
    sinir: "Kısa sürede çok sayıda mesaj gönderildi. Biraz sonra tekrar deneyin ya da e-posta ile yazın.",
    posta: "E-posta uygulamanız mesaj hazırlanmış hâlde açılır; oradan Gönder deyin. Açılmazsa nechhlab.global@gmail.com adresine yazın.",
    not: "Düğme, mesajı e-posta uygulamanızda hazır açar.",
    hata: "Mesaj gönderilemedi; yazdıklarınız duruyor. Tekrar deneyin ya da “E-posta uygulamamda aç” ile gönderin.",
  },
  en: {
    eyebrow: "SEND A NOTE", title: <>Write to us,<br />we will pick it up.</>, yanit: "We usually reply within 2 business days.", hassas: "Please do not send health data, case files, ID numbers, card details or passwords.",
    name: "Name", email: "Email", company: "Organisation (optional)", subject: "Topic", message: "Your message", submit: "Send message", gidiyor: "Sending…", mail: "Open in my email app",
    kvkk: "I have read the Privacy Policy (section 4.a) and know my message is processed on servers abroad so that it can be answered.",
    ok: "Your message has reached us. We usually reply within 2 business days to the email address you gave.",
    sinir: "Too many messages in a short time. Please try again later or write by email.",
    posta: "Your email app opens with the message ready; press Send there. If it does not open, write to nechhlab.global@gmail.com.",
    not: "The button opens your email app with the message ready.",
    hata: "The message could not be sent; your text is still here. Try again or use “Open in my email app”.",
  },
};

export function ContactForm({ locale = "tr" }: { locale?: Locale }) {
  const t = METIN[locale];
  const [values, setValues] = useState(BOS);
  const [kvkk, setKvkk] = useState(false);
  const [website, setWebsite] = useState("");
  const [durum, setDurum] = useState<"bos" | "gidiyor" | "ok" | "sinir" | "hata" | "posta">("bos");

  const alan = (ad: keyof typeof BOS) => ({
    name: ad,
    value: values[ad],
    onChange: (e: { target: { value: string } }) => setValues((v) => ({ ...v, [ad]: e.target.value })),
  });

  async function gonder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!SUNUCU_ACIK) {
      window.location.href = buildContactMailto(values, locale);
      setDurum("posta");
      return;
    }
    setDurum("gidiyor");
    try {
      const r = await fetch(ADRES, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...values, kvkk, website, locale }),
        signal: AbortSignal.timeout(20000),
      });
      setDurum(r.ok ? "ok" : r.status === 429 ? "sinir" : "hata");
      if (r.ok) {
        setValues(BOS);
        setKvkk(false);
      }
    } catch {
      setDurum("hata");
    }
  }

  return (
    <section className="contact-form-section">
      <div className="form-rail"><span>FORM / 01</span><i /></div>
      <div className="form-intro"><p className="eyebrow">{t.eyebrow}</p><h2>{t.title}</h2><p>{t.yanit}{SUNUCU_ACIK ? null : ` ${t.not}`}</p><p className="form-uyari">{t.hassas}</p></div>
      <form className="contact-form" onSubmit={gonder}>
        <label><span>{t.name}</span><input required maxLength={120} autoComplete="name" {...alan("name")} /></label>
        <label><span>{t.email}</span><input type="email" required maxLength={200} autoComplete="email" {...alan("email")} /></label>
        <label><span>{t.company}</span><input maxLength={160} autoComplete="organization" {...alan("company")} /></label>
        <label><span>{t.subject}</span><input required maxLength={200} {...alan("subject")} /></label>
        <label className="form-message"><span>{t.message}</span><textarea required minLength={5} maxLength={5000} rows={5} {...alan("message")} /></label>
        <label className="sr-only" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} /></label>
        {SUNUCU_ACIK ? (
          <label className="form-onay"><input type="checkbox" required checked={kvkk} onChange={(e) => setKvkk(e.target.checked)} /><span>{t.kvkk} <Link href="/gizlilik" target="_blank">{locale === "en" ? "Read" : "Oku"}</Link></span></label>
        ) : null}
        <div className="form-actions">
          <button type="submit" className="button button-primary" disabled={durum === "gidiyor"}>{durum === "gidiyor" ? t.gidiyor : SUNUCU_ACIK ? t.submit : t.mail} <ArrowUpRight size={17} /></button>
          {SUNUCU_ACIK ? <a className="form-copy-button" href={buildContactMailto(values, locale)}>{t.mail}</a> : null}
        </div>
        <p className={`form-notice form-${durum}`} role="status">{durum === "bos" || durum === "gidiyor" ? null : t[durum]}</p>
      </form>
    </section>
  );
}
