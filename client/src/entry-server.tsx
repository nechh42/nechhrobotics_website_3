/** Prerender girişi: her rota için gerçek HTML üretir. */
import { prerenderToNodeStream } from "react-dom/static";
import { Router } from "wouter";
import App from "./App";
import { bosMeta, ssrMeta } from "./lib/ssrMeta";

/** renderToString lazy sayfaları beklemez; prerender bekler. Sayfalar SIRAYLA üretilmeli (ssrMeta ortaktır). */
export async function render(yol: string) {
  ssrMeta.current = bosMeta();
  const { prelude } = await prerenderToNodeStream(
    <Router ssrPath={yol}>
      <App />
    </Router>,
    { progressiveChunkSize: Infinity, onError: (hata) => { throw hata; } },
  );
  let html = "";
  for await (const parca of prelude) html += parca;
  // React 19 <img> için otomatik preload ekler; gövde içine girmesin.
  html = html.replace(/<link rel="preload"[^>]*>/g, "");
  return { html, ...ssrMeta.current };
}

// seo-kontrol.mjs derlenmiş bu dosyadan okur (Cloudflare'in Node sürümü .ts dosyasını doğrudan açamayabilir).
export { ALANLAR, oner } from "./lib/urunBul";
