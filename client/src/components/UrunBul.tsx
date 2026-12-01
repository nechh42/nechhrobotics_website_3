/** "Hangi ürün size uygun?" yönlendirme alanı. */
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { ALANLAR, oner, type Ihtiyac } from "@/lib/urunBul";

const EN_ADLAR: Record<string, string> = { "Profesyonel Hizmetler": "Professional Services", "İletişim": "Contact" };

export function UrunBul({ locale }: { locale: "tr" | "en" }) {
  const en = locale === "en";
  const [ihtiyac, setIhtiyac] = useState<Ihtiyac>();
  const [alan, setAlan] = useState<string>();
  const [konus, setKonus] = useState<boolean>();
  const sonuc = ihtiyac && alan && konus !== undefined ? oner(ihtiyac, alan, konus) : [];

  const secenek = (ad: string, secili: boolean, sec: () => void) => (
    <button key={ad} type="button" className={secili ? "bul-secenek is-active" : "bul-secenek"} aria-pressed={secili} onClick={sec}>{ad}</button>
  );

  return (
    <section className="urun-bul" id="bul">
      <div>
        <p className="eyebrow">{en ? "WHICH PRODUCT SUITS YOU?" : "HANGİ ÜRÜN SİZE UYGUN?"}</p>
        <h2>{en ? <>Three questions,<br /><em>one clear next step.</em></> : <>Üç soru,<br /><em>tek net sonraki adım.</em></>}</h2>
      </div>
      <div className="bul-sorular">
        <fieldset>
          <legend>{en ? "1. What are you looking for?" : "1. Ne arıyorsunuz?"}</legend>
          {([["uygulama", en ? "An app" : "Uygulama"], ["uyum", en ? "Compliance preparation" : "Uyum hazırlığı"], ["hizmet", en ? "A service" : "Hizmet / danışmanlık"]] as [Ihtiyac, string][]).map(([id, ad]) =>
            secenek(ad, ihtiyac === id, () => { setIhtiyac(id); setAlan(undefined); setKonus(undefined); }))}
        </fieldset>
        {ihtiyac && (
          <fieldset>
            <legend>{en ? "2. In which area?" : "2. Hangi alanda?"}</legend>
            {ALANLAR[ihtiyac].map((a) => secenek(a[locale], alan === a.id, () => setAlan(a.id)))}
          </fieldset>
        )}
        {alan && (
          <fieldset>
            <legend>{en ? "3. How would you like to start?" : "3. Nasıl başlamak istersiniz?"}</legend>
            {secenek(en ? "Use it right away" : "Hemen kullanmak", konus === false, () => setKonus(false))}
            {secenek(en ? "Talk first" : "Önce görüşmek", konus === true, () => setKonus(true))}
          </fieldset>
        )}
        <div className="bul-sonuc" role="status">
          {sonuc.map((s) => (
            <Link key={s.yol} href={en ? s.enYol : s.yol} className="button button-primary">{(en && EN_ADLAR[s.ad]) || s.ad} <ArrowUpRight size={17} /></Link>
          ))}
        </div>
      </div>
    </section>
  );
}
