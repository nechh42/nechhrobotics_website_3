/** Gerçek kullanıcı hızı (LCP, INP, CLS): çerezsiz, kimliksiz; sayfa kapanırken bir kez iletisim-api'ye gider. */
export function hizOlc() {
  if (!/(^|\.)nechhrobotics\.com$/.test(location.hostname) || typeof PerformanceObserver === "undefined") return;
  const yol = location.pathname;
  let lcp = 0;
  let inp = 0;
  let cls = 0;
  // shortcut: CLS toplamı ve en uzun etkileşim; resmî oturum penceresi/p98 hesabı gerekirse web-vitals paketi.
  const izle = (tur: string, al: (e: any) => void, ek = {}) => {
    try {
      new PerformanceObserver((l) => l.getEntries().forEach(al)).observe({ type: tur, buffered: true, ...ek });
    } catch { /* tarayıcı bu ölçümü desteklemiyor */ }
  };
  izle("largest-contentful-paint", (e) => { lcp = e.startTime; });
  izle("layout-shift", (e) => { if (!e.hadRecentInput) cls += e.value; });
  izle("event", (e) => { if (e.interactionId) inp = Math.max(inp, e.duration); }, { durationThreshold: 40 });
  let gitti = false;
  document.addEventListener("visibilitychange", () => {
    if (gitti || document.visibilityState !== "hidden" || !lcp) return;
    gitti = true;
    navigator.sendBeacon("https://iletisim-api.nechhrobotics.com/hiz", JSON.stringify({ yol, lcp: Math.round(lcp), inp: Math.round(inp), cls: Math.round(cls * 1000) / 1000, mobil: innerWidth < 700 }));
  });
}
