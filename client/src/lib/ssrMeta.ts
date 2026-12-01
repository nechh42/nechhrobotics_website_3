/** Sunucu tarafı render sırasında sayfanın <head> bilgisini toplar.
 *  Tarayıcıda kullanılmaz; PageFrame yalnızca window yokken buraya yazar. */
export type SsrMeta = {
  title: string;
  description: string;
  locale: "tr" | "en";
  ogImage?: string;
  ogType: "website" | "article";
  jsonLd: object[];
  alternates?: { tr: string; en: string };
};

export const bosMeta = (): SsrMeta => ({ title: "", description: "", locale: "tr", ogType: "website", jsonLd: [] });

export const ssrMeta: { current: SsrMeta } = { current: bosMeta() };
