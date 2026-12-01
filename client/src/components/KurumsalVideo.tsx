/** Tanıtım videosu: yalnız oynat denince iner (1 Ara 2026: 25,8 MB → 2,8 MB, telefonda 2,1 MB). */
import { kurumsalVideo } from "@/lib/site";

export default function KurumsalVideo() {
  return (
    <figure className="video-cerceve">
      <video controls playsInline preload="none" poster={kurumsalVideo.kapak} aria-label="Nechh Robotics tanıtım videosu">
        <source src={kurumsalVideo.mobil} type="video/mp4" media="(max-width: 700px)" />
        <source src={kurumsalVideo.dosya} type="video/mp4" />
        Tarayıcınız video oynatmayı desteklemiyor.
      </video>
      <details className="video-metin">
        <summary>Videodaki yazıların metni</summary>
        <p>Regülasyona tabi sektörlerde işin yükünü hafifleten dikey yapay zekâ. Sorun: uyum maliyeti ezici, hassas veri bağlam ister, koordinasyon iz bırakmıyor. Genel amaçlı araçlar regüle sektörlerde yetersiz kalıyor. Yaklaşım: sektöre özel, veri kontrolü tasarımın parçası, açık sınırlar. Ürünler: HeliaLoop (hekimler arası hasta yönlendirme), JuriLoop (avukatlar arası dava yönlendirme), Eco-Report (AB ihracatçıları için CBAM hazırlığı) ve TONSORA (salon randevu yönetimi). Kimler için: sağlık profesyonelleri, avukatlar, AB'ye ihracat yapan firmalar ve salon işletmecileri.</p>
      </details>
    </figure>
  );
}
