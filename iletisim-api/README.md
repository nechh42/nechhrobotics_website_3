# iletisim-api — YAYINDA (1 Ara 2026)

nechhrobotics.com iletişim formunun sunucusu (Cloudflare Worker + D1, hhbayrak1). Adres: `https://iletisim-api.nechhrobotics.com/mesaj`.

- Mesaj önce D1'e yazılır (kaybolmaz), sonra Resend ile nechhlab.global@gmail.com'a iletilir.
- Koruma: kişi başı saatte 5, günde 200 kayıt, günde en çok 20 e-posta (Resend kotası LaPaglia giriş kodlarıyla ortak), bal küpü alan, yalnız kendi sitemizden istek.
- Gizli değerler: `RESEND_API_KEY` (LaPaglia ile aynı, yalnız gönderim yetkili; Hasan onayı 1 Ara), `OZET_TUZU`.
- Test: `node test.mjs` · Yayın: `npx wrangler deploy` (bu klasörde).
- Mesajlar: `npx wrangler d1 execute iletisim-api --remote --command "SELECT * FROM mesaj ORDER BY id DESC LIMIT 20"`
- Hız ölçümü (`/hiz`, kimliksiz, 90 gün): `npx wrangler d1 execute iletisim-api --remote --command "SELECT yol, mobil, count(*) n, avg(lcp) lcp, avg(inp) inp, avg(cls) cls FROM hiz GROUP BY yol, mobil ORDER BY n DESC"`
