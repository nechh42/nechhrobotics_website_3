# 🌐 NECHHROBOTICS.COM — YENİ SİTE · İLERLEME GÜNLÜĞÜ

> **22 Ağustos 2026'da açıldı.** Bu defter **sadece yeni siteye** aittir.
> Eski canlı site → `Nechh_Robotics_Website/ILERLEME-GUNLUGU.md`
> Defter tablosu → `KONULAR/GUNLUK-DUZENI.md`

---

## 7 Eki 2026 — AYLORA siteye eklendi (06. ürün + Galeri videosu)
- Hasan kararı (ekran görüntüsüyle onayladı): AYLORA **anasayfa ürün ızgarasında 06** olarak görünsün, **tanıtım videosu Galeri'de**.
- `site.ts`: `products` + `englishProducts` → AYLORA kaydı (slug "aylora", eyebrow "06 / Astroloji", tone **"cosmic"**). Tüketici ürünü; metin ölçülü/dürüst (eğlence amaçlı, profesyonel danışmanlık değil). Play linki CANLI (com.nechhrobotics.aylora); App Store incelemede → `appStore` BOŞ (helialoop dersi: "yakında" yazılmaz).
- `slug` + `tone` union'larına "aylora"/"cosmic" eklendi; `getProduct`/`getEnglishProduct` alias'ları güncellendi.
- `ProductCard.tsx`: AYLORA için **Sparkles** ikonu.
- `galeriVideolar`: AYLORA tanıtım videosu (`/medya/video/aylora-tanitim.mp4`) + kapak (`aylora-tanitim-kapak.jpg`, pMGNy.jpg'den). Video 2.9MB.
- Ürün sayacı `05 → 06` (Çözümler TR + EN). "01—05" ve "SYSTEMS / 05" görsel referansları korundu.
- tsc 0 · `npm run build` → 129 sayfa, 0 hata (AYLORA detay TR+EN prerender edildi). Push: 8bf5f41. Vercel dağıtımı başladı; canlı ölçümü yapılacak.

## 🔗 GITHUB REPOSU (Hasan açtı, 22 Ağu)

```
https://github.com/nechh42/Nechh_Robotics_Website-YEN-LENM-.git
```

**İlk kurulum komutları (Hasan'ın verdiği):**
```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/nechh42/Nechh_Robotics_Website-YEN-LENM-.git
git push -u origin main
```

⚠️ **Not:** repo adındaki `YEN-LENM-`, GitHub'ın Türkçe karakterleri
(`YENİLENMİŞ`) bozmasından geliyor. Sorun değil, ama yerel klasör adı
bilerek **ASCII** seçildi: `Nechh_Robotics_Website-YENI`.
*(Türkçe karakterli klasör adı bugün bir kez taşıma hatası verdi.)*

⚠️ **Push edilmeden önce:** `git status` ile `node_modules` ve `dist`in
listede olmadığı doğrulanacak. `.gitignore` ikisini de kapsıyor.

---

## 📍 KARAR — NEDEN YENİ SİTE

Eski site 120 düz HTML dosyası. *"Statik olması iyi değil, ileride
değiştirelim"* kararı daha önce alınmıştı (Hasan, 22 Ağu'da hatırlattı).
Manus ile 3 tasarım sürümü üretildi.

**Temel sürüm seçildi: `nechhrobotics-redesign-3`**
Gerekçe: `redesign2` ile arasında sadece 5 dosya fark var (blog arama +
kategori filtresi eklenmiş). İlk `redesign` ise 8 sayfalık eski deneme,
blog arşivi yok. Yani 3 = 2 + ekstra, kayıp yok.

---

## ✅ A ADIMI — TEMİZ KOPYA + SUNUCU SÖKÜMÜ (22 Ağu, BİTTİ)

### 🟢 Sökümden önceki bulgu — korkulan sorun yokmuş
Manus çıktısında Express + tRPC + MySQL(drizzle) + AWS S3 + OAuth + LLM
yığını vardı. Açıldı: **hiçbiri kullanılmıyordu.** `server/routers.ts`
içinde sadece `// TODO: add feature routers here` yazıyordu, tek bir sayfa
bile sunucudan veri çekmiyordu. İletişim formu da e-posta göndermiyor,
kullanıcının kendi posta uygulamasını açıyor.

→ Site **tamamen ön yüz.** Veritabanı yok, sunucu yok, aylık maliyet yok.

### Silinenler (hiçbiri kullanılmıyordu)
`server/` · `drizzle/` + `drizzle.config.ts` · `dist/` · `vitest.config.ts`
· `shared/` · `client/public/__manus__/` · `client/src/lib/trpc.ts` ·
`client/src/const.ts` (Manus OAuth) · `AIChatBox.tsx` · `Map.tsx` ·
`DashboardLayout.tsx` · `ComponentShowcase.tsx` · `template.json` ·
`patches/wouter@3.7.1.patch` (Manus önizleme aracı) · `pnpm-lock.yaml`

### Sadeleştirilenler
| Dosya | Ne yapıldı |
|---|---|
| `main.tsx` | 80 satır tRPC/OAuth sarmalayıcı → **5 satır** |
| `vite.config.ts` | 170 satır Manus log toplayıcı → **25 satır** |
| `package.json` | **28 paket silindi** · pnpm yaması kaldırıldı → düz `npm` |
| `tsconfig.json` | `server`/`shared` yolları temizlendi |
| `client/index.html` | Bozuk umami analytics satırı silindi |

### 🔬 ÖLÇÜM (varsayım değil, çalıştırıldı)
```
npm install    → 228 paket, hata yok
npx tsc --noEmit → çıkış kodu 0, tip hatası yok
npm run build  → ✓ built in 4.80s
                 dist/index.html   1.02 kB
                 dist/assets/*.css  138.74 kB (gzip 23.65 kB)
                 dist/assets/*.js   482.22 kB (gzip 147.63 kB)
```

---

## 🔴 AÇIK RİSK — SEO (yayına almadan ÖNCE çözülecek)

Eski site 120 gerçek HTML dosyası, Google hepsini okuyabiliyor.
Yeni site **React SPA** — sunucu boş HTML gönderiyor, içeriği tarayıcı
çiziyor. Bu haliyle yayına alınırsa **38 TR + 12 EN blog yazısı dizinden
düşebilir.**

**Çözüm (C adımı):** derleme sırasında her rota için gerçek HTML üretmek
(prerender) + eski adresleri yeni adreslere yönlendirmek
(`/blog/xxx.html` → `/kaynaklar/xxx`).

⚠️ Bu tuzağa daha önce bir kez düşüldü (canonical olayı).
🔗 `KONULAR/SEO-VE-INDEKSLEME.md`

---

## 📋 EKSİK İÇERİKLER (B adımı — eski siteden taşınacak)

| Ne | Eski sitedeki yeri |
|---|---|
| 3 tanıtım videosu (TONSORA, HeliaLoop ×2) | `assets/gallery/video/` |
| 11 ürün görseli + galeri | `assets/gallery/`, `assets/slides/` |
| Fiyatlandırma | `products/fiyatlandirma.html` · `pricing.html` |
| Mağaza | `products/magaza.html` |
| SSS | `faq.html` |
| 🔴 KVKK / gizlilik / iade / risk metinleri | `legal/` — satış için zorunlu |
| 2 basın bülteni | `press/` |

⚠️ **Ek bulgu:** `client/index.html` içindeki favicon
`/manus-storage/nechh-mark-symbol_b5045379.png` adresini gösteriyor —
**Manus'un sunucusu, bizde kırık gelecek.** B adımında gerçek logoyla
değiştirilecek (`Nechh_Robotics_Website/assets/ANA LOGO.png`).

---

## 🧭 SIRA

```
A. Temiz kopya + sunucu sökümü          ✅ BİTTİ (22 Ağu, ölçüldü)
B. Eksik içerikleri taşı                 ⏭️ SIRADAKİ
C. Prerender + eski adres yönlendirmesi  ⏸️
D. GitHub'a ilk push + Vercel'e bağla    ⏸️
E. Yayına al (DNS)                       ⏸️
```

⚠️ **Eski site canlıda ve dokunulmadı.** Yeni site yayına alınana kadar
öyle kalacak.

---

## 📝 DÜŞEN İŞ
- ~~Eski sitedeki iyzico metinlerini temizle~~ → **iptal.** Hasan (22 Ağu):
  *"Yeni siteye geçeceksen iyzico zaten olmayacak, 2 kere çalışmak
  mantıksız."* Doğru — o sayfalar geçişle birlikte ölecek.


---

## 🔄 B ADIMI — İÇERİK TAŞIMA (22 Ağu, kısmen bitti)

### ✅ Taşınanlar — 33,2 MB, `client/public/` altına
| Klasör | İçerik |
|---|---|
| `medya/` | 13 görsel + logolar + og-image |
| `medya/video/` | 3 tanıtım videosu (TONSORA 18 MB, HeliaLoop ×2) |
| `medya/tonsora/` | 🟢 **5 gerçek App Store ekran görüntüsü** + TONSORA logosu |
| `urunler/` | 6 satılabilir ürün paketi (.zip) |
| `basin/` | 4 basın bülteni PDF'i |

🔴 **Yeni bulgu — listeye sonradan eklendi:** `assets/urunler/` altında **6 satılabilir
ürün paketi** varmış (CBAM girişimci kiti, KVKK/İSG/GDPR şablonları, e-fatura
paketi, YZ iş promptu). Bunlar **gelir kalemi** — ilk envanterde gözden kaçmıştı.

### ✅ LOGO KARARI (Hasan, 22 Ağu) — *"logo koyu dediler"*
Eski sitede **üç ayrı logo kimliği** bulundu:
1. `logo_mark.png` — siyah zeminli NR (şikâyet edilen "koyu" logo)
2. **Brand kit** — beyaz zeminli NECHH ROBOTICS + *Intelligence in Motion*
3. `logo_modern.png` — lacivert NR (tamamen farklı renk dünyası)

**✅ Seçilen: brand kit (açık zeminli).** Resmî palet tanımlı:
`#111111` · `#E60012` · `#FFFFFF` · **Montserrat**.
Kartvizit/antetli kâğıt uygulamaları da hazır → `LOGO ÇALIŞMLARI/`

**Uygulandı:**
- `client/public/medya/nechh-logo.png` — tam kilit (lockup)
- `client/public/medya/nechh-amblem.png` — 512×512 kare amblem
  *(brand kit'ten otomatik sınır bulma ile kırpıldı, elle göz kararı değil)*
- `site.ts` → `mark` ve `index.html` → favicon bu amblemi gösteriyor
- ✅ `npm run build` yeniden çalıştırıldı, hata yok

### 🔴 AÇIK — 3 BÜYÜK GÖRSEL HÂLÂ KIRIK
`hero` · `systems` · `aiFabric` — üçü de Manus sunucusunda, bizde yok.

**Hasan "gerçek ürün ekranları kullanılsın" dedi. Envanter çıkarıldı ve
gerçek şu:**

| Elimizdeki | Değerlendirme |
|---|---|
| TONSORA App Store ekranları (5 adet) | 🟢 **Gerçek ürün ekranı.** Taşındı, ürün sayfasında kullanılabilir |
| `helialoop-hekimler.png`, `juriloop-*.png` | ❌ **Ekran görüntüsü değil, tanıtım afişi** — kendi başlığı, footer'ı, "www.helialoop.com" düğmesi var. Sayfa içine afiş konmaz |
| `juriloop-hukuk-agi.png` | ❌ Ayrıca **yazıları bozuk** ("E-Discovent", "Riak Assessment") |
| `Ekran Görüntüsü (750/751/803).png` | ❌ Sosyal medya kartı (kare, yeşil) — marka rengiyle de uyumsuz |
| `promos/img/software_showcase.png` | ❌ **Bizim ürünümüz değil** — "MediCare" adlı uydurma bir panel. Kurumsal siteye konulamaz |
| Eco-Report / SEHNA | Hiç görsel yok |

**Sonuç:** bu üç yuva **soyut kurumsal görsel** istiyor (kod içindeki alt
metinler de öyle diyor: *"soyut denetim ağı"*, *"soyut modüler üretim
hattı"*). Elimizde bu tarife uyan gerçek ürün ekranı **yok**.

**Öneri:** bu üç yuva için fotoğraf yerine **tipografik/geometrik tasarım**
(marka renkleriyle CSS ile çizilir) → kırık görsel riski sıfır, sayfa hızlı,
marka bütünlüğü korunur. Gerçek ekran görüntüleri **ürün sayfalarında**
kullanılır (TONSORA'nınki hazır).

⏸️ **Hasan'ın onayı bekleniyor.**

---

## ✅ MAĞAZA SAYFASI YAZILDI (22 Ağu)

> Gerekçe (Hasan): *"Boş bir site kimsenin ilgisini çekmez."* Vitrin eski
> sitedeki gibi olacak — yeni ürün eklenmiyor, var olan görünür kılınıyor.

### Eski siteden birebir taşınan katalog — 6 paket + 2 hizmet
| Paket | Fiyat |
|---|---|
| CBAM Girişimci Kiti | ₺5.000 *(tek seferlik · $130 · +KDV)* |
| KVKK Şablon Paketi | ₺2.490 *($69)* |
| İSG Şablon Paketi | ₺2.490 *($69)* |
| GDPR Başlangıç Paketi | ₺2.990 *($79)* |
| E-Fatura Geçiş Paketi | ₺1.490 *($39)* |
| YZ İş Promptu Paketi | ₺1.990 *($49)* |
| **CBAM Başvuru Danışmanlığı** | **€2.500** *(sabit fiyat)* |
| **CBAM Profesyonel Paketi** | **₺7.900** *(kit + 1 saat danışmanlık)* |

🔴 **Fiyatların tek kaynağı artık `client/src/lib/site.ts` → `paketler`.**
Fiyat değişirse yalnızca orası düzenlenir.

### 🔴 ESKİ SİTEDE BULUNAN TUTARSIZLIK — DÜZELTİLDİ
Eski `magaza.html`'de düğmeler **"Kartla Satın Al"** diyordu, ama aynı
sayfanın altında **"Kredi kartı ile online ödeme alınmamaktadır"** yazıyordu.
Müşteriye iki farklı şey söyleyen bir sayfa.

**Yeni sayfada tek bir şey söyleniyor: banka havalesi / EFT.**
18 Ağu ödeme kararıyla da uyumlu *(iyzico/kart tamamen silinmişti)*.

### Yazılanlar
| Dosya | Ne |
|---|---|
| `client/src/lib/site.ts` | `paketler`, `ucretliHizmetler`, `odeme` veri kaynağı + menüye "Mağaza" |
| `client/src/pages/Store.tsx` | TR mağaza + EN `EnglishStore` |
| `client/src/App.tsx` | `/magaza`, `/products/magaza` *(eski adres)*, `/en/store` |
| `client/src/index.css` | paket kartı, hizmet şeridi, havale kutusu + mobil |

### 💳 IBAN — ortam değişkeninden
`VITE_IBAN_SAHIBI` ve `VITE_IBAN_NO`. **Boşken sayfa "hazırlanıyor" diyor**,
uydurma IBAN göstermiyor. *(18 Ağu kararının aynısı.)*
⚠️ Vercel'e bu iki değişken girilmeden yayına alınmamalı.

### 🔬 ÖLÇÜM
```
npx tsc --noEmit → çıkış kodu 0
npm run build    → ✓ 4.12s · CSS 142.68 kB (gzip 24.26) · JS 492.28 kB (gzip 150.43)
```
⚠️ **Tarayıcıda görsel olarak DOĞRULANMADI.** Derleniyor ≠ doğru görünüyor.
Yayına almadan önce `npm run dev` ile gözle bakılacak.

### 🎨 NOT — marka rengi çelişkisi
Brand kit paleti **kırmızı** (`#E60012`), sitenin mevcut teması **mavi**
(`#1155cc`). Logo açık zeminliye çevrildi ama tema rengi değişmedi.
Karar gerekiyor: tema kırmızıya mı çekilsin, yoksa mavi mi kalsın?
*(Şimdilik mavi bırakıldı — tek iş kuralı.)*

---

## 🔁 22 AĞU — HASAN'IN GERİ BİLDİRİMİ ÜZERİNE DÜZELTMELER

> *"Önceki sade tasarımı daha çok sevdim. Vitrinde hemen paketlerden
> bahsediliyor, fiyatlar var. Oysa merak eden ya da satın alacak olan ilgili
> yere girsin, orada baksın. Fiyatlar da incelemeye gidilen sayfada olacak."*

### ✅ 1 · Mağaza sadeleştirildi — fiyatlar vitrinden kaldırıldı
- `/magaza` artık **fiyat göstermiyor**: paket adı + kapsam özeti +
  *"İnceleyin"* bağlantısı. Arşiv kartlarıyla aynı sade dil kullanıldı.
- **Yeni sayfa:** `/magaza/:slug` → `client/src/pages/PaketDetay.tsx`
  Fiyat, paket içeriği, sınır metni ve ödeme adımları **burada**.
- 8 kalemin hepsi (6 paket + 2 hizmet) kendi detay sayfasına sahip.

### ✅ 2 · "Mail yazıyor, ne için belli değil" → düzeltildi
Eski halde e-posta adresi ortada duruyor, ne işe yaradığı yazmıyordu.
Artık **numaralı 3 adım** var: (1) havale açıklamasına paket adını yaz,
(2) dekontu şu adrese gönder — *"bu adres siparişinizi ulaştırmanız içindir,
başka bir işlem gerekmez"*, (3) paket aynı gün lisanslı olarak gelir.
E-posta bağlantısı **konu satırını otomatik dolduruyor**.

### ✅ 3 · Eski siteden unutulanlar eklendi
| Ne | Nereye |
|---|---|
| **Google AdSense** `ca-pub-7812184746705631` | `client/index.html` `<head>` |
| `ads.txt` | `client/public/ads.txt` (eski siteden birebir) |
| **Tawk.to canlı destek** (sağ alt köşe) | `client/public/canli-destek.js` + index.html |

*(Not: sağ alttaki widget yapay zekâ değil, **Tawk.to canlı destek**.
Property `68ecb86033a03a194942cfa4`, Widget `1j7eb0f2h`.)*

### 🔴 4 · "Neden görselleri kaldırdın?" — KALDIRILMADI, HİÇ GELMEDİLER
Bu bir yanlış anlaşılma değil, **gerçek bir kayıp** ve sebebi net:

- Kodda adresleri `/manus-storage/nechh-hero-...jpg` diye geçiyor.
- `server/_core/storageProxy.ts` bu dosyaları **Manus'un Forge API'sinden**
  anahtarla çekiyordu → `forgeApiUrl` + `forgeApiKey`. **O anahtar bizde yok.**
- Arandı: 3 zip'in içinde **yok**, `dist/` içinde **yok**, hiçbir klasörde yok.

👉 Hasan onları **Manus önizlemesinde** görmüştü; indirilen kodda hiç olmadılar.

**Çözüm yolu (tek yol):** Manus önizlemesi açıkken görsellere sağ tık →
"Resmi farklı kaydet". Klasör ve adlandırma talimatı hazır:
`GORSEL-BEKLEYEN/OKU-BENI.md`

### 🔬 ÖLÇÜM
```
npx tsc --noEmit → 0
npm run build    → ✓ CSS 146.56 kB · JS 493.29 kB
```
⏸️ Tarayıcıda göz kontrolü Hasan'da.

### ⏭️ SIRADAKİ
- [ ] Ana sayfaya **"yapacaklarımız"** bölümü *(Hasan: çalışan projeler güzel,
      yapılacaklar da ayrıca belirtilsin)*
- [ ] SSS, KVKK/gizlilik/iade metinleri, basın bültenleri
- [ ] 3 görsel (Hasan indirince)

### ✅ 5 · Ana sayfaya "SIRADAKİ ÇALIŞMALAR" bölümü eklendi
> Hasan: *"Burada şu an çalışan projeleri koymuşsun, bu güzel!
> Yapacaklarımızı da ayrıca belirt."*

Çalışan 4 ürünün (HeliaLoop, JuriLoop, Eco-Report, TONSORA) altına,
AI-Fabric bölümünden **önce** yerleştirildi.

**8 kalem, kaynağı `nechh_nis_rehber.md` → 15. Karar Matrisi:**
| # | Çalışma | Bölge | Faz |
|---|---|---|---|
| 01 | EUDR Uyum Asistanı | AB | Faz 1 · hazırlık |
| 02 | YMM Tasdik Raporu | TR | Faz 1 · hazırlık |
| 03 | Atık Yönetim Planı | TR | Faz 2 |
| 04 | NIS2 Uyum Takibi | AB | Faz 2 |
| 05 | DORA Uyum Takibi | AB | Faz 2 |
| 06 | EKB Dijital Platformu | TR | Faz 2 |
| 07 | TISAX Hazırlık | Global | Faz 3 |
| 08 | Dijital Ürün Pasaportu | AB | Faz 4 |

🔴 **Dürüstlük kilidi — bölümün başında kırmızı çizgili uyarı var:**
*"Aşağıdakiler yayında olan ürünler değildir. Kanuni zemini, kapsamı ve veri
ihtiyacı çıkarılmış; hazırlık ve geliştirme sırası budur. Bir tarih taahhüdü
vermiyoruz."*

Rehberin kendi kuralına uygun: *"Bakanlık entegrasyonu vaat etmeyin",
"akredite doğrulayıcıyız demeyin"*. Vitrin zenginleşiyor ama **vaat
verilmiyor** — hazırlık aşamasındakiler ayrıca işaretli.

### 🔬 ÖLÇÜM
```
npx tsc --noEmit → 0
npm run build    → ✓ 4.16s · CSS 148.32 kB · JS 495.75 kB
```

---

## ⏸️ MÜŞTERİ KAYDI (C3) — ASKIDA, TETİKLEYİCİSİ YAZILI

> Hasan (22 Ağu): *"Anlaşıldı, müşteri kaydı bekleyecek. Hatırladım —
> 2027'ye daha var ve müşteri yok diye askıya almıştık. Günlüğü yaz yine de,
> unutmayalım."*

### 📍 BUGÜNKÜ DURUM — ölçüldü, tahmin değil
| Ne | Nasıl çalışıyor | Kayıt |
|---|---|---|
| İletişim formu | `mailto:` — ziyaretçinin kendi posta uygulamasını açar | ❌ hiçbir yere yazılmıyor |
| Sipariş | Havale + dekont e-postası | ❌ yalnızca Gmail + banka ekstresi |
| Ziyaretçi/üyelik | — | ❌ veritabanı yok (sunucu söküldü) |

**Yani kim, ne zaman, hangi paketi aldı — hiçbir yerde listelenmiyor.**

### 🔴 NEDEN ER YA DA GEÇ GEREKLİ
Sıralı fatura numarası (`NCH2026000000001…`) **kalıcı kayıt** ister.
Veritabanı yokken iki eş zamanlı satış **aynı numarayı** alabilir — vergi
tarafında düzeltmesi zor bir hata. Eco-Report'taki `_efatura.js` bunu zaten
biliyor: Supabase yoksa fatura kesmeyi **reddediyor** (fail-closed).

### ✅ KARAR — ŞİMDİ YAPILMAYACAK
Bugün satış **sıfır**. Sıfır sipariş için veritabanı kurmak, henüz var
olmayan bir sorunu çözmektir. Havale + dekont ilk 5-10 müşteriye kadar elle
taşınabilir; muhasebeci zaten ekstreden görüyor.

### 🔔 TETİKLEYİCİ — bu satır silinmez
> **İLK ÖDEYEN MÜŞTERİ ÇIKTIĞI GÜN C3 KURULACAK.**
> Reklam değil, tıklama değil — **hesaba para geçtiği gün.**

**Hazır olanlar (yeniden yazılmayacak):**
- SQL: `Nechh_Robotics_Website/docs/orders-tablosu.sql`
- Eklenecek alanlar: `invoice_number`, `invoice_issued_at`, `invoice_pdf_url`
- Gereken env: `SUPABASE_URL`, `SUPABASE_SERVICE_KEY`

Tahmini süre: **~1 saat** (SQL hazır olduğu için).

---

## ✅ MENÜ DÜZENİ + GALERİ (22 Ağu)

### 1 · Menü Hasan'ın istediği sıraya getirildi
**Yeni sıra:** Çözümler · Hizmetler · Mağaza · AI-Fabric · **Blog Yazıları** ·
**Galeri** · **Hakkımızda** · **İletişim**

- `Kaynaklar` → **`Blog Yazıları`** olarak yeniden adlandırıldı, `/blog`'a bağlandı
  *(eski `/kaynaklar` adresi rota olarak duruyor — gelen bağlantılar kırılmasın)*
- **Hakkımızda ve İletişim en sona** alındı
- **Galeri** menüye eklendi *(unutulmuştu)*

### 2 · 🔴 "Görüşme talep edin" düğmesi KALDIRILDI
> Hasan: *"Görüşme talebi falan yok. Eğer bunu açarsak fiyat kırmak için
> ararlar. Burası Türkiye, fiyatlar sabit!"*

- Üst sağdaki `contact-chip` düğmesi silindi
- Mobil menüdeki *"Bir konuşma başlatın"* bağlantısı silindi
- İletişim sayfası duruyor, ama **menüden erişilen normal bir sayfa** olarak —
  pazarlığa davet eden bir düğme değil

### 3 · Galeri sayfası yazıldı — `/galeri`
Yalnızca **gerçek malzeme**; temsilî görsel yok.

| Bölüm | İçerik |
|---|---|
| Tanıtım videoları | 3 video (TONSORA, HeliaLoop teaser, Doktorun günü) — kapak görselli, `preload="metadata"` |
| **Uygulama ekranları** | 🟢 **5 gerçek TONSORA App Store ekranı** — koyu zeminde, büyütülebilir |
| Tanıtım görselleri | 6 ürün anlatım görseli |

- Görsele tıklayınca **büyüteç** açılıyor (dışına tıkla veya × ile kapanır)
- `loading="lazy"` — 33 MB medya sayfa açılışını yavaşlatmıyor
- Ekran görüntülerinin altında not: *"App Store'a gönderilen sürümden
  alınmıştır; düzenleme yapılmamıştır."*

### 🔬 ÖLÇÜM — sadece derleme değil, sunucudan çekildi
```
npx tsc --noEmit → 0
npm run build    → ✓ 4.16s · CSS 151.26 kB · JS 499.49 kB

curl testleri (http://127.0.0.1:5174):
  /                                → 200
  /galeri                          → 200
  /magaza                          → 200
  /blog                            → 200
  /hakkimizda                      → 200
  /iletisim                        → 200
  /medya/video/tonsora-tanitim.mp4 → 200
  /medya/tonsora/1-takvim.png      → 200
```

⚠️ **Not:** dev sunucu `localhost` yerine **`127.0.0.1:5174`** üzerinden
açılıyor — vite yalnızca IPv6'ya (`[::1]`) bağlandığı için tarayıcı
"site açılmadı" veriyordu. `--host 127.0.0.1` ile çözüldü.

---

## 🎬 KURUMSAL TANITIM VİDEOSU + GALERİ DÜZELTMESİ (22 Ağu)

### ❌ Geri alınan: gerçek TONSORA ekran görüntüleri
> Hasan: *"Galeriye gerçek TONSORA görüntüleri koymuşsun, kaldır, gerek yok!"*

`client/public/medya/tonsora/` klasörü **tamamen silindi** (5 App Store ekranı).
Galeri sayfasındaki "Uygulama ekranları" bölümü de kaldırıldı.
*(Diskte ve `dist/` içinde kontrol edildi — ikisinde de yok.)*

### ✅ Ana sayfaya kurumsal video şeridi
🟢 **Kurumsal tanıtım videosu varmış:** `nechhrobotics-video.mp4` (25,9 MB).

**Nereye konuldu — web'deki standart yerleşim:**
Kurumsal/B2B sitelerde tanıtım videosu neredeyse her zaman **hero'nun hemen
altında, tam genişlikte, tıklayınca oynayan 16:9 panel** olarak durur.
Hero'nun içine gömülmez (başlığı boğar), sayfa sonuna atılmaz (kimse görmez).
Aynısı uygulandı: koyu şerit, solda kısa metin, sağda çerçeveli oynatıcı.

⚡ **`preload="none"`** — 25,9 MB dosya sayfa açılışında **indirilmiyor**,
yalnızca tıklanınca yükleniyor. Kapak görseli hemen görünüyor.

🖼️ **Kapak karesi üretildi:** `video-kapak.jpg` (1600×900) — ffmpeg olmadığı
için videodan kare çıkarılamadı; marka amblemi koyu zemine yerleştirilerek
kurumsal bir kapak üretildi.

### ✅ Galeri yenilendi — yeni kaynaklardan
Hasan'ın gösterdiği 3 klasörden alındı:
`Pictures\TANITIMLAR` · `muhasebe PROJESİ görsel çalışmalar` ·
`-x---cbam tanıtım ve reklam`

| Bölüm | İçerik |
|---|---|
| Videolar | **6 video** — Nechh kurumsal, TONSORA, HeliaLoop, JuriLoop, Doktorun günü, teaser |
| Tanıtım görselleri | **9 afiş** — HeliaLoop, JuriLoop, TONSORA, CBAM (EN), EUDR (TR+EN) |

### 🔬 ÖLÇÜM
```
npx tsc --noEmit → 0
npm run build    → ✓ 4.90s · CSS 152.22 kB · JS 499.87 kB
curl: / · /galeri · nechhrobotics-tanitim.mp4 · video-kapak.jpg
      · tanitim/helialoop-afis.png → hepsi 200
```

### ⚠️ YENİ AÇIK — medya klasörü 69 MB
`client/public/medya/` artık **69 MB** (7 video + 20 görsel).
- Vercel için sorun değil.
- **Git için düşünmek gerek:** her video sürümü depoda kalıcı yer kaplar.
  Seçenek: videoları depoya koymayıp Vercel'e ayrı yüklemek, ya da Git LFS.
- 📌 D adımında (repo açılışı) karara bağlanacak — **push etmeden önce.**

---

## 🎥 VİDEO OTOMATİK OYNATMA + 📦 GIT KARARI (22 Ağu)

### ✅ Video otomatik oynuyor ve döngüde
`client/src/components/KurumsalVideo.tsx` yazıldı.
- `autoPlay` + `loop` + `muted` + `playsInline`
- **IntersectionObserver:** video ekrana girince başlar, çıkınca durur —
  arka planda boşuna oynayıp bant genişliği ve pil harcamaz
- `prefers-reduced-motion: reduce` seçili kullanıcıda otomatik başlamaz
- Altında not: *"Ses kapalı başlar — açmak için hoparlöre dokunun."*

⚠️ **Tarayıcı kuralı:** sesli otomatik oynatma Chrome/Safari/Firefox'ta
engellidir. Sessiz başlatmak zorunlu. *(Hasan: "biliyorum, sıkıntı yok.")*

### 🔴 VİDEO İÇERİĞİ SİTEYLE UYUMSUZ — 7 HATA BULUNDU
Sunum (`Nechh_Robotics_Tanitim_v2.pptx`) okundu, siteyle karşılaştırıldı.

| # | Sorun | Durum |
|---|---|---|
| 1 | **JuriLoop "UYAP & e-Devlet uyumlu"** | 🔴 Kaynak kodda `uyap` geçen **tek dosya yok** — doğrulandı. Asılsız iddia |
| 2 | "Dört ürün canlı" | HeliaLoop incelemede, canlı değil |
| 3 | "Veri içeride kalır" koşulsuz | Yalnızca kurumsal kurulumda geçerli |
| 4 | "Türkiye · 2024" | Şahıs işletmesi Ağu 2026'da kapatıldı |
| 5 | MDR sayılıyor | Üzerinde çalışma yok → EUDR ile değişti |
| 6 | Yol haritası siteyle farklı | Site ile birebir aynı hale getirildi |
| 7 | "2030+ robotik sistemler" | 4 yıllık taahhüt gibi → çıkarıldı |

**Düzeltilmiş metin (TR + EN) hazır:**
`Nechh_Robotics_Website-YENİLENMİŞ/TANITIM-VIDEO-METNI-DUZELTILMIS.md`
Hasan yeni videoyu bu metinle çekecek.

### 📦 GIT KARARI — videolar depoda kalıyor
**Ölçüm:** 157 dosya · 69,8 MB · en büyük dosya 26 MB.
- GitHub uyarı eşiği 50 MB/dosya, blok 100 MB → **sorun yok**
- Git LFS **kullanılmayacak**: Vercel'de LFS desteği güvenilmez, ek sürtünme
- Videoları depo dışında tutmak Vercel dağıtımını bozar (Vercel git'ten yayınlar)

⚠️ **Kalıcı kural:** bir videonun **her yeni sürümü depoya tam boyutuyla
kalıcı eklenir**. Ara kesitler commit edilmez — yalnızca **son hâli**.

### ✅ İLK COMMIT ATILDI (henüz push edilmedi)
```
bef1a17  Nechh Robotics yeni site — ilk sürüm
branch: main · .git 60 MB
node_modules ve dist commit'te YOK (doğrulandı)
```

🔴 **Kurumsal video BİLEREK commit edilmedi:**
`nechhrobotics-tanitim.mp4` içinde **asılsız UYAP iddiası** var. Yanlış bilgi
içeren bir video yayınlanmaz. Yeni video çekilince aynı adla konur ve commit
edilir.

⏸️ **Push için Hasan'ın onayı bekleniyor** —
`https://github.com/nechh42/Nechh_Robotics_Website-YEN-LENM-.git`

---

## ✅ ESKİ SİTEDEN KALAN HER ŞEY TAŞINDI (22 Ağu)

> Hasan: *"Eski sitede ne varsa taşıyalım. Biz siteyi statik durumdan
> kurtarmaya çalışıyoruz, sadece bu."*
> ⚠️ Claude her adımda onay sormayı bıraktı — kapsam belli, iş yapılıyor.

### 💳 IBAN girildi
`.env` → `VITE_IBAN_SAHIBI` + `VITE_IBAN_NO`
`TR62 0006 4000 0014 5100 2493 37` · Hasan Hüseyin Bayrak
*(`.env` `.gitignore`'da — IBAN depoya yazılmadı, Vercel paneline elle girilecek.)*

### ⚖️ Hukuki metinler — 4 sayfa
`/kvkk` · `/gizlilik` · `/iade` · `/sorumluluk`
Eski siteden **126 içerik bloğu** çıkarıldı (KVKK 33, gizlilik 47, iade 23,
sorumluluk 23). Ortak `HukukiSayfa.tsx` bileşeni; yan sütunda diğer metinlere
geçiş.

🔧 **Bir çelişki düzeltildi:** gizlilik metni *"ödeme işlemleri üçüncü taraf
sağlayıcılar aracılığıyla"* diyordu — 18 Ağu'da kart tamamen kaldırılmıştı.
Yeni hali: *"Ödemeler banka havalesi/EFT ile alınır; kart bilgisi toplanmaz
ve saklanmaz."*

### ❓ SSS — `/sss`
3 kategori, 5 soru taşındı.
⚠️ **İçerik eski:** sorular mikrodenetleyici/açık kaynak donanım üzerine,
bugünkü işle (CBAM, KVKK, uyum yazılımı) ilgisi yok. **Güncellenmeli** —
taşındı ama yazılması gereken yeni sorular var.

### 📰 Basın — `/basin`
2 bülten (HeliaLoop + JuriLoop), 54 blok. PDF sürümleri de indirilebilir.

### 🔗 Alt bilgiye "Yasal" sütunu eklendi
KVKK · Gizlilik · İade · Sorumluluk · SSS — ayrıca Mağaza ve Galeri bağlantısı.

### 🔴 SEO KURTARMA
**1 · Canonical rota başına üretiliyor**
```
https://www.nechhrobotics.com + window.location.pathname
```
⚠️ 12 Ağu dersi uygulandı: kökte sabit `/` canonical **tüm siteyi dizinden
düşürüyor.** Artık her sayfa kendi adresini gösteriyor. `lang` da yerele göre.

**2 · `vercel.json` — 28 kalıcı (301) yönlendirme**
Eski sitemap'teki **101 adres** tarandı, kırılacak olanların hepsi eşlendi:
`/privacy → /gizlilik` · `/refund-policy → /iade` · `/risk-disclosure →
/sorumluluk` · `/legal/* → ilgili sayfa` · `/faq → /sss` · `/about →
/hakkimizda` · `/contact → /iletisim` · `/services/* → /hizmetler` ·
`/press/* → /basin` · `/products/* → ilgili ürün veya mağaza` ·
`/tonsora/* → /cozumler/tonsora` · `/odeme → /magaza`

Ayrıca SPA fallback rewrite (medya/ürün/PDF dosyaları hariç tutuldu) ve
medya için 1 yıllık önbellek başlığı.

**3 · Yeni `sitemap.xml` — 89 adres**
Gerçek rotalardan üretildi: 15 sabit TR + 4 ürün + 8 paket + 8 EN +
**50 blog yazısı** (38 TR + 12 EN). `robots.txt` sitemap'i gösteriyor.

### 🔬 ÖLÇÜM — 12 adres sunucudan çekildi
```
/sss /kvkk /gizlilik /iade /sorumluluk /basin /magaza /galeri
/sitemap.xml /robots.txt /basin/basin-bulteni-1.pdf
/urunler/kvkk-sablon-paketi.zip     → HEPSİ 200

npx tsc --noEmit → 0
npm run build    → ✓ 6.54s · 1643 modül
```

### ⏭️ YAYIN ÖNCESİ KALAN
- [ ] Vercel'e `VITE_IBAN_SAHIBI` + `VITE_IBAN_NO` girilecek *(`.env` depoda yok)*
- [ ] SSS içeriği güncellenecek (eski donanım soruları)
- [ ] Prerender: SPA'da içerik tarayıcıda çiziliyor. Canonical + yönlendirme +
      sitemap riski büyük ölçüde kapattı; **tam güvence için prerender
      (her rotaya gerçek HTML) hâlâ önerilir.** Headless tarayıcı bağımlılığı
      gerektirir — ayrı iş olarak duruyor.

---

## 🚀 22 AĞUSTOS — SİTE CANLIYA ALINDI

**Adres:** https://nechhroboticswebsite-3.vercel.app
**Proje:** Vercel · `nechh/nechh_robotics_website-3` · dal `main`
**Depo:** `github.com/nechh42/nechhrobotics_website_3`
*(GitHub'da yeniden adlandırıldı; eski `Nechh_Robotics_Website-YEN-LENM-` adresi yönleniyor.)*

### 🔴 YAŞANAN ARIZA — `cleanUrls` SPA'yı kırdı
İlk dağıtımda **ana sayfa 200, diğer tüm sayfalar 404** verdi.

**Teşhis (tahminle değil, ölçümle):**
1. `/privacy`, `/faq`, `/about` → 308 çalışıyordu ⇒ `vercel.json` **okunuyor**
2. GitHub'daki `vercel.json` doğruydu, dağıtım "Ready" idi ⇒ **kod sorunu değil**
3. Karar veren ölçüm: **`/index.html` isteği 308 döndü**

👉 **Sebep:** `cleanUrls: true`, `.html` uzantısını kesip yönlendiriyor.
SPA rewrite'ının **hedefi** `/index.html` olduğu için hedef çözülemiyor ve
Vercel `NOT_FOUND` veriyor. Yani ayar kendi kuralımızı sabote ediyordu.

**Çözüm:** `cleanUrls` ve `trailingSlash` kaldırıldı → `124814a` sonrası
dağıtımda tüm rotalar 200.

⚠️ **Kalıcı kural:** Vercel'de SPA yayınlarken `cleanUrls: true`
**kullanılmaz** — `rewrites` hedefiyle çakışır.

*(Ayrıca ilk denemede `rewrites` içinde negatif lookahead
`/((?!medya|urunler|...).*)`  kullanılmıştı; Vercel'in path-to-regexp
sözdiziminde sessizce eşleşmiyor. Vercel sırası zaten
redirects → filesystem → rewrites olduğu için statik dosyaları hariç
tutmaya gerek yok.)*

### 🔬 CANLI ÖLÇÜM — hepsi geçti
```
SAYFALAR (20)   : / cozumler hizmetler magaza magaza/:slug ai-fabric blog
                  galeri hakkimizda iletisim sss basin kvkk gizlilik iade
                  sorumluluk en en/store en/blog cozumler/tonsora → HEPSİ 200

MEDYA (10)      : hero/cozumler/ai-fabric.webp, amblem, kurumsal video,
                  tanıtım afişi, ürün ZIP, basın PDF, ads.txt,
                  canli-destek.js → HEPSİ 200

YÖNLENDİRME (8) : /privacy→/gizlilik  /faq→/sss  /about→/hakkimizda
                  /contact→/iletisim  /products/pricing→/magaza
                  /legal/kvkk→/kvkk  /press/*→/basin  /odeme→/magaza
                  → HEPSİ 308

IBAN            : ✅ üretim paketinde var (Vercel değişkenleri doğru girilmiş)
sitemap.xml     : ✅ 89 adres
robots.txt      : ✅ sitemap'i gösteriyor
```

### ⏭️ KALAN
- [ ] **Alan adı taşıma** (`nechhrobotics.com` → bu proje) — DNS işi, ayrı adım
- [ ] SSS içeriği güncellenecek (eski donanım soruları)
- [ ] Prerender (SEO tam güvence)
- [ ] Mağaza metinlerinde UYAP ibaresi (App Store / Play — elle)

⚠️ `robots.txt` içindeki sitemap adresi `www.nechhrobotics.com` yazıyor —
alan adı taşınana kadar bu **bilerek** böyle; taşındığında doğru olacak.

---

## 🎉 22 AĞUSTOS — ALAN ADI TAŞINDI, YENİ SİTE ARTIK ASIL SİTE

**https://www.nechhrobotics.com** → yeni site yayında.

### Taşıma neden kolay oldu
Ölçüm: `nslookup` → `216.198.79.65` (Vercel IP), başlık → `Server: Vercel`.
Alan adı **zaten Vercel'deydi**, sadece proje değiştirdi.
👉 **DNS'e, kayıt firmasına, name server'lara hiç dokunulmadı.**

### Yapılandırma
| Adres | Durum |
|---|---|
| `www.nechhrobotics.com` | **Üretim** — ana adres |
| `nechhrobotics.com` | **308 → www** |
| `nechhroboticswebsite-3.vercel.app` | Üretim — yedek kontrol adresi (silinmedi) |

`www` bilerek ana adres seçildi: canonical etiketleri ve sitemap zaten
`www.nechhrobotics.com` üretiyor.

### 🔬 CANLI DOĞRULAMA — www.nechhrobotics.com üzerinden
```
Yayındaki site : yeni sürüm (assets/index-DDVNNeZh.js)
Sayfalar       : /magaza /galeri /sss /basin /kvkk /cozumler /blog → 200
Köksüz adres   : nechhrobotics.com → 308 → www ✅
Eski adresler  : /privacy /faq /about /contact /products/pricing
                 /legal/kvkk /odeme → hepsi 200 (yönlenip açılıyor) ✅
Medya          : hero.webp, kurumsal video, ürün ZIP → 200
SEO            : sitemap.xml (89 adres), robots.txt, ads.txt → 200
```

🟢 **Eski sitenin dizinlenmiş adreslerinin hiçbiri kırılmadı.**

### ⏭️ WEB SİTESİ İŞİ KAPANDI — kalan küçük maddeler
- [ ] SSS içeriği eski (donanım/açık kaynak soruları) — yenilenmeli
- [ ] Prerender (SEO tam güvence) — SPA içeriği tarayıcıda çiziliyor
- [ ] App Store / Play mağaza metinlerindeki UYAP ibaresi — elle düzeltilecek
- [ ] Google Search Console'a yeni sitemap bildirilecek

⚠️ Eski site deposu (`Nechh_Robotics_Website/`) **silinmedi** — arşiv olarak
duruyor. Bir süre bekletilip sonra arşive alınabilir.

---

## ✅ 22 AĞUSTOS — KALAN MADDELER KAPATILDI

### 1 · SSS içeriği yenilendi
Eski 5 soru (mikrodenetleyici, açık kaynak donanım) **bugünkü işle ilgisizdi**
— tamamen değiştirildi. Yeni hâli **4 kategori, 13 soru**:
- **Genel** — ne yapıyoruz, satın alınabilir mi, danışmanlık vs şablon farkı
- **Ödeme ve Teslimat** — havale, sipariş akışı, **"fiyatlar sabittir, pazarlık yok"**, lisans kapsamı
- **Uyum ve Sınırlar** — *"CBAM beyanını sizin adınıza veremeyiz"*, sayıların denetlenebilirliği, **devlet sistemine otomatik bağlantı olmadığı**, verinin nerede durduğu
- **İş Birliği** — yeni sektör talebi, iletişim

🔴 Sınır cümleleri bilerek konuldu: akredite doğrulayıcı olmadığımız ve
otomatik kurum entegrasyonu bulunmadığı açıkça yazıyor. UYAP olayının
tekrarlanmaması için.

### 2 · PRERENDER KURULDU — SEO riski kapandı
Site artık **her rota için gerçek HTML** üretiyor. JavaScript çalışmadan da
içerik görünüyor.

**Nasıl çalışıyor:**
| Dosya | İş |
|---|---|
| `client/src/lib/ssrMeta.ts` | Render sırasında başlık/açıklamayı toplar |
| `client/src/entry-server.tsx` | `renderToString` + wouter `<Router ssrPath>` |
| `scripts/prerender.mjs` | sitemap'teki her yolu render edip `dist/<yol>/index.html` yazar |

`package.json` → `build` artık üç adım: `build:client` → `build:ssr` → `prerender`.
**Vercel her dağıtımda otomatik çalıştıracak.**

**Ölçüm:** `prerender: 89 sayfa yazıldı, 0 hata`
Örnek `/magaza/index.html`: doğru `<title>`, doğru `description`,
doğru `canonical`, **2.066 karakter gerçek metin** (boş `<div id="root">` değil).
Blog yazılarında makale gövdesinin tamamı basılıyor (kontrol edildi).

⚠️ İki Windows tuzağı yaşandı, ikisi de çözüldü:
- vite `root: client` olduğu için SSR girişi `src/entry-server.tsx` (göreli) olmalı
- Node ESM Windows'ta mutlak yolu kabul etmiyor → `pathToFileURL()`

### 3 · Makale "geri" bağlantısı düzeltildi
`/kaynaklar` → `/blog`. Yönlendirme sıçraması kalktı, etiket de
"BLOG YAZILARI" oldu.

### 🔬 ÖLÇÜM
```
npx tsc --noEmit → 0
npm run build    → client ✓ · ssr ✓ · prerender 89/89 ✓
```

---

# 🏁 WEB SİTESİ İŞİ KAPANDI — 22 AĞUSTOS 2026

**https://www.nechhrobotics.com** yeni site yayında ve tamamlandı.

## Bugün sıfırdan yapılanlar
| # | İş |
|---|---|
| A | Manus çıktısı temizlendi, sunucu katmanı söküldü, bağımsız hale getirildi |
| B | Eski siteden **her şey** taşındı: hukuki metinler, SSS, basın, medya, ürün paketleri |
| C | SEO kurtarma: canonical, 28 kalıcı yönlendirme, 89 adresli sitemap, **prerender** |
| D | GitHub deposu + Vercel dağıtımı |
| E | Alan adı taşındı; `.com.tr` ve `.net` de bağlandı |

## Eklenen yeni sayfalar
`/magaza` + 8 paket detay sayfası · `/galeri` · `/sss` · `/basin` ·
`/kvkk` `/gizlilik` `/iade` `/sorumluluk` · ana sayfada **kurumsal video**
ve **Sıradaki Çalışmalar** bölümü

## Düzeltilen yanlış beyanlar
1. 🔴 **UYAP "uyumlu altyapı/takip"** → *"portallara hızlı erişim"* (4 dosya, 3 dil)
2. Gizlilik metnindeki *"üçüncü taraf ödeme sağlayıcısı"* → **banka havalesi**
3. Mağazadaki *"Kartla Satın Al"* düğmeleri ↔ *"kart alınmıyor"* çelişkisi
4. Tanıtım videosundaki 7 hata → yeni video düzeltilmiş metinle çekildi

## Son ölçüm (canlı)
```
20 sayfa · 10 medya/dosya · 8 yönlendirme → hepsi doğru
prerender: 89/89 sayfa, 0 hata
Google botunun gördüğü: ana sayfa 5.523 · SSS 4.881 · mağaza 2.253 karakter
```

## ⏭️ BU PROJEDE KALAN (acil değil)
- [ ] Google Search Console'a sitemap bildirimi *(Hasan yapacak)*
- [ ] Marka rengi kararı: brand kit kırmızı (#E60012) ↔ tema mavi (#1155cc)
- [ ] Eski site klasörü (`Nechh_Robotics_Website/`) bir süre sonra arşive

> 🔒 **Bu defter kapandı.** Yeni site ile ilgili bir iş çıkarsa buraya
> yazılmaya devam edilir, ama günlük çalışma buradan taşındı.

## 8 EYLÜL 2026 — SEO: SORUN YOK (ölçüldü)
Hasan Search Console'da "34 sayfa dizine eklenmedi" gördü. Ölçüm yapıldı:
sitemap'teki **90 adresin 90'ı** doğru canonical veriyor, hiçbirinde
`noindex` yok, hepsi 200 dönüyor, hiçbiri yönlendirmiyor.

34'ün tamamı tasarım gereği (21 sitemap dışı yönlendirme, 10 kasıtlı
noindex, 2 hreflang alternatifi, 1 kopya). **Yapılacak iş yok.**
Döküm ve kural: `KONULAR/SEO-VE-INDEKSLEME.md` → 8 Eylül başlığı.

## 12 EYLÜL 2026 — HİZMETLER SAYFASINA YAZILIM GELİŞTİRME EKLENDİ

**Neden:** Dışarıdan bir "2026 Fiyatlandırma Kılavuzu" geldi, siteye konması
istendi. Önce ölçüm yapıldı: `grep` ile tüm kaynak tarandı — sitede yazılım
geliştirme hizmeti **hiç yoktu**. Hizmetler sayfasının 3 kartı da CBAM/uyum
üzerineydi; "Özel Yazılım" ifadesi yalnızca eski blog yazılarında geçiyordu.
Boşluk gerçekti.

**Ama gelen fiyatlar kullanılmadı.** `IS-ALIMI/FIYATLANDIRMA.md` ile
karşılaştırıldı, her kalemi o dosyanın altındaydı. En ağırı: mağazaya çıkarma
₺8.000 önerilmişti, karar dosyasında ₺20–45 bin — 3–5 kat düşük, üstelik o dosya
bu kalemi "en kolay satılacak hizmet" ilan ediyor. Gerekçeli ret kaydı:
`IS-ALIMI/FIYATLANDIRMA.md` §8.

**Yapılanlar:**
1. `client/src/lib/site.ts` — `yazilimIsleri` (9 kalem, TR),
   `englishYazilimIsleri` (9 kalem, EN) ve `yazilimCalismaDuzeni` eklendi.
   Fiyatlar `FIYATLANDIRMA.md`'nin **alt sınırı**, "…'den başlayan" biçiminde;
   süreler aynı dosyanın "1,4 ile çarp" kuralıyla genişletildi.
2. `client/src/pages/Services.tsx` — TR ve EN sayfalarına üç bölüm eklendi:
   giriş, 9 kartlık fiyat ızgarası, koyu "çalışma düzeni" şeridi
   (ödeme aşamaları + kapsam dışı kalemler + süre sınırı).
3. `client/src/index.css` — `.yazilim-giris`, `.yazilim-kanit`,
   `.yazilim-duzen`, `.yazilim-sinir`. Kart ve şerit stilleri mağazadan
   yeniden kullanıldı (`.paket-karti`, `.hizmet-serit`), yeni kart stili yazılmadı.

**Kasıtlı kararlar:**
- **Aralık değil alt sınır yayınlandı.** Müşteri aralığın hep alt ucunu okur;
  tam aralık "fiyatı değil kapsamı küçült" kozunu elden alır.
- **Mağazaya çıkarma en üstte** — kanıtı en güçlü kalem (3 uygulama, 4 yayın).
- **Her kartta KANIT satırı var:** JuriLoop, HeliaLoop, TONSORA, Eco-Report,
  nechhrobotics.com. Uydurma referans yok.
- **"MVP" kelimesi kullanılmadı.**
- **EN sayfasında proje bazlı euro rakamı YOK.** `FIYATLANDIRMA.md`'de yurt dışı
  için sadece saat bandı kararı var (€35–70/saat); sabit kur uydurup TL'yi
  çevirmek eskiyen ikinci bir fiyat kaynağı yaratırdı. EN sayfası kapsam +
  süre + kanıt gösterir, "from €35/hour · fixed project quote" der.

**Ölçüm (tahmin değil):**
```
tsc --noEmit          → exit 0
npm run build         → exit 0, prerender 90 sayfa / 0 hata
dist/hizmetler/       → 9 fiyatın 9'u basılı (₺20.000 … ₺250.000), 9 KANIT satırı,
                        "Fiyata dahil değildir" bloğu var · 30.305 bayt
dist/en/services/     → 9 EVIDENCE satırı, "from €35/hour" var,
                        uydurma euro fiyatı YOK · 29.776 bayt
```

### Aynı gün bulunan 3 hata — düzeltildi

1. **"KANIT: JuriLoop" yanlış anlaşılırdı.** Alıcı bunu referans müşteri sanar;
   oysa kendi ürünümüz. Etiket **"BU İŞİ YAPTIĞIM ÜRÜN"** oldu, girişe
   *"müşteri referansı değil, yapabildiğimizin kanıtı"* cümlesi eklendi.
2. **Fiyatlar kendi saat tabanını kırıyordu.** ₺150.000 / 7 hafta = 210 saat =
   **₺714/saat**, oysa `FIYATLANDIRMA.md` §1 "₺1.500/saat altına inilmez" diyor.
   Dokuz kalemin hepsi öyleydi. Fiyat artırılmadı; süre **"teslim penceresi"**
   olarak etiketlendi ve *"tam zamanlı özel çalışma gün ücretinden fiyatlanır"*
   cümlesi eklendi. Kayıt: `FIYATLANDIRMA.md` §8.
3. **"Ekibimizle konuşun"** (Hakkımızda) → **"Doğrudan bizimle konuşun".**
   Tek kişilik operasyon; sitede tek "ekip" iddiası buydu, kalktı.
   (`site.ts`'teki "ekip" geçişleri TONSORA'nın salon personeli, onlar doğru.)

Yapıya dokunulmadı — kanıt: `git diff` 410 ekleme, **0 gerçek silme**;
değişen 4 satır 2 import + sonuna ekleme yapılan 2 uzun JSX satırı.
Prerender yine 90 sayfa / 0 hata.

**Kalan (Hasan onayı bekliyor):**
- [ ] Mağazadaki uyum paketlerinde sabit kurlu `$` notu var (₺5.000 · $130 →
      ₺38,5/$). Kur eskidi, sayfa yanlış fiyat gösteriyor. Yayında satıştaki
      ürünler olduğu için tek taraflı değiştirilmedi.
- [ ] Tanıtım görsellerinde "Uzman Ekibimizle / Expert Team" yazıyor. Sitedeki
      metin düzeltildi ama **görseller Hasan'da** (PNG, kodda değil).
      Yerine: "Tek elden, doğrudan geliştiriciyle" / "Straight to the developer".
- [ ] Görseldeki telefon uydurma bir panel gösteriyor; TONSORA/HeliaLoop'un
      gerçek ekranları var, onlar kullanılmalı.
- [ ] Canlıya alma: `git push` → Vercel. **Henüz yapılmadı.**

## 12 EYLÜL 2026 (2) — PARA BİRİMİ EURO OLDU, DOLAR KALDIRILDI

**Hasan'ın sorusu kararı değiştirdi:** *"madem AB ile ilgileniyoruz neden EUR
kullanmıyoruz?"* Haklıydı. Ürünlerin hepsi AB mevzuatı (CBAM, GDPR, EUDR),
müşteri AB'ye satan firma, CBAM danışmanlığı zaten €2.500 ve İngilizce hizmet
sayfasındaki bant €35/saat. Dolar hiçbir şeye oturmuyordu.

**Önce ölçüldü (tahmin değil, iki bağımsız kaynak):**
```
1 USD = ₺48,60   (frankfurter.dev 48,596 · 11 Eyl | open.er-api.com 48,603 · 12 Eyl)
1 EUR = ₺56,33   (frankfurter.dev 56,3329 · 11 Eyl | open.er-api.com 56,39 · 12 Eyl)
```

**Bulunan hata:** sitedeki `$` notları **₺38,5/$** kuruna göre yazılmıştı.
Gerçek kur ₺48,60 olduğu için yurt dışı alıcıya **%26 fazla** fiyat
gösteriliyordu (₺5.000 = $103 iken $130 yazıyordu).

**Yapılan:** dolar tamamen kaldırıldı, euro yaklaşık notu kondu. TL ana fiyat,
euro bilgi notu; fatura TL üzerinden kesilir. **TL fiyatlara dokunulmadı.**

| Paket | TL | Eski (yanlış) | Yeni |
|---|---|---|---|
| CBAM Girişimci Kiti | ₺5.000 | $130 | ≈ €89 |
| KVKK Şablon Paketi | ₺2.490 | $69 | ≈ €44 |
| İSG Şablon Paketi | ₺2.490 | $69 | ≈ €44 |
| GDPR Başlangıç | ₺2.990 | $79 | ≈ €53 |
| E-Fatura Geçiş | ₺1.490 | $39 | ≈ €26 |
| YZ İş Promptu | ₺1.990 | $49 | ≈ €35 |
| CBAM Profesyonel | ₺7.900 | — | ≈ €140 |

**Kur artık tek kaynakta:** `site.ts` içinde `export const kur` — oran, ölçüm
tarihi ve iki kaynağın adı yazılı. Kur eskiyince **tek yerden** yeniden
hesaplanır; bir daha sessizce eskimez.

**Ölçüm:** tsc 0, build 0, prerender 90/0. Mağazanın 7 paket sayfası da euro
basıyor; `dist` genelinde dolar taraması **temiz**.

### Tanıtım afişi kuruldu (GORSEL-VİDEO/)
Dışarıdaki AI'ın ürettiği afiş bozuktu: `TR:`/`EN:` etiketleri ve tırnaklar
görsele girmiş, her şey iki dilli olmuş, telefon panelleri uydurma. Afiş
sıfırdan kuruldu: `GORSEL-VİDEO/Main.dc.html` (TR) + `English.dc.html` (EN),
1080×1440, her biri **tek dil**. Renkler Hasan'ın isteğiyle koyudan **açık ve
yumuşak** düzene çevrildi, "KONYA · TÜRKİYE" satırı çıkarıldı. Uydurma panel
ve robot görseli yok; ortada gerçek kanıt bloğu var
(3 uygulama · 4 mağaza yayını · TONSORA, HeliaLoop, JuriLoop, Eco-Report).
Düzenlenebilir tuval: claude.ai/code/artifact/77eb2115-1e30-47e4-a9dd-856d514e35b4

- [ ] **Afişler siteye eklenecek.** Tuvalden PNG indirilip
      `client/public/medya/tanitim/` içine `nechh-yazilim-afis-tr.png` ve
      `nechh-yazilim-afis-en.png` adıyla konur; sonra `site.ts` içindeki
      `galeriTanitimlar` listesine iki satır eklenir. PNG gelmeden satır
      eklenmez, yoksa galeri kırık resim gösterir.

## 12 EYLÜL 2026 (3) — EURO ANA FİYAT OLDU, TL RAKAMI SİTEDEN KALKTI

**Hasan'ın kararı:** *"EUR fiyat yazılsın, ödeme yapılırken TL'ye çevrilir.
Fiyat karmaşası biter. Zaten Türk sanayiciler EUR ile çalışıyor."*

Sabahki ara çözüm (TL ana fiyat + "≈ €89" notu) **terk edildi**. Sebep: iki
para birimi yazmak, eskiyecek bir kur tutmayı zorunlu kılıyordu — hatanın kök
sebebi buydu. Artık sitede **tek para birimi** var.

| Paket | Sabah (ara çözüm) | Şimdi |
|---|---|---|
| CBAM Girişimci Kiti | ₺5.000 · ≈€89 | **€89** |
| KVKK Şablon Paketi | ₺2.490 · ≈€44 | **€44** |
| İSG Şablon Paketi | ₺2.490 · ≈€44 | **€44** |
| GDPR Başlangıç | ₺2.990 · ≈€53 | **€53** |
| E-Fatura Geçiş | ₺1.490 · ≈€26 | **€26** |
| YZ İş Promptu | ₺1.990 · ≈€35 | **€35** |
| CBAM Profesyonel | ₺7.900 · ≈€140 | **€140** |
| CBAM Danışmanlığı | €2.500 | €2.500 *(değişmedi)* |

**`export const kur` sabiti SİLİNDİ.** Sitede artık hiçbir kur tutulmuyor;
tutulacak bir şey yok. Euro fiyat asıl fiyattır. Türetildiği kur (₺56,33/EUR,
11 Eyl, iki kaynak) `site.ts` içindeki yorum bloğunda tarihsel kayıt olarak
duruyor — hesapta kullanılmıyor.

**Ödeme kutusuna çevrim cümlesi eklendi** (`PaketDetay.tsx`, 8 sayfada birden):
*"Fiyatlar euro cinsindendir. Ödeme, ödeme günündeki Merkez Bankası efektif
satış kuru üzerinden Türk lirası olarak alınır; fatura da Türk lirası
üzerinden düzenlenir."*

**Ölçüm:** tsc 0, build 0, prerender 90/0. Sekiz paket/hizmet sayfası da tek
para birimi basıyor, TL rakamı hiçbirinde yok, çevrim notu hepsinde var,
`dist` genelinde dolar taraması temiz.

### Afiş: orijinal logo ve marka renkleri
Afişe önce elle çizilmiş SVG amblem, sonra `logo_modern.png` (lacivert) konmuştu.
İkisi de yanlıştı. **Doğrusu `client/public/medya/nechh-logo.png`** — orijinal
kilit: kırmızı-siyah amblem + NECHH ROBOTICS + INTELLIGENCE IN MOTION.
Beyaz zemini şeffaflaştırıldı, kırpıldı, 820 piksele ölçeklendi, 160 renk
palete indirilip 44 KB'a sıkıştırıldı → `GORSEL-VİDEO/nechh-logo-lockup.png`.

Afişin renk düzeni de laciverdden **marka renklerine** çevrildi:
kırmızı `#e60012`, siyah `#16161a`, açık nötr zemin. Lacivert kalıntısı yok
(kontrol edildi). Böylece günlükteki "marka rengi kararı" maddesi de kapandı:
**kırmızı asıl marka rengi**, afiş ve logo artık aynı dili konuşuyor.

- [x] Afişler siteye eklendi *(aşağıya bakınız)*
- [x] Yazılım kalemleri de euroya çevrildi *(aşağıya bakınız)*

## 12 EYLÜL 2026 (4) — SİTE TEK PARA BİRİMİNE GEÇTİ + AFİŞLER GALERİDE

**Hasan:** *"EUR'ya çevir hepsini, karmaşa bitsin."* Yazılım geliştirme
kalemleri de euroya geçti; sitede **artık hiç TL rakamı yok.**

Kur ₺56,33/EUR (11 Eyl, iki kaynak), yuvarlama **yukarı** — hiçbir kalem TL
karşılığının altına düşmüyor:

| İş | Önce | Şimdi |
|---|---|---|
| Mağazaya çıkarma | ₺20.000 | **€360** |
| Tanıtım sitesi | ₺30.000 | **€540** |
| Kurumsal site | ₺55.000 | **€980** |
| Hesaplama motoru | ₺90.000 | **€1.600** |
| Mobil, tek mağaza | ₺120.000 | **€2.150** |
| Panelli web uygulaması | ₺150.000 | **€2.700** |
| Mobil, iki mağaza | ₺220.000 | **€3.950** |
| Abonelikli platform | ₺250.000 | **€4.500** |
| Bakım / destek | ₺15.000/ay | **€270/ay** |

**Beklenmeyen kazanç:** tek para birimi olunca **İngilizce sayfa da aynı fiyatı
gösterebiliyor.** Sabah "EN sayfasında proje bazlı rakam yazılmaz, sabit kur
uydurmak ikinci fiyat kaynağı yaratır" diye karar verilmişti — o gerekçe
ortadan kalktı, çünkü artık çevrilecek bir şey yok. `englishRate` alanı silindi.
`FIYATLANDIRMA.md` §7 buna göre güncellendi.

İki dilde de şu cümle yazılı: *"Fiyatlar euro cinsindendir; fatura ve tahsilat,
ödeme günündeki kur üzerinden Türk lirası olarak yapılır."*
🔴 **Teklif verirken `FIYATLANDIRMA.md` §1–§2'nin TL rakamları kullanılır**,
siteye bakılmaz.

**Ölçüm:** tsc 0, build 0, prerender 90/0. `dist` genelinde TL fiyat taraması
**temiz**; dokuz euro fiyatın dokuzu hem `/hizmetler` hem `/en/services`
sayfasında basılı.

### Afişler galeriye eklendi
Hasan tuvalden PNG indirdi. Export 1x ve 2x olmak üzere dört dosya bırakmış
(adlarında boşluk ve `.png-1` eki vardı). 2x sürümler kaynak alınıp 1080×1440'a
ölçeklendi, JPEG q90 olarak ~158 KB'a indirildi (mevcut afişler 1,7–1,9 MB,
bunlar 10 kat hafif). Dağınık dört dosya silindi. `galeriTanitimlar` listesinin
**başına** eklendi — en yeni iş en önde.

### ⚠️ Afişte kesilme bulundu ve düzeltildi
İlk export'ta **alt satır kesilmişti**: "gerçeğe dönüştürün" yarıda kalmış,
iletişim satırı hiç görünmüyordu. Sebep: logo kilidi neredeyse kare (820×750),
430 piksel genişlikte 393 piksel yer yiyordu ve içerik 1440'ı aşıyordu.
Ölçüler daraltıldı: logo 430→270 px, dış boşluk 42→28 px, üst iç boşluk
84→70 px, başlık 54→48 px, kart iç boşluğu 22→18 px, kanıt başlığı 42→36 px,
buton 34→30 px. Hesaplanan içerik yüksekliği ~1223 px, çerçeve 1440 → ~215 px
pay bırakıldı.

- [ ] **Afiş yeniden indirilecek.** Galeride şu an **kesik sürüm** duruyor.
      Tuvalden iki afiş tekrar PNG olarak indirilip aynı adlarla
      (`nechh-yazilim-afis-tr.jpg` / `-en.jpg`) değiştirilmeli.
      *Not: PNG indirip JPEG'e çevirmek gerekiyor — dosya adları `.jpg`.*

## 12 EYLÜL 2026 (5) — FİYATLAR YÜKSELTİLDİ: KUR ÇEVİRİSİ YANLIŞ ÇIPAYDI

**Hasan:** *"Marjinal fiyat istemiyorum, bizi öldürmesin ama rakiplerimizden de
çok aşağı olmayalım, ucuz hissi oluşmasın. PROFESYONEL BİR İŞ YAPIYORUZ."*

**Hatayı ben yaptım.** TL fiyatları piyasa kuruyla euroya çevirdim. O TL
rakamları **yurt içi** pazar için belirlenmişti; euro olarak yazıldığında
uluslararası fiyat gibi okunuyor ve "ucuz taşeron" sinyali veriyordu. Bir
abonelikli platform €4.500 görünüyordu — Avrupa'da o iş €15.000+.

**Doğru çıpa `FIYATLANDIRMA.md` §1'de zaten vardı:** yurt dışı €35–70/saat.
Türetme tamamen o dosyanın kendi rakamlarından, uydurma yok:

```
saat yükü   = §2'deki TL üst sınırı / ₺1.500   (§1 yurt içi saat tabanı)
site fiyatı = saat yükü × €35                  (bandın TABANI, ilk işler için)
```

| İş | Önceki (kur çevirisi) | Şimdi (saat bandı) |
|---|---|---|
| Mağazaya çıkarma | €360 | **€1.100** |
| Tanıtım sitesi | €540 | **€1.300** |
| Kurumsal site | €980 | **€2.100** |
| Hesaplama motoru | €1.600 | **€4.700** |
| Mobil, tek mağaza | €2.150 | **€5.900** |
| Panelli web uygulaması | €2.700 | **€6.600** |
| Abonelikli platform | €4.500 | **€9.400** |
| Mobil, iki mağaza | €3.950 | **€10.500** |
| Bakım / destek | €270/ay | **€950/ay** |

Ortalama ~3 kat arttı. **€70 üst bandı elde duruyor** — doğrudan müşteri ve
referans sonrası için. Sitedeki rakamlar bandın tabanı.

Türetme `site.ts` içindeki yorum bloğuna da yazıldı; "bu rakam nereden geldi"
sorusu bir daha sorulmayacak.

### 🔴 YILLIK ÜCRET YASAĞI
Hasan: *"hiçbir yerde yıllık ücret olmayacak, sadece aylık — bizim ülkemizde
ciddi enflasyon var."* Gerekçe doğru: yıllık taahhüt enflasyonu geliştiricinin
sırtına yıkar, 12 ay önce anlaşılan bedel bugün maliyeti karşılamaz.

**Ölçüm yapıldı: site temiz.** `dist` genelinde yıllık/`per year`/`annual`
taraması boş döndü; tek yinelenen kalem bakım ve o zaten aylık. Kural
`FIYATLANDIRMA.md` §7'ye kalıcı olarak yazıldı.

**Ölçüm:** tsc 0, build 0, prerender 90/0. Dokuz yeni fiyat hem `/hizmetler`
hem `/en/services` sayfasında basılı; TL fiyat taraması temiz.

---

## 13 EYLÜL 2026 — CEZA ARGÜMANI EN ÜSTE, ÖN GÖRÜŞME KALKTI, YAYINDA

**Hasan:** *"Bu argümanları siteye taşı ve en üstte yayınlansın — insanlar
sadece başlıkları okuyor."* ve *"ön görüşme hiçbir yerde olmayacak."*

- Eco-Report ürün sayfasında hero'nun hemen altına **maliyet şeridi**:
  *"Veriyi siz vermezseniz, farkını siz ödersiniz."* — 2026 €18.278 · 2027
  €36.556 · 2028 €54.834 örnek fark, dipnotlu (`site.ts` → `cbamMaliyet`).
- "Ön görüşme isteyin" → "İletişime geçin"; "ilk 20 dk ücretsiz" kaldırıldı.
- Kit €299 · profesyonel €749 · danışmanlık €2.500 (uygulama katalogu ile aynı;
  kit takımındaki fiyat koruması iki yüzeyi karşılaştırıyor).
- Diğer oturumun afişleri (`nechh-yazilim-afis-tr/en.jpg`) ve yeniden üretilen
  altı kit ZIP'i aynı commit'e girdi — 12 Eyl'de "commit edilmezse canlı eski
  dosyayı servis eder" diye açık bırakılmıştı, kapandı.

**Ölçüm:** tsc 0 · build 0 · prerender 90/0 · commit `fee6124` push edildi.
Canlıda `/cozumler/eco-report`: "18.278" var, "ön görüşme" 0 (ilk denemede).

### ✅ KAPANDI — SİTEDE YANLIŞ SÖZ: FATURA
Hasan şu an şirket açamıyor; **fatura kesilemiyor.** Sitede dört yerde fatura
sözü duruyordu. **Hasan kararı (13 Eyl): fatura sözünü kaldır.** Dördü de silindi;
ödeme ve teslimat adımları aynı kaldı ("ileteriz" yazım hatası da düzeldi):

| Yer | Yazan |
|---|---|
| `sss.json:28` | "kurumsal faturası birlikte gönderilir" |
| `PaketDetay.tsx:24` | "kurumsal fatura bilgilerinizi e-posta ile iletiriz" |
| `PaketDetay.tsx:47` | "kurumsal faturası birlikte gönderilir" |
| `site.ts:823` | "fatura da Türk lirası üzerinden düzenlenir" |

Ayrıca `hukukiMetinler.json` içinde abonelik "fatura dönemi" ifadeleri var
(genel sözleşme dili) — ayrı bakılacak.

### Bilgi — havale akışı (uygulama tarafı Eco-Report günlüğünde)
Sitede sunucu fonksiyonu yok ve Eco-Report sunucusunda CORS yok: sitedeki bir
form doğrudan uygulamaya veri gönderemez. Sipariş formu uygulamanın içinde
olacak; sitedeki buton oraya yönlendirecek.

**Ölçüm (fatura düzeltmesi):** aynı arama kalıbı eski sürümde (HEAD) **4** eşleşme,
yeni sürümde **0** — boş sonucun kalıp hatası olmadığı böyle gösterildi. İngilizce
sayfalarda "invoice" sözü yok. tsc 0 · build 0 · prerender 90/0 · derlenmiş
sayfalarda fatura sözü yok, "Paket, firmanız adına lisanslanmış" adımı yerinde.

---

## 13 EYLÜL 2026 (2) — 🔴 ÜCRETLİ KİTLER ÖDEMESİZ İNİYORDU, SİTEDEN KALDIRILDI

**Ölçüm:** `/urunler/cbam-girisimci-kiti.zip` → **HTTP 200, 223 KB**, ödeme yok
(KVKK paketi de 200). Sayfalarda bağlantı yoktu ama **altı adresin hepsi** derlenmiş
JavaScript'te yazılıydı (`site.ts` → `dosya:` alanları). Site haritası ve robots temiz.

**Daha büyüğü:** bu depo GitHub'da **herkese açık** (`nechh42/nechhrobotics_website_3`).
Pozitif kontrol: bilinen açık depo aynı sorguya 200, Eco-Report deposu 404. ZIP'ler
GitHub'dan da iniyordu ve **git geçmişinde duruyor.**

Güvenlik taraması: açık depoda `.env`/anahtar dosyası yok, `.env` geçmişte hiç
commit edilmemiş (aynı sorgu bilinen `vercel.json` üzerinde sonuç verdi).

**Hasan kararı:** depoyu gizle + ZIP'leri kaldır.

| Yapılan | Neden |
|---|---|
| `client/public/urunler/*.zip` (6) silindi | Açık klasördeki her dosya herkese servis edilir |
| `site.ts` → 6 `dosya:` alanı + tipteki alan kaldırıldı | Adresler JS paketine giriyordu |
| `vercel.json` → `/urunler/:dosya*` → `/magaza` (geçici) | Önbellekte/elde kalan eski bağlantılar 404 yerine mağazaya |

Kit artık Eco-Report tarafında, **alıcı firmanın adıyla** üretilip e-postayla gidiyor
(ayrıntı Eco-Report günlüğünde). Sitedeki *"firmanız adına lisanslanmış"* sözü böylece
karşılık buldu.

**Ölçüm:** tsc 0 · build 0 · prerender 90/0 · derlenmiş sitede `/urunler/*.zip` **0** ·
`dist/urunler` yok.

### 🔴 AÇIK — HASAN'IN ADIMI
GitHub → `nechh42/nechhrobotics_website_3` → **Settings** → **Danger Zone** →
**Change visibility → Private**. Yapılana kadar eski ZIP'ler git geçmişinden
indirilebilir. (Vercel gizli depoyla çalışmaya devam eder.)

---

## 13 EYLÜL 2026 (3) — CBAM PAKETLERİ SİPARİŞ FORMUNA BAĞLANDI

Eco-Report'a havale sipariş sistemi eklendi (ayrıntı Eco-Report günlüğünde): referans
kodu + TCMB kuruyla TL + Hasan'a e-posta + "Havale geldi" kapısı + kitin firma adıyla
ekte gitmesi.

**Sitede:** `PaketDetay.tsx` → üç CBAM paketi (`cbam-girisimci-kiti` → PRICE-002,
`cbam-profesyonel-paket` → PRICE-006, `cbam-basvuru-danismanligi` → PRICE-005) artık
**"Sipariş formunu açın"** butonu gösteriyor:
`https://ecoreport.nechhrobotics.com/?view=order&paket=PRICE-…`

- Bu üç sayfada **IBAN gösterilmiyor**: referans kodsuz gelen havale hangi siparişe ait
  olduğu bilinmeden kalırdı. IBAN sipariş formunda, referansla birlikte verilir.
- Uygulama katalogunda olmayan şablon paketleri (KVKK, İSG, GDPR, e-Fatura, YZ) eski
  kutuyu (IBAN + dekont e-postası) kullanmaya devam ediyor.

**Ölçüm:** tsc 0 · build 0 · prerender 90/0. Derlenmiş sayfalarda: üç CBAM sayfasında
form bağlantısı var, "Hesap sahibi" 0, "Dekontu" 0; KVKK sayfasında eski kutu (1/1) yerinde.
Push, uygulamanın canlıda yeni sürümü sunduğu ölçüldükten sonra yapıldı.

### 🔴 13 Eyl — depo gizlenince yayın BLOKLANDI
`03a45d6` Vercel'de: *"Deployment Blocked — commit author did not have contributing access to
the project on Vercel. The Hobby Plan does not support collaboration for private repositories."*
Yazar Hasan'ın kendisiydi (`nechh42 <nechhlab.global@gmail.com>`); fark commit mesajındaki
`Co-Authored-By: Claude` satırı. Push "başarılı" göründü ama site 10 dk boyunca eski kaldı —
canlı sayfa curl ile ölçülerek fark edildi.

**Düzeltme (aynı gün):** co-author tahmini ÇÜRÜDÜ — satırsız commit `7ce5e17` de bloklandı,
panelden Redeploy da işe yaramadı. Kesin sebep ölçülmedi (muhtemelen commit yazarının GitHub
kimliği ile Vercel hesabı `nechh42-1246` eşleşmiyor). **Hasan depoyu yeniden Public yaptı**;
Hobby plan açık depodan yayını bloklamıyor. Depoda sır yok (`.env` hiç commit edilmemiş, ölçüldü);
eski kit ZIP'leri yalnızca git geçmişinde duruyor.

---

## 13 EYLÜL 2026 (4) — DORA TEDARİKÇİ HAZIRLIK KİTİ MAĞAZADA (€499)

**Hasan kararı:** DORA kiti yapılsın, €499 tek seferlik. Kitin kendisi Eco-Report'ta üretiliyor
(ayrıntı Eco-Report günlüğünde; araştırma `KONULAR/DORA-ARASTIRMASI-2026-09.md`).

**Sitede:**
- `site.ts` → `paketler` içine `dora-tedarikci-hazirlik-kiti` (aile "DORA · AB Finans Sektörü", €499,
  sınır: hukuki danışmanlık / sözleşme incelemesi / sertifika değildir).
- `PaketDetay.tsx` → `UYGULAMA_SIPARISI` içine PRICE-008: sayfa IBAN yerine **"Sipariş formunu açın"** gösterir.
- `client/public/sitemap.xml` → yeni ürün adresi eklendi. 🔴 Eklenmeden önce derleme sayfayı **ön-render
  etmiyordu** (90 sayfa, DORA yok) — ön-render listesi site haritasından okunuyor.

**Ölçüm:** tsc 0 · build 0 · prerender **91**/0 · derlenmiş DORA sayfasında €499 var, `paket=PRICE-008` bağlantısı
var, "Hesap sahibi" 0. Push, Eco-Report canlıda PRICE-008'i kabul ettikten SONRA yapıldı (19:30 ölçüldü).

**Kit fiyat koruması:** Eco-Report kit testine `dora-tedarikci-hazirlik-kiti → PRICE-008` eşleşmesi eklendi;
site ve katalog fiyatı ayrışırsa test düşer.

---

## 13 EYLÜL 2026 (5) — ANA SAYFAYA DORA ŞERİDİ

**Hasan:** *"DORA için ana sayfaya bir yer ekle, tanınsın."*

- `Home.tsx` → ürün portföyünün hemen altına `.dora-serit` bölümü: "AB bankasına yazılım mı veriyorsunuz?
  DORA sözleşmesi size de gelir." + kitin ilk 4 içerik satırı + kit sayfasına buton + sınır notu.
- 🔴 **Fiyat, ad, içerik ve sınır elle yazılmadı:** `paketler` içindeki DORA kaydından okunuyor (aynı ürünün iki
  yerde iki fiyat göstermesi daha önce yaşandı). Kayıt silinirse bölüm hiç çizilmez.
- `index.css` → `.dora-serit` (masaüstü iki sütun, 860px altı tek sütun).

**Ölçüm:** tsc 0 · build 0 · prerender 91/0 · ön-render ana sayfada şerit, başlık, €499 ve kit bağlantısı var ·
DORA ve CBAM paket sayfalarındaki form bağlantıları bozulmadı · **gerçek Chrome:** 1440px ve 400px'te şerit
görünüyor, buton metni "DORA Tedarikçi Hazırlık Kiti · €499", yatay taşma yok, konsol hatası 0; iki ekran
görüntüsüne bakıldı.

---

## 14 EYLÜL 2026 — BEŞ ŞABLON PAKETİ SİPARİŞ FORMUNA (✅ CANLIDA)

**Canlıya alındı (Hasan: "push yapabilirsin"):** Eco-Report canlıda PRICE-009…013'ü kabul ettiği ölçüldükten SONRA
`79f63b7` push edildi. Push öncesi: tsc 0 · build 0 · prerender 91/0 · derlenmiş KVKK sayfasında `paket=PRICE-009` 1, "Hesap sahibi" 0.
**Canlı ölçüm (11:49):** kvkk → PRICE-009, isg → PRICE-010, gdpr → PRICE-011, efatura → PRICE-012, yz → PRICE-013,
dora → PRICE-008, cbam-girisimci → PRICE-002; hepsinde "Hesap sahibi" 0.

KVKK, İSG, GDPR, E-Fatura ve YZ paketleri Eco-Report'un havale sipariş sistemine bağlandı (PRICE-009…013;
kit üretimi ve testleri Eco-Report günlüğünde, `GUNLUKLER/GUNLUK-2026-09-14.md` §4).

**Sitede:** `PaketDetay.tsx` → `UYGULAMA_SIPARISI` içine beş slug. Bu sayfalar artık IBAN + "dekontu mailleyin"
yerine **"Sipariş formunu açın"** gösterecek. Fiyatlar değişmedi (`site.ts` tek kaynak; Eco-Report kit testi site
fiyatını katalogla karşılaştırıyor).

**Ölçüm:** tsc 0. **Yapılmadı:** build/prerender, Chrome turu, push.

🔴 **Sıra kuralı (DORA'daki gibi):** bu değişiklik **Eco-Report canlıda PRICE-009…013'ü kabul ettikten SONRA**
push edilir. Önce site giderse beş sayfanın formu canlı uygulamada "bilinmeyen paket" hatası verir.

---

## 16 EYLÜL 2026 — PALETRA SİTEYE EKLENDİ (5. ÜRÜN)

**Hasan:** *"tam olarak uygulama ne yapıyor kısaca anlat, web sitemize koy."*

- `site.ts` → TR + EN `products` listesine **PALETRA** (05 / Kiralama · Ekipman kiralama yönetimi). Anlatılan her
  özellik uygulamada var ve emülatör turunda denendi (imza, sözleşme/iade PDF, WhatsApp hatırlatma, bakım planı,
  rapor, telefonda veri + tek dosya yedek, TR/EN/AR).
- Mağazada **henüz yok** → `stores` boş, "yakında" yazılmadı. Buton iletişim sayfasına gidiyor
  ("PALETRA hakkında bize yazın"); iç bağlantı olduğu için yeni sekme açmıyor, alt bölüm "İşletmenize uyar mı?".
  Mağazaya girince bağlantılar ölçülüp `stores`'a eklenecek.
- `ProductCard` → PALETRA'ya iş makinesi ikonu (aynı "operations" tonundaki TONSORA makası düşüyordu).
- Sayaçlar 04 → 05 (Çözümler, ana sayfa TR/EN); `sitemap.xml` → `/cozumler/paletra`, `/en/solutions/paletra`.

**Ölçüm:** tsc 0 · build 0 · prerender **93/0** · gerçek Chrome: `/cozumler` 1440px'te 5 kart, `/cozumler/paletra`
1440px ve 400px'e bakıldı (400px sağ kesilme TONSORA sayfasında da aynı → başsız Chrome'un en dar pencere sınırı).

---

## 17 EYLÜL 2026 — PALETRA HUKUKİ SAYFALARA EKLENDİ (Play gönderimi öncesi)

Play Console gizlilik politikası ve hesap/veri silme bağlantısı ister; sayfalar PALETRA'yı kapsamıyordu.
- **/gizlilik** → "1.b PALETRA" (sunucu/hesap yok, veri telefonda; yedek/PDF/CSV yalnız kullanıcı paylaşınca çıkar;
  bildirim cihazda; PIN özet olarak; Play Billing tanılama notu; reklam/analitik yok; silme yolları) + İngilizce ve Arapça özet.
  Kapsam cümlesine PALETRA.
- **/sorumluluk** → "2.b PALETRA" (hukuki danışmanlık değil, hesaplar kullanıcı girdisine dayanır/e-fatura değil,
  yedek sorumluluğu kullanıcıda, kiralama ilişkisinin tarafı değiliz).
- **/hesap-sil** → "6.b PALETRA" (hesap yok; tek tek silinebilenler, Tüm verileri sil, kaldırma, abonelik iptali) + İngilizce.
- 🔴 Silme cümlesi uygulama koduyla karşılaştırıldı: **müşteri tek tek silinemiyor, makine arşivleniyor** → metin buna göre
  yazıldı (PALETRA B33 olarak açıldı).

**Ölçüm:** tsc 0 · build 0 · prerender 93/0 · üç sayfanın derlenmiş HTML'inde PALETRA var.

---

## 18 EYLÜL 2026 — GALERİYE MEDYA + 9 ÜRÜN YAZISI (TR+EN) · ✅ CANLIDA

**Hasan:** TANITIM-MATERYALLERI ve Pictures'tan foto/video ekle; HeliaLoop, JuriLoop, Eco-Report için 3'er blog yazısı (TR/EN).

- **Galeri:** 5 video eklendi, web için sıkıştırıldı (95 MB → 13 MB): Eco-Report TR/EN/AR, HeliaLoop fragmanı, HeliaLoop park hikâyesi,
  JuriLoop fragmanı, "Vertical AI systems". Yeni "Uygulama ekranları" bölümü: PALETRA'nın 8 gerçek ekranı + 2 tanıtım görseli (TR/EN).
- 🔴 **Bilerek EKLENMEYENLER:** CNN logolu "McCoy" videosu (marka taklidi) · HeliaLoop "Son Dakika / Bakanlar Kurulu kararı" videosu
  (uydurma resmî karar, "kurgudur" ibaresi yok) · yasaklı iddialı TONSORA görselleri ("Türkiye'nin ilk", SMS, otomatik hatırlatma,
  "1 hafta deneyin", müşteri pazaryeri ekranları) · HeliaLoop/JuriLoop'ta App Store rozeti olan afişler (iOS'ta yoklar) ·
  MHRS karşılaştırmalı HeliaLoop afişi ("57 ülke", "dakikalar içinde randevu") · Eco-Report afişi ("PWA internetsiz çalışır",
  "hiçbir şey kaçmaz", "Volo ton" yazım hatası) · eski isimli logolar (EKİPMAN360, REÇETE360, KİRANET).
- **Blog:** `client/src/lib/urunYazilari.ts` — 9 TR + 9 EN yazı (Eco-Report: 2026/1740, varsayılan değer eki, 50 ton ·
  HeliaLoop: WhatsApp sevk, sevk notu, hasta verisi · JuriLoop: dava yönlendirme, sır saklama, CMK/takvim). `date` taşıyan yazı
  "taşınmış arşiv" damgası yerine tarih + ürün sayfası bağlantısı gösterir. sitemap +18 URL.
- **Ölçüm:** tsc 0 · build 0 · prerender **112/0** · derlenmiş yazı sayfasında tarih ve ürün bağlantısı var.
  **Yapılmadı:** gerçek Chrome turu, push.

**Canlıya alındı (Hasan: "EVET"):** `58f7c59` push edildi. Canlı ölçüm: TR ve EN yazı sayfaları 200, yazıda ürün bağlantısı var · `/galeri` 200 ve "PALETRA, telefonda" bölümü görünüyor · video ve ekran dosyaları 200.

### 18 Eyl (öğleden sonra) — PALETRA Play rozeti + iki kurgu haber videosu
- **Hasan:** "mağaza rozetini ekle, zaten incelemede · CNN logosunu çıkar". PALETRA `stores.play` eklendi (TR+EN).
  ⚠️ Bağlantı Play onayına kadar **404** (15:5x ölçüldü). App Store'a gönderilmedi → rozet yok.
- **İki video eklendi**, ikisinin de tepesinde baştan sona "KURGUSAL REKLAM FİLMİDİR · GERÇEK HABER DEĞİLDİR" şeridi:
  HeliaLoop "Son dakika" · Nechh "Yaptırım" (McCoy). McCoy videosunda CNN logoları 22,5–39,3 sn arası bulanıklaştırıldı
  (adam net, arka plan bulanık; 25–28 sn arası boyun yanındaki logo için ek yama). Tam boy karelerde logo okunmuyor — ölçüldü.
- 🟡 TikTok'un en çok izlenen iki TONSORA videosu (30 bin · 9,4 bin) **eklenmedi**: "Randevu için arama, TONSORA'dan al" ve
  "uygulamayı indir, yüzlerce salon, randevunu al" — müşteri tarafı kapalıyken ana vaat yapılıyor (TONSORA-OZELLIKLER.md reklam kuralı). Hasan'a soruldu.
- **Hasan: "EKLE".** İki TONSORA videosu galeriye (TikTok 30 bin + 9,4 bin): "Güzelliğiniz için" · "Randevu için arama".
  Not: müşteri randevusu uygulamada çalışıyor (1.2.0'dan beri); salon görünürlüğü varsayılan "gizli", salon "herkes" seçerse aramada çıkar.

---

## 3 EKİM 2026 — YOUTUBE KANALI BAŞLANGIÇ · ⬜ KURULUM BEKLİYOR

**Hasan:** "nechhrobotics.com için YouTube kanalı kuracağız, yöneticisi sen olacaksın."

- Rol netleştirildi: strateji/senaryo/SEO/takvim → Claude; giriş/oluşturma/yükleme → Hasan (hesaba girilmez).
- Kanal yönü (3 soru onaylandı): **ürün vitrini + demo**, **faceless (ekran+seslendirme)**, **TR seslendirme + EN altyazı**.
- `YOUTUBE/00-KANAL-PLANI.md`: kimlik + **uyumluluk anayasası** (web galerisi kurallarından türetildi: marka taklidi yok, uydurma haber "KURGUSAL" şeritsiz yok, yasaklı iddialar yok, iOS'ta olmayana App Store rozeti yok, TONSORA müşteri vaadi sınırlı) + içerik sütunları + ilk 5 video sırası.
- `YOUTUBE/01-KURULUM-ADIMLARI.md`: 5 adımlık elle kurulum, kanal açıklaması TR+EN ve anahtar kelimeler yapıştırmaya hazır.
- **Sıradaki:** kimlik onayı → Hasan kanalı oluşturur (Adım 1) → PALETRA ilk demo senaryosu.
- **Yapılmadı:** kanal fiziksel olarak açılmadı, hiçbir video yok.

### 3 Eki (devam) — Kanal açıldı + SOSYAL-MEDYA klasör düzeni
- Hasan: "kanal açıldı". YouTube kanalı fiziksel olarak oluşturuldu.
- Hasan isteği: aradığını bulamıyor → tüm sosyal medya tek düzene alındı.
- Proje kökünde **`SOSYAL-MEDYA/`** kuruldu: `YOUTUBE / TIKTOK / INSTAGRAM / X / LINKEDIN / 00-ORTAK`.
  Her platform aynı iç yapı: `PLAN.md · senaryolar/ · gorseller/ · hazir-videolar/ · yayinlandi/`.
- YouTube dosyaları taşındı: `YOUTUBE/PLAN.md` + `YOUTUBE/KURULUM-ADIMLARI.md`.
- Uyumluluk anayasası ortak dosyaya alındı: `00-ORTAK/UYUMLULUK-ANAYASASI.md` (tüm platformlar okur).
- `SOSYAL-MEDYA/README.md`: "ne nerede" haritası.
- **Sıradaki:** Hasan handle `@nechhrobotics` alır (Adım 2) → PALETRA senaryosu.

### 3 Eki (devam) — Banner + site sosyal link + ilk video kararı
- Handle `@nechhrobotics` alındı; ad/logo/açıklama girildi (Hasan ekran doğrulaması).
- **Banner üretildi:** `SOSYAL-MEDYA/YOUTUBE/gorseller/banner-2560x1440.png` — marka kırmızısı #e60012, logo+alt başlık+ürün adları+site, YouTube güvenli alanına (1546×423) göre. Playwright ile render (ilk denemede viewport sol-üst çeyrek kapmış, resize sonrası düzeldi).
- **Web sitesi:** footer iletişim sütununa YouTube linki eklendi (`SiteShell.tsx`, TR+EN ortak). Şu an sitede yalnız LinkedIn+YouTube gerçek. ⬜ TikTok/Instagram/X gerçek adresleri Hasan'dan beklenecek (sahte link yok).
- **İlk video kararı (Hasan):** mevcut `nechhrobotics -tanıtım videosu.mp4` (25 MB) ilk video + sabitlenecek.
- **Yapılmadı:** banner YouTube'a yüklenmedi, video yüklenmedi, site build/push yapılmadı.

### 3 Eki (devam) — Tüm sosyal adresler siteye (gerçek hesaplar) + JSON-LD
- Hasan gerçek hesapları verdi: TikTok @nechhrobotics, Instagram /nechhrobotics, X /nechhrobotics (+ YouTube, LinkedIn mevcut).
- Instagram URL'inden kişisel `?stkn=...&utm_source=qr` QR takip parametreleri **temizlendi**, siteye sade adres kondu.
- **Footer** (`SiteShell.tsx`, TR+EN ortak): 5 sosyal link (LinkedIn, YouTube, Instagram, TikTok, X) + e-posta.
- **İletişim sayfaları**: TR `Contact.tsx` + EN `EnglishPages.tsx`'e "Sosyal medya / Social media" bloğu (04) eklendi.
- **SEO:** `index.html`'e Organization **JSON-LD** (`sameAs` 5 profil + logo + e-posta) eklendi — önceden hiç yapısal veri yoktu.
- **Ölçüm:** tsc 0 · build 0 · prerender **112/0** · dist/index.html'de sameAs ve 4 yeni sosyal (footer+JSON-LD, 2'şer) · dist/en/contact'ta "Social media" + tiktok.
- **Yapılmadı:** canlıya **push edilmedi** (Hasan onayı/mağaza yükleme durumuna göre). Kanal yayında; tanıtım videosu henüz yüklenmedi.

### 3 Eki (devam) — CANLIDA ✅
- Push edildi (`ab17750..efaf1b7`), Hasan "push yapabilirsin" dedi.
- **Canlı ölçüm:** `nechhrobotics.com` → 308 → `www.nechhrobotics.com` 200. Footer+JSON-LD'de 5 sosyal (YouTube/Instagram/TikTok/X 2'şer + LinkedIn 2 + sameAs 1).
- Not: curl -L gerekti (kök alan www'ye 308 yönlendiriyor); -L'siz ölçüm yanıltır.
- YouTube: tanıtım videosu yüklendi; Hasan'a öne çıkan video (Özelleştirme→Düzen→Video spotlight) + sabit yorum adımları verildi.

## 🗓️ 4 EKİM 2026 — soft-404 düzeltmesi (SEO)

**Sorun** (Eco-Report kontrol sisteminin ölçümünden geldi): olmayan yollar **HTTP 200** dönüyor ve
`/index.html` servis edildiği için **anasayfa canonical'ını** basıyordu. Çöp adresler (eski
bağlantılar, tarayıcı denemeleri, `/wp-admin` gibi taramalar) anasayfanın kopyası olarak dizine
girebilirdi.

**Düzeltme iki aşamada yapıldı ve her aşama canlıda ölçüldü:**

1. `vercel.json`'daki catch-all rewrite (`/(.*) → /index.html`) **kaldırıldı**; yerine sekiz
   **dinamik rota ailesi** yazıldı. Statik rotalar prerender ile gerçek dosya olduğundan dosya
   sistemi onları servis ediyor; eşleşmeyen yol artık **gerçek 404** alıyor.
   `prerender` ayrıca `dist/404.html` üretiyor: **canonical yok, robots noindex**.
   NotFound sayfası da `noindex` (canonical siliniyor).
2. Canlı ölçümde **kalan açık** görüldü: dinamik ailelerde (`/blog/olmayan-yazi`) 200 dönüyor ve
   fallback `/index.html` olduğu için yine anasayfa canonical'ı basılıyordu. Dinamik aileleri
   tamamen kaldırmak **eski makale adreslerini kırardı** (kodda sitemap'te olmayan 4 eski slug
   var, `LegacyArticlePage`). Bu yüzden fallback **`/spa.html`** yapıldı: kök boş, **canonical yok,
   robots noindex**. Geçerli bir eski makale açıldığında istemci kendi canonical'ını yazıyor ve
   noindex'i kaldırıyor.

**Yol boyunca bulunan iki ayrı kusur:**
- 🔴 `/en/gallery` menüde bağlıydı ama **sitemap'te yoktu** — hem SEO kusuru hem de catch-all
  kaldırılınca 404 riski. Sitemap'e eklendi (**113 adres**).
- 🔴 `prerender.mjs` şablonu `dist/index.html`'den okuyup aynı dosyanın üzerine yazıyordu;
  `npm run prerender` tek başına ikinci kez koşulunca içerik iki kez gömülüyordu. Artık şablonun
  temiz olduğu doğrulanıyor, değilse script **duruyor**.

**Yeni ölçüm aracı:** `scripts/rota-kontrol.mjs` — Vercel'in çözümleme sırasını (redirects →
filesystem → rewrites → 404) yerelde taklit eder; **43 rota** ve **113 sitemap adresinin** bir
sayfaya düştüğünü, olmayan yolların 404 aldığını, `404.html` ve `spa.html`'in canonical taşımadığını
/ noindex taşıdığını ölçer.

**Canlı ölçüm (son durum):** `/olmayan-sayfa` → **404** · `/projeler` → **404** · 404 sayfası
noindex, canonical yok · `/blog/olmayan-yazi-xyz` → 200 ama **canonical yok, noindex var** ·
gerçek sayfalar (13 örnek + `/en/gallery` + 4 dinamik sayfa) → **200 ve kendi canonical'ları**.
Kontrol koşusu: **9 kalem, 0 blok hata, 0 uyarı.**

## 🗓️ 4 EKİM 2026 (ikinci iş) — Eco-Report'un sekiz modülü sitede

**Sorun:** ürün canlıda **sekiz mevzuat modülü** taşıyor (CBAM, EUDR, AI Act, DPP, CSRD/ESRS,
NIS2, CRA, KVKK+GDPR) ama site hâlâ yalnızca *"CBAM asistanı"* diyordu — yapılan iş görünmüyordu.

**Eklendi:** `Product` tipine opsiyonel `modules` alanı (ad · dayanak · ne yaptığı); TR ve EN
Eco-Report kayıtlarına sekiz modül; `ProductDetail` ve `EnglishProductDetail`'e **mevzuat modülleri
/ regulation modules** bölümü; `index.css`'e `.product-modules` (masaüstü iki kolon, telefonda tek
kolon). Yeni modül canlıya alınınca **bu listeye yazılmazsa sitede görünmez**.

🔴 **Metin ilkesi:** site ürünü olduğundan fazla göstermez. Bölüm başlığının altında açıkça yazılı:
*"Her modül kararını resmî metne dayandırır; cevaplanmayan soruyu tahmin etmez. Hazırlık taslağı
üretir, hukuki görüş vermez."* **Fiyat uydurulmadı** — modüller uygulamanın içinde, ücretli kitler
ayrı mağaza paketleri.

**Ölçümler:** `tsc` 0 · `build` 0 · prerender 113 sayfa + `spa.html` + `404.html` · rota kontrolü
PASS · gerçek Chrome (yerel `dist`): 8 kart + 8 dayanak etiketi, masaüstü **iki kolon (491,7 px)**,
telefon **tek kolon**, iki genişlikte de yatay taşma yok, konsol temiz, EN sayfasında da 8 modül.
**Canlı:** TR ve EN sayfalarında **8 modül kartı**, sınır cümleleri yerinde, canonical'lar doğru.
Modüller **prerender edilmiş HTML'de** — JS çalıştırmayan tarayıcı da görüyor.

**Ölçüm hatam:** ilk Chrome turunda "masaüstü iki kolon değil" çıktı; kutu konumlarını
karşılaştırıyordum. Hesaplanan stile bakınca grid'in doğru olduğu görüldü (`491.7px 491.7px`).
Düzen bozuk değildi, **ölçüm yanlıştı** — kayda geçiyor.

Kontrol sistemine iki kalem: `WEB-ECO-MODULLER-001` ve `WEB-ECO-MODULLER-EN-001` (ikisi de **blok**)
— sekiz modülün ve sınır cümlesinin canlıda kalmasını zorunlu kılar.

### Modül kartlarına eylem yolu (aynı gün)

Ziyaretçi sekiz modülü görüyordu ama **ne yapacağı** yazmıyordu. Her kart artık bir eylem taşıyor:

| Modül | Eylem |
|---|---|
| CBAM | **CBAM Girişimci Kiti · €299** → `/magaza/cbam-girisimci-kiti` |
| KVKK + GDPR | **KVKK Şablon Paketi · €44** → `/magaza/kvkk-sablon-paketi` |
| EUDR · AI Act · DPP · CSRD · NIS2 · CRA | **Uygulamada aç** → ecoreport.nechhrobotics.com |

🔴 **Fiyat uydurulmadı ve "yakında paket" yazılmadı.** Yalnızca gerçekten var olan paketlere
bağlanıldı; kiti olmayan modül ziyaretçiyi uygulamadaki **ücretsiz hazırlık ekranına** götürüyor.
Canlı ölçüm: site fiyatları uygulamanın canlı kataloğuyla **aynı** (PRICE-002 €299, PRICE-009 €44),
iki mağaza bağlantısı da **200**.

**Kalıcı ölçüm:** `rota-kontrol.mjs` artık **üretilen tüm sayfalardaki iç bağlantıları** çözümlüyor
(115 sayfa) ve çözümlenemeyen bağlantıda **düşüyor** — yanlış bir paket slug'ı ya da herhangi bir ölü
iç bağlantı derleme kontrolünde yakalanır. Kontrol manifestosuna `WEB-ECO-EYLEM-001` (blok) eklendi:
eylem bağlantıları, doğru fiyatlar ve "yakında" yazmama kuralı canlıda korunur.

### Anasayfaya uyum şeridi (aynı gün)

Modül bölümü yalnızca ürün detay sayfasındaydı; anasayfaya gelen ziyaretçi ürünün sekiz mevzuatı
kapsadığını görmüyordu. Mevcut `dora-serit` deseniyle aynı dili konuşan **uyum şeridi** eklendi:
modül adı + resmî dayanak, iki eylem (**Modülleri incele** → `/cozumler/eco-report`, **Uygulamayı aç**
→ ecoreport.nechhrobotics.com) ve sınır cümlesi. İngilizce anasayfada da aynısı.

🔴 **Tek kaynak:** şerit listesi kopyalanmadı — `products`/`englishProducts` içindeki eco-report
kaydının `modules` alanından okunuyor. Yeni modül `site.ts`'e eklendiğinde anasayfa kendiliğinden
güncellenir; ikinci bir liste bakımı yok.

**Yol boyunca iki kusur yakalandı:**
1. Şerit ilk yamada DORA bandının **koşullu bloğunun içine** düştü (JSX "tek ebeveyn" hatası) —
   `tsc` yakaladı, bloktan dışarı taşındı.
2. 🔴 **Telefonda iki kolon kalıyordu**: bu bölümün **temel** kuralları CSS'te medya
   sorgularından **sonra** tanımlı olduğu için telefon kuralı eziliyordu. Telefon kuralları dosyanın
   **sonuna** alındı. **Gerçek Chrome testi bunu canlıya çıkmadan yakaladı.**

**Ölçümler:** `tsc` 0 · `build` 0 · rota kontrolü PASS · gerçek Chrome: TR ve EN anasayfada
**8 modül satırı**, masaüstü iki kolon, telefon **tek kolon**, iki genişlikte taşma yok, konsol temiz.
**Canlı:** iki dilde 8 satır, eylem bağlantıları doğru hedeflere gidiyor, sınır cümleleri yerinde.
Kontrol manifestosuna `WEB-ANASAYFA-SERIT-001` ve `WEB-ANASAYFA-SERIT-EN-001` (ikisi de **blok**).

**Ölçüm dersi (üçüncü kez):** kabuktan boru hattıyla Türkçe dizi araması yanlış "yok" veriyor
(`taslak` ≠ `taslağı`, kodlama farkı). Doğrusu: yanıtı **dosyaya yazıp** oradan okumak.

#### 🔴 Kontrol kalemi yazarken yapılan hata (ve kalıcı kural)

İki yeni kontrol kalemi ilk koşuda **blok hata** verdi. İnceleme: **sitede kusur yok**, beklenen
işaretler gerçek metinde yoktu.
- TR'de `"8 MEVZUAT MODÜLÜ"` bitişik geçmiyor: React sunucu tarafında sayıyı **ayrı metin düğümü**
  olarak yazıyor (`AB UYUMU · <!-- -->8<!-- --> MEVZUAT MODÜLÜ`).
- EN'de cümle `"not legal advice"` değil, *"...an official declaration or legal advice."*

**Kalıcı kural:** bir `bekle` işareti manifestoya yazılmadan önce **canlı yanıtta var olduğu
ölçülür**. Bu, 2 Ekim'deki `/projeler` yanlış alarmının aynı sınıfı: ölçüm aracının kendisi de
ölçülmeli. Düzeltmeden sonra: **14 kalem, 0 blok hata, 0 uyarı.**

---

## 4 Ekim 2026 — mağazaya yedinci dijital paket: CRA Üretici Hazırlık Kiti (€349)

Eco-Report'un sekiz mevzuat modülünden **CRA** artık ücretli bir kite bağlı.
Ürün sayfasındaki CRA kartı, "Uygulamada aç" yerine **paket sayfasına** gidiyor
(`/magaza/cra-uretici-hazirlik-kiti`), fiyatıyla birlikte.

**Neden CRA'dan başlandı:** md. 14 bildirim yükümlülüğü **11 Eylül 2026'dan beri
yürürlükte** — tahmin değil, tüzüğün kendi takvimi. Kitle de bizim ulaşabildiğimiz
kitle: AB'ye yazılım satan üretici.

🔴 **Fiyat tek kaynaktan**: müşterinin gördüğü fiyat `site.ts` içindedir; Eco-Report
backend'i ondan sapamaz (`check_kit_fiyati_tum_yuzeylerde_ayni`, para birimi dahil).
Mağaza bağlantısı elle değil, altı dosyayı birlikte yazan bir script ile yapıldı.

🔴 **Sitemap şart**: prerender rotaları `sitemap.xml`'den okunur. Paket sitemap'e
yazılmasa sayfa **prerender edilmez** ve yumuşak 404'e düşerdi (12 Ağu'daki
`/en/gallery` ile aynı sınıf hata). Sitemap kaydı yamanın parçası.

Ölçüm: `tsc` 0 · `build` 0 · prerender · `rota-kontrol.mjs` PASS ·
Eco-Report kit takımı **19 kontrol, çıkış 0**.

---

## 4 Ekim 2026 (ikinci iş) — arama tarafı: CRA içeriği + mevzuat tutarlılık bekçisi

### Önce ölçüm: boşluk nerede?
"Blog yazalım" demeden önce sitede ne olduğuna bakıldı. **48 yazı zaten var.**
Modül başına sayım (TR+EN birlikte):

| Modül | Yazı | Modül | Yazı |
|---|---|---|---|
| CBAM | 16 | NIS2 | 6 |
| EUDR | 6 | DORA | 6 |
| KVKK | 2 | GDPR | 2 |
| **AI Act** | **0** | **DPP** | **0** |
| **CSRD** | **0** | **CRA** | **0** |

Yani eksik olan blog değil, **dört modülün tamamen sessiz olması**. Sıraya CRA'dan
başlandı: tek yürürlükteki takvimi olan modül (md. 14 → 11 Eylül 2026) ve artık
ücretli kiti olan modül (€349).

### Eklenen: 2 TR + 2 EN yazı
- *Siber Dayanıklılık Tüzüğü (CRA) Nedir? AB'ye Yazılım Satan Üretici Kapsamda mı?*
- *CRA Madde 14: 24/72 Saatlik Bildirim Yükümlülüğü 11 Eylül 2026'dan Beri Yürürlükte*
- İkisinin İngilizce karşılıkları.

🔴 **Yazılardaki hiçbir tarih/sayı elle yazılmadı.** Metinler, modülün resmî metinden
ayrıştırdığı veriden (`cra_2024_2847.json`) üreten bir script ile yazıldı; beklenen
değerler tutmazsa script **durur**. Üretimde kullanılan değerler: md.14 **2026-09-11**,
genel **2027-12-11**, **24/72 saat**, **14 gün**, destek **5 yıl**, güncelleme **10 yıl**,
ekler **13/8/8**, sınıflar **19+4+3**.

### 🔴 Asıl kalıcı iş: yazı eskirse makine söyleyecek
Blog yazısı statik metindir. AB bir tarihi değiştirirse mevzuat bekçisi modülü
güncelletir ama **sitedeki yazı eski sayıyla ayakta kalır ve kimse fark etmez.**
Uyum konusunda güven satan bir şirket için yanlış tarih kabul edilemez.

`Nechh-Eco-Report-App/scripts/blog_mevzuat_tutarlilik.py` yazıdaki **12 sayıyı** resmî
veriyle karşılaştırır; sapma varsa çıkış kodu 1. Kontrol sistemine `ECO-BLOG-MEVZUAT-001`
olarak **blok** şiddetiyle bağlandı.

Kontrol kör kalmasın diye: yazı silinirse "sapma yok" demek yerine **çıkış 2** verir.
Kırma testi **4/4**: md.14 tarihi, erken uyarı saati, destek süresi ve ek uzunluğu
tek tek bozuldu, dördünde de yakalandı; veri sha256 ile geri yüklendi.

### Ölçümler
`tsc` 0 · `build` 0 · prerender **118 sayfa** (114'ten +4) · `rota-kontrol.mjs` PASS
(157 çözümleme, 120 sayfa iç bağlantı) · üretilen sayfada kendi canonical'ı var,
`noindex` yok, bütün sayılar yerinde.

### Açık kalan
AI Act, DPP ve CSRD hâlâ **sıfır içerik**. Sıra onlarda.

---

## 4 Ekim 2026 (üçüncü iş) — sessiz dört modülün üçü kapandı: AI Act, DPP, CSRD

CRA'dan sonra kalan üç modülün de içeriği yazıldı: **3 TR + 3 EN**. Böylece sekiz
modülün hepsinin sitede en az bir yazısı var.

| Modül | Yazının açısı |
|---|---|
| **AI Act** | Dijital Omnibus yüksek riski **2 Ara 2027**'ye erteledi — ama madde 5'e eklenen **iki yeni yasak 2 Ara 2026**'da başlıyor. "Ertelendi" haberi yarım. |
| **DPP** | ESPR **hiçbir ürün için** pasaportu doğrudan zorunlu kılmıyor; zorunluluk ürün grubu delege tüzüğüyle geliyor. "DPP zorunlu oldu" diyen satıcıya sorulacak soru: hangi delege tüzük? |
| **CSRD** | Omnibus I eşikleri daralttı: **450 milyon € VE 1.000 çalışan** (ikisi birden). Borsaya kote KOBİ yükümlülüğü **silindi**. Eşiğin altındaki tedarikçiye değer zinciri koruması var. |

🔴 Yine hiçbir sayı elle yazılmadı; hepsi resmî veriden üretildi ve beklenen değerler
tutmazsa üretim durur. Kullanılan değerler: AI Act genel **2026-08-02**, yeni yasak
**2026-12-02**, Ek III **2027-12-02**, yasak **10**, alan **8**, Ek IV **9** ·
DPP kayıt **2026-07-19**, Ek III **12** unsur, Bölüm III **7** madde ·
CSRD **450.000.000 €**, **1.000** çalışan, değer zinciri tavanı **1.000**, ESRS **12**.

Tutarlılık bekçisi (`ECO-BLOG-MEVZUAT-001`) **12 → 24 kaleme** çıkarıldı ve artık
dört modülü birden kapsıyor. Kör kalmama kontrolü de genişledi: dört modülün dördünün
de yazısı sitede duruyor mu diye bakıyor, biri silinmişse "sapma yok" demek yerine
**çıkış 2** veriyor. Kırma testi **5/5**.

Ölçüm: `tsc` 0 · `build` 0 · prerender **124 sayfa** (118'den +6) · `rota-kontrol.mjs`
PASS (163 çözümleme, 126 sayfa iç bağlantı).

### Sekiz modülün içerik durumu (4 Eki 2026, TR+EN birlikte)
CBAM 16 · EUDR 6 · NIS2 6 · DORA 6 · **CRA 4** · KVKK 2 · GDPR 2 ·
**AI Act 2 · DPP 2 · CSRD 2** — sıfır içerikli modül **kalmadı**.

---

## 4 Ekim 2026 (üçüncü iş) — mağazada sekiz kit · bir kontrol kalemi eskidi

Eco-Report'un sekiz mevzuat modülünün **sekizinin de** artık ücretli bir kiti var ve
ürün sayfasındaki sekiz modül kartının **sekizi de** bir paket sayfasına bağlanıyor.

| Modül | Paket | Fiyat |
|---|---|---|
| CBAM | Girişimci Kiti | €299 |
| CRA · NIS2 · AI Act · CSRD · EUDR · DPP | hazırlık kitleri | €349 |
| KVKK + GDPR | şablon paketi | €44 |

### 🔴 Kontrol yanlış alarm verdi — site kusurlu değildi
`WEB-ECO-EYLEM-001` **blok hata** verdi: beklediği `Uygulamada aç` ifadesi sayfada yoktu.
Sebep: o ifade, **kiti olmayan** modüllerin yedek bağlantısıydı. Sekizinin de kiti olunca
yedek bağlantı hiç kalmadı — yani ürün **iyileştiği için** kontrol kırıldı.

Düzeltme: kalem artık sekiz paket bağlantısını ve fiyatları arıyor. On işaretin onu da
manifestoya yazılmadan **önce canlı yanıtta ölçüldü** (2 Ekim'de yazdığımız kural).

*Ders: bir kontrol kalemi, ürünün bugünkü hâlini değil, yazıldığı günkü hâlini
doğrular. Ürün ilerledikçe kalem de ilerletilir; "blok hata" her zaman kusur demek
değildir — önce hangisinin eskidiğine bakılır.*

Ölçüm: ürün sayfasında 8 modül kartı · 8 paket bağlantısı · "Uygulamada aç" **0** ·
€349 altı kez. Kontrol sistemi: **0 blok hata, 0 uyarı**.

---

## 13 Ekim 2026 — Search Console sahiplik doğrulaması düşmüştü, dosya geri kondu

Hasan Google'da CBAM / DORA / EUDR aradı, çıkmadık; Search Console'u açınca
`https://www.nechhrobotics.com/` için **"Sahipliği doğrulayın"** penceresi geldi,
DOĞRULA'ya bastı → *doğrulanamadı*.

**Ölçüm:** `/google2d51c4310f473ece.html` → **404**. Ana sayfada doğrulama meta
etiketi yok, DNS'te TXT kaydı yok. Dosya depo geçmişinde de hiç yok — site bu
depoya (`nechhrobotics_website_3`) taşınırken gelmemiş.

**Yapılan:** `client/public/google2d51c4310f473ece.html` eklendi (`3664f20`),
push sonrası canlı ölçüldü → **200**, gövde doğru.

**Bilinmesi gereken:** doğrulamanın düşmesi siteyi Google dizininden ÇIKARMAZ;
yalnızca paneldeki veriye erişimi kapatır. Sıralama sorununun sebebi bu değil
(bkz. `KONULAR/SEO-VE-INDEKSLEME.md`, 13 Ekim bölümü).

🔴 **Bu dosya silinmez.** Depo/yapı değişirse `client/public/` altında kalmalı.

- [x] Hasan DOĞRULA'ya bastı, doğrulama geçti (13 Eki)
- [ ] Doğrulanınca: Performans → Sorgular (son 3 ay) verisi alınacak

---

## 13 Ekim 2026 (ikinci iş) — arama tarafı: SKDM terimi, başlıklar, DORA, 2 yeni yazı

### Ölçüm neydi
Search Console → Performans, son 3 ay: Türkçe sorgularda 2. sayfa (`dora nedir`
**11,0** · `operasyonel dayanıklılık` **20,6**), İngilizce sorgularda 7.–9. sayfa
(61–84). İlk 10 sorguda tek bir Türkçe CBAM sorgusu yok. Sebep arandı: sitede
**"SKDM" kelimesi 0 kez geçiyordu** — Türkiye'de bakanlık ve basın CBAM'a SKDM diyor.
Ürün sayfasının başlığı da anahtar kelimesizdi: `Nechh Eco-Report | Nechh Robotics`.

### Yapılan (`2eb5307`)
| Ne | Nerede |
|---|---|
| SKDM / Sınırda Karbon Düzenleme Mekanizması terimi | 9 Türkçe CBAM yazısı, 3 mağaza sayfası, Eco-Report sayfası |
| Aranabilir sayfa başlığı | `Product.seoTitle`, `Paket.seoBaslik`, `Hizmet.seoBaslik` (görünen ad DEĞİŞMEDİ) |
| Baştan yazıldı | `blog-cbam-2026-tam-rehber` (380 → 688 kelime) |
| Derinleştirildi | `blog-dora-nedir-…` (440 → 771 kelime, md. 28–30) |
| Yeni yazı | `blog-skdm-cbam-raporu-nasil-hazirlanir-ihracatci-icin-adim-adim` |
| Yeni yazı | `blog-dora-turk-yazilim-firmasini-baglar-mi-ab-bankasina-hizmet-veren-tedarikci` |
| Hata düzeltmesi | Yazılardaki `**kalın**` işaretleri canlıda **yıldız olarak** görünüyordu (ölçüldü) → `kalinla()` |

🔴 **Yazılardaki hiçbir tarih/sayı ezberden yazılmadı.** CBAM olguları
`Nechh-Eco-Report-App/SAHA-KITAPCIGI.md` §3–4'ten, DORA madde atıfları
`scripts/dora_kiti_uret.py` içindeki resmî metin özetinden alındı. Önce
`mevzuat_bekcisi.py` koşuldu: 20 dayanak, yeni değiştirici işlem yok.

**Bilerek yapılmayan:**
- "SKDM nedir" diye AYRI yazı açılmadı — mevcut "CBAM Nedir?" ile aynı arama niyeti,
  ikisi birbirini yerdi. Mevcut yazının başlığı `SKDM (CBAM) Nedir? …` yapıldı.
- Yalnızca terim eklenen 5 eski yazıya `date` KONMADI: içerikleri baştan
  doğrulanmadı, "güncellik kontrolü gerekir" damgası yerinde kalmalı.
- İngilizce yazılara dokunulmadı (7.–9. sayfa; yakın olan taraf Türkçe).

### Ölçümler
`tsc` 0 · `build` 0 · prerender **131 sayfa / 0 hata** (129'dan +2) · `rota-kontrol` PASS ·
blog mevzuat tutarlılığı PASS (29 kalem) · canlıda 7 sayfa: HTTP 200, kendi canonical'ı,
`noindex` yok, SKDM yerinde · kontrol sistemi **19/19 OK**.

Üç yeni kontrol kalemi: `WEB-SKDM-BASLIK-001`, `WEB-SKDM-YAZI-001`, `WEB-GSC-DOGRULAMA-001`.

### Açık kalan — görülmeden "oldu" denmez
- [x] Hasan: Search Console → Site Haritaları → sitemap yeniden gönderildi (13 Eki)
- [ ] Hasan: URL denetimi → 2 yeni yazı + Eco-Report sayfası için "Dizine eklenmeyi iste"
- [ ] **~10 Kasım 2026:** Performans → Sorgular yeniden alınacak. Bakılacak: Türkçe
      "skdm" sorguları listeye girdi mi, `dora nedir` 11,0'dan yukarı çıktı mı.
- [x] (13 Eki, aşağıda kapandı) `CBAM Girişimci Kiti` özeti "Authorised Declarant
      başvurusunu kendiniz yapın" diyor; oysa beyancı AB'deki ithalatçıdır, Türk
      ihracatçı değil (SAHA-KITAPCIGI §3). Kitin kime satıldığı Hasan kararı.
- [ ] `blog-cbam-gomulu-emisyon-…` yazısı yöntem için hâlâ geçiş dönemi tüzüğünü
      (2023/1773) gösteriyor; kesin dönem dayanağı 2025/2547. Doğrulanıp düzeltilecek.

---

## 13 Ekim 2026 (üçüncü iş) — CBAM Girişimci Kiti tanıtımı kitin gerçek içeriğine hizalandı

Hasan: *"Bilmediğim bir şeye karar veremem, sana bırakıyorum."*

**Sorun:** mağaza sayfası *"Authorised Declarant başvurusunu kendiniz yapın"* diyor ve
içerikte *"Gerçek Türk çelik ithalatçısı simülasyonu"* sayıyordu. Oysa yetkili beyancı
başvurusunu **AB'deki ithalatçı** yapar; Türk ihracatçı yapamaz.

**Önce kitin kendisine bakıldı** (`Nechh-Eco-Report-App/scripts/urun_kiti_uret.py`):
kit DOĞRU. Rehberinin ilk bölümü "başvuruyu KİM yapar?" diye sorup Türk üreticinin
başvuran taraf olmadığını söylüyor; altı adımı kapsam, sınır, veri toplama, hesap,
varsayılan/gerçek veri ve doğrulama. Yani **ürün doğru, vitrin yanlıştı.**

**Yapılan:** özet ve içerik listesi kitin ürettiği 6 dosyaya göre yeniden yazıldı.
Fiyat (€299), ad ve adres değişmedi. Kitin kendisine dokunulmadı.

Ölçüm: `tsc` 0 · `build` 0 · prerender 131/0 · `rota-kontrol` PASS · eski cümle
derlenmiş mağaza sayfalarında 0 kez.

**Açık kalan (Hasan'a soruldu):** `CBAM Başvuru Danışmanlığı` (€2.500) "CBAM Registry
başvurusu, onaya kadar takip" vaat ediyor. Bu başvuru da yalnızca AB'deki ithalatçı
adına yapılabilir; hizmetin kime ve nasıl verildiği netleşmeden metin değiştirilmedi.

---

## 13 Ekim 2026 (dördüncü iş) — CBAM danışmanlık hizmetinin tarifi düzeltildi (Hasan onayı: "evet")

**Sorun:** €2.500'lük hizmet *"Başvuruyu bize bırakın: CBAM Registry (AMM) başvurusu,
RFI yönetimi, onaya kadar takip"* vaat ediyordu. Yetkili beyancı başvurusunu yalnızca
AB'deki ithalatçı yapabilir; hizmeti alan Türk ihracatçı adına yapılacak başvuru yok.

**Yapılan (yalnızca site metni):**
- Ad: `CBAM Başvuru Danışmanlığı` → **`CBAM Danışmanlığı: Veri ve Dosya Hazırlığı`**
- Özet ve sınır cümlesi `SAHA-KITAPCIGI.md` §4'teki tarife hizalandı ("verilerinizi
  birlikte toplayıp dosyayı birlikte hazırlıyoruz; saha ölçümü ve denetim yapmıyoruz").
- `/hizmetler` ve `/en/services` sayfalarındaki "Authorised Declarant" kartı da düzeltildi.
- **Değişmeyen:** adres (`/magaza/cbam-basvuru-danismanligi`), sipariş kodu `PRICE-005`, fiyat €2.500.

Ölçüm: `tsc` 0 · `build` 0 · prerender 131/0 · `rota-kontrol` PASS · derlenmiş sayfalarda
"Authorised Declarant" / "Registry (AMM)" **0 kez**.

🔴 **Yapılamayan:** `Nechh-Eco-Report-App/tests/run_kit_checks.py` bu makinede koşmadı
(`reportlab` kurulu değil — 3.10, 3.11 ve varsayılan Python denendi). Kontrolün baktığı
adres↔kod eşleşmesi değişmedi, ama "geçti" denemez.

**Açık kalan:** Eco-Report uygulamasında PRICE-005'in adı hâlâ eski
(`pricing_model.py`: "CBAM Başvuru Danışmanlığı", `checkout.py`: "Full Representation
Consulting"). O depoda başka bir oturumun kaydedilmemiş değişiklikleri var
(`db.py`, günlük); karışmasın diye dokunulmadı. Sipariş formunda müşteri eski adı görebilir.

### 🔴 13 Eki 14:45 — `573a3ce` (danışmanlık metni) CANLIYA ÇIKMADI
Push'tan ~15 dakika sonra ölçüm: canlı sayfa hâlâ eski metni veriyor
(`Last-Modified: 11:06:52 GMT` = bir önceki yayın `86cadd0`). GitHub commit durumu
`pending`, **0 kayıt** → Vercel bu commit için derleme BAŞLATMAMIŞ (bugünkü önceki
7 push'un her biri 1 dakikadan kısa sürede çıkmıştı). Yerel derleme temiz
(`tsc` 0, `build` 0, 131/0), yani sebep kod değil. Sebep ölçülemedi: Vercel paneline
bu sohbetten erişim yok. Tahmin yürütülmedi; Hasan'dan Deployments sayfası istendi.

### ✅ 13 Eki 14:50 — çözüldü: bir sonraki push ikisini birden yayınladı
`6c70d8c` push'undan 30 saniye sonra canlı ölçüm: danışmanlık sayfası yeni metni veriyor,
"Registry (AMM)" 0 kez, fiyat €2.500 ve sipariş kodu `PRICE-005` yerinde; `/hizmetler` ve
`/en/services` sayfalarında "AUTHORISED DECLARANT" 0 kez. GitHub'da `573a3ce` hâlâ
`pending` (Vercel o commit'i hiç derlemedi), `6c70d8c` `success`.
**Ders:** push "gitti" demek "yayınlandı" demek değildir; her push'tan sonra canlı
sayfa ölçülür. Vercel bir commit'i atlarsa sonraki push onu da taşır.


## 07 KASIM 2026 ## ÖNEMLİ DEĞİŞİKLİK 
VERCEL DE Kİ SİTE 100GB OLAN KOTANIN DOLMASI NEDENİYLE  BUGÜN DURDURLDU.SİTE BURADAN TAMAMEN SİLİNDİ VE CLOUDFLARE  ye TAŞINDI.ŞU AN AKTİF OLARAK ÇALIŞIYOR.

Cloudflare API anahtarı, hesap no ve Zone ID buradan kaldırıldı (11 Kas 2026). Yeri: `Documents\UYGULAMA ERİŞİM DOSYALARI-ÇOK ÖNEMLİ\CLOUDFLARE-API-ANAHTARI.txt`.

## 11 KASIM 2026 — AYLORA yasal sayfaları siteye taşındı (Claude)
- Vercel tüm hesabı durdurduğu için AYLORA'nın gizlilik/KVKK/koşullar sayfaları kapanmıştı. `client/public/aylora/` altına kopyalandı (kaynak: `AYLORA/server/public/*.html`), commit `f310843`, Cloudflare Pages GitHub push ile yayınladı.
- Canlı ölçüldü: `https://nechhrobotics.com/aylora/privacy`, `/aylora/kvkk`, `/aylora/terms` → 200 (Pages `.html`'i uzantısız adrese yönlendiriyor), "CİHAZ KİMLİĞİ" maddesi var.
- Cloudflare hesabı: **hhbayrak1@gmail.com** (envantere yazıldı). Aynı hesapta Worker `aylora-api` → `aylora-api.nechhrobotics.com`.
- ⚠️ Bu günlükte (7 Kas notu) Cloudflare API anahtarı açık yazılı; dosya bu yüzden git'e eklenmedi. Anahtar erişim klasörüne taşınmalı, sonra günlük commit edilebilir.
- 11 Kas ~10:20 — `hukukiMetinler.json` gizlilik: "Altyapı ... (Vercel, Supabase)" → "(Cloudflare, Supabase)" (`d57ec94`). TONSORA'nın gizlilik bağlantısı bu sayfaya gidiyor. AYLORA sayfalarında da Vercel → Cloudflare (`09c6a57`).
- 11 Kas ~10:35 — **Galeri sadeleştirildi (Hasan: "bizi batıran Vercel burası oldu")**: yalnız `nechhrobotics-tanitim.mp4` + 7 uygulama logosu (`medya/logolar/`: tonsora, aylora, paletra, emotice, lapaglia, helialoop, juriloop — Play simgeleri; HeliaLoop için kampanya logosu 512 px'e küçültüldü). Silinenler: 16 video + kapakları, `medya/paletra/`, `medya/tanitim/`, galeri görselleri (63 dosya, medya 94 MB → 29 MB). `Galeri.tsx` yeniden yazıldı (ekran görüntüleri ve büyüteç kaldırıldı). Derleme 131 sayfa 0 hata. Commit `4f67f47`. Dosyalar git geçmişinde duruyor (gerekirse geri alınabilir).
- 11 Kas ~10:50 — Kırık bağlantılar: HeliaLoop/JuriLoop ürün sayfalarındaki "incele" düğmeleri (TR+EN) helialoop.com / juriloop.com (Vercel, 7 Ara'ya kadar kapalı) yerine Google Play sayfalarına (200 ölçüldü). Sitede başka vercel.app bağlantısı yok. Derleme 131/0. Commit sonraki satırda.
  commit: 7a1939f HeliaLoop/JuriLoop urun baglantilari: kapali Vercel siteleri yerine Google Play

## 11 KASIM 2026 akşam — LaPaglia ürün kartı + kırık alt sayfalar (Claude)
- **LaPaglia ürün kartı** TR + EN (07 / Evcil hayvan, Play bağlantısı; metin `C:\LaPaglia\store\MAGAZA-METINLERI.md`'den). App Store bağlantısı **onay gelince** eklenecek (`site.ts` içinde not var). Commit `c91456d`.
- Aynı commit: EN tarafında AYLORA eksikti → `/en/solutions/aylora` 404 veriyordu, düzeltildi. Site haritasına aylora + lapaglia (TR/EN) eklendi.
- 🔴→✅ **7 Kas Cloudflare taşımasından beri tüm alt sayfalar kırıktı:** `_redirects`'teki `/cozumler/* /spa.html 200` gibi 8 kural, Cloudflare kuralları statik dosyadan ÖNCE uyguladığı için her ürün/blog/mağaza sayfasını `/spa`'ya 308 ile atıyordu (Google sayfaları göremiyordu). Kurallar kaldırıldı (`edc278e`). Canlı ölçüldü: /cozumler/lapaglia, /en/solutions/lapaglia, /en/solutions/aylora, /cozumler/paletra, /magaza, /blog, /en/blog → 200; olmayan adres → 404.
- Ders: taşımadan sonra yalnız ana sayfa değil, her türden bir alt sayfa da ölçülür.

## 12 KASIM 2026 — Klasör düzeni (PROJE-DOSYALAMA-SABLONU) (Claude; Hasan: "tüm projeleri bitir, push et")
- Taşınanlar: bu günlük → `GÜNLÜKLER/` (+ `EKSIK-HATALAR.md`) · todo, ideas → `GELİŞTİRME/` · content-architecture, content-migration-report → `docs/` · GORSEL-VİDEO + kökteki pptx ve video → `GÖRSELLER/tanitim/` (git dışı). Kökteki video, tanitim'dekiyle birebir aynıydı (SHA256 eşit) → silinmedi, "(kok kopyasi)" adıyla taşındı.
- README yazıldı (yoktu). Ortak `.gitignore` bloğu. 7 Kas notundaki Cloudflare anahtarının git geçmişine hiç girmediği ölçüldü (`git log -S`), günlük artık commit edilebilir.
- Kaynak koda dokunulmadı; taşınan dosyalara derleme betiklerinden bağlantı yok (aranarak ölçüldü). Push → Cloudflare Pages yeniden yayın.

## 1 ARALIK 2026 — Derin Site Analiz Raporu uygulandı (Claude; Hasan: "oku ve uygula")
Kaynak: `PROJE HAVUZU\nechhrobotics.com — Derin Site Analiz Raporu.pdf`
- **Konum:** ana mesaj uygulamalar; menü Uygulamalar / Uyum Araçları / Hizmetler / Nasıl Çalışıyoruz / Kaynaklar (adresler aynı kaldı). Üç kategori, "hangi ürün bana uygun" (3 soru), güven merkezi (`/guven`), ürün güncellemeleri (`/guncellemeler`), 4 sektör sayfası; hepsi TR+EN. Emotice kataloğa girdi, LaPaglia App Store bağlantısı eklendi (ölçüldü).
- **Ürün bilgisi tek yer:** `client/src/lib/urunEk.ts`. Mağazada yeni sürüm çıkınca `surum` alanı güncellenir.
- **SEO:** başlık/açıklama/hreflang tek yer `client/src/lib/seo.ts`; OG + Twitter + JSON-LD prerender'da. Derleme sonunda `scripts/seo-kontrol.mjs` + `rota-kontrol.mjs` koşar, hata varsa yayın durur.
- **Bulunan ve düzeltilen (raporda yoktu):** sitemap adresleri 308 ile `/adres/`e yönleniyordu (dosyalar artık `<rota>.html`) · `/magaza/cbam-aylik-calisma-alani` (€149) canlıda 404'tü · blog kartları `/kaynaklar/...` adresine gidiyordu (404) · `/products/*` yönlendirmesi yoktu · `/en/gallery` Türkçeydi.
- **Performans:** video 25,8 → 2,8 MB (telefon 2,1), yalnız oynatınca iner; asıl dosya `GÖRSELLER/tanitim`de. Ana JS 680 → 350 KB, CSS 164 → 91 KB; kullanılmayan `components/ui` silindi. Tawk ilk etkileşimden sonra, AdSense yalnız blog yazılarında.
- **YouTube** (kanal 404) siteden ve sameAs'tan kaldırıldı.
- **İletişim formu sunucusu HAZIR, KAPALI:** `iletisim-api/` (README'de açma adımları). Resend anahtarının kullanımı Hasan onayı bekliyor; D1 `iletisim-api` boş olarak açıldı. Form şimdilik e-posta uygulamasını açar.
- Ölçüm (yerel Pages taklidi): 150/150 adres yönlendirmesiz 200, seo-kontrol 0 hata, 21 sayfa × 3 genişlikte taşma/konsol hatası yok.

## 1 ARALIK 2026 (2) — Kalan işler (Claude; Hasan: "video bu olacak, form hazırla, yapılmayanları bitir")
- **Tek video:** `nechh-robotics.mp4` (10 sn marka filmi, 6,6 → 2,8 MB; kaynak `Desktop\TİKTOK -YOUTUBE VİDEOLARI\NECHH ROBOTİCS`). Eski tanıtım videosu siteden kalktı (aslı `GÖRSELLER/tanitim`de).
- **İletişim formu YAYINDA:** Worker `iletisim-api` + D1; Resend anahtarı LaPaglia ile ortak (Hasan onayı). Deneme mesajı kaydedildi ve iletildi. Gizlilik 4.a eklendi. Form sayfasında Tawk gizli (telefonda formu örtüyordu).
- **Ekran görüntüleri:** 7 uygulama, `client/public/medya/ekran` (toplam 0,6 MB; mağaza görsellerinden; EN seti LaPaglia/Emotice/PALETRA).
- **Sıradaki çalışmalar:** satılan EUDR/NIS2/DORA/DPP listeden çıktı.
- **KVKK sayfası:** HeliaLoop veritabanı yeri Singapur olarak düzeltildi (DNS ile ölçüldü: 2406:da18 = AWS ap-southeast-1); Craftgate satırı kalktı (ödeme EFT).

## 1 ARALIK 2026 (3) — Rapor kapanışı (Claude; Hasan: "bitir, AdSense kalsın, 6 ve 8 acele değil")
- Ana başlık 2 satır · tarihsiz blog yazılarına "Mayıs–Temmuz 2026" (Hasan bildirdi; gün uydurulmadı) · küçük kırmızı yazıların kontrastı (`--red-text`) · AI-Fabric görseli ekrana göre · gerçek kullanıcı hız ölçümü (`client/src/lib/hizOlcum.ts` → `iletisim-api/hiz`, kimliksiz).
- Acelesi olmayan: Tawk karşılama metni (panel), gerçek telefonda gezinti.

## 🖥️ ORTAK NOT: Hetzner sunucusu açıldı (4 Ara 2026, Ara 1. hafta)
- **Ne:** NECHH'in ilk kendi sunucusu. Hetzner **CPX12** `nechh-1` (1 vCPU, 2 GB RAM, 40 GB, yedekleme açık), Falkenstein/Almanya, IPv4 **2.31.139.125**, **$16,79/ay**. Yalnız SSH açık; dışarıya Cloudflare Tunnel ile çıkıyor (hhbayrak1).
- **Şu an üzerinde:** yalnız D'Concetta (`https://dconcetta-api.nechhrobotics.com`). Bu uygulama henüz bu sunucuda DEĞİL; kendi sunucusu/servisi aynen çalışıyor.
- **Karar (Hasan):** 1 ay deneme. Gelir yoksa düzgün kapatılır (önce mağazadan kaldır, sonra veriyi sil, en son sunucu). Diğer uygulamaların buraya taşınması ayrı karar, Hasan onayı ister.
- **Ayrıntı ve betikler:** `C:\D'Concetta_Pasquale\GÜNLÜKLER\ILERLEME-GUNLUGU.md` madde 74–76 · `C:\D'Concetta_Pasquale\ops\hetzner\` · SSH anahtarı `C:\Users\NECHH\.ssh\hetzner_nechh` · gizli yedekler `C:\Users\NECHH\Documents\UYGULAMA ERİŞİM DOSYALARI-ÇOK ÖNEMLİ\DCONCETTA-SUNUCU-PROD.env`.

## 13-14 ARALIK 2026 — PALETRA yasal sayfaları TR/EN/AR (Claude)
- Yeni: `client/public/paletra/{tr,en,ar}/{privacy,terms}.html` → `https://www.nechhrobotics.com/paletra/en/privacy` biçiminde.
- `/gizlilik` ve `/kullanim-kosullari` üstüne PALETRA dil bağlantıları (`HukukiSayfa.tsx`): yayındaki uygulama bu iki sayfayı açıyor.
- `/gizlilik` ve `/hesap-sil` PALETRA metni koda göre düzeltildi: telefonun Google/iCloud yedeği, geri yükleme öncesi güvenlik kopyaları, müşterinin ayrı silinebilmesi.
- Metin değişince üç dil birlikte güncellenir.

## 14 ARALIK 2026: TONSORA yasal sayfaları TR/EN/AR (Claude, Hasan onayıyla yayınlandı)
- Yeni: `client/public/tonsora/{tr,en,ar}/{privacy,terms}.html`. TONSORA 1.6.0 bu adresleri arayüz diline göre açar.
- `_redirects`: `/tonsora/*` → `/tonsora/s/*` olarak daraltıldı (statik dosyadan önce çalıştığı için yeni sayfaları tanıtım sayfasına atıyordu).
- Metin değişince üç dil birlikte güncellenir.
