# iletisim-api — HAZIR, HENÜZ YAYINDA DEĞİL

nechhrobotics.com iletişim formunun sunucusu (Cloudflare Worker + D1, hhbayrak1). Planlanan adres: `https://iletisim-api.nechhrobotics.com/mesaj`.

- Mesaj önce D1'e yazılır (kaybolmaz), sonra Resend ile nechhlab.global@gmail.com'a iletilir.
- Koruma: kişi başı saatte 5, günde 200 kayıt, günde en çok 20 e-posta (Resend kotası LaPaglia giriş kodlarıyla ortak), bal küpü alan, yalnız kendi sitemizden istek.
- Test: `node test.mjs`.

## Açma adımları (Hasan onayından sonra)
1. `npx wrangler d1 execute iletisim-api --remote --file schema.sql`
2. `npx wrangler deploy`
3. `npx wrangler secret put RESEND_API_KEY` ve `npx wrangler secret put OZET_TUZU` (rastgele)
4. Gizlilik metnine (`client/src/lib/hukukiMetinler.json`, "5. Haklarınız"dan önce) aşağıdaki 4.a eklenir; `client/src/pages/Guven.tsx` "Bu web sitesi" cümlesi buna göre değişir.
5. `client/src/components/ContactForm.tsx` → `SUNUCU_ACIK = true`, site yayınlanır, gerçek mesajla denenir.

## Gizlilik metni 4.a
- 4.a Web sitesi iletişim formu
- Veri sorumlusu: Nechh Robotics (bireysel geliştirici), nechhlab.global@gmail.com.
- İşlenen veriler: ad soyad, e-posta, varsa kurum, konu ve mesaj metni. Kötüye kullanımı önlemek için IP adresinizin geri döndürülemez özeti.
- Amaç ve hukuki sebep: talebinize yanıt vermek (6698 sayılı Kanun md. 5/2-c ve 5/2-f). Pazarlama için kullanılmaz.
- Aktarım: mesaj Cloudflare üzerinde saklanır, Resend aracılığıyla Gmail kutumuza iletilir; bu servislerin sunucuları yurt dışındadır. Bunu istemezseniz formu kullanmayın.
- Saklama: en fazla 2 yıl; isterseniz daha önce silinir. Sağlık verisi, dava dosyası, kimlik numarası veya şifre göndermeyin.
