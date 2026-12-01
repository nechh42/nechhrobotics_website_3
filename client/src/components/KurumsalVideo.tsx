/** Marka videosu: ekrana gelince sessiz başlar, çıkınca durur; hareket azaltma açıksa kendiliğinden oynamaz. */
import { useEffect, useRef } from "react";
import { kurumsalVideo } from "@/lib/site";

export default function KurumsalVideo({ locale }: { locale: "tr" | "en" }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const gozlemci = new IntersectionObserver(([giris]) => {
      if (giris.isIntersecting) el.play().catch(() => {});
      else el.pause();
    }, { threshold: 0.35 });
    gozlemci.observe(el);
    return () => gozlemci.disconnect();
  }, []);

  return (
    <figure className="video-cerceve">
      <video ref={ref} controls muted playsInline preload="none" poster={kurumsalVideo.kapak} aria-label={locale === "en" ? "Nechh Robotics brand film: from space to the Nechh Robotics logo" : "Nechh Robotics marka filmi: uzaydan Nechh Robotics logosuna"}>
        <source src={kurumsalVideo.dosya} type="video/mp4" />
      </video>
      <figcaption className="video-ses-notu">{locale === "en" ? "Starts muted; use the speaker button for sound." : "Ses kapalı başlar; açmak için oynatıcıdaki hoparlöre dokunun."}</figcaption>
    </figure>
  );
}
