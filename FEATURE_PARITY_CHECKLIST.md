# FEATURE_PARITY_CHECKLIST.md — Referansla Kapsam Denetimi

**Son Güncelleme:** 2026-12-25 · **Son kod commit'i:** `1180651` · **Referans:** https://www.atelierrebul.com.tr/

Yöntem: yalnızca halka açık sayfalar tarayıcıda elle incelendi; API'ye istek atılmadı, giriş yapılmadı, gerçek sipariş verilmedi. Metin ve görseller özgündür. İlk denetim (2026-12-22) Git geçmişindedir.

Durum: **Tamamlandı** (düzen/işlev karşılanıyor ve denendi) · **Kısmen** · **Doğrulanamadı** (referans tarafı görülemedi).

| Alan | Karşılık | Durum | Not |
| :--- | :--- | :---: | :--- |
| Duyuru barı, teslimat sayacı, kupon kodu | `AppHeader` | Tamamlandı | TR/EN yok |
| 9 başlıklı menü ve mega menüler, mobil menü | `navigationData.ts`, `MegaMenuPanel` | Tamamlandı | `docs/menu-eslestirme.md` |
| Ana sayfa bölümleri | `pages/index.vue` | Tamamlandı | 2026-12-24 yan yana karşılaştırma (masaüstü) |
| Kategori ve alt kategoriler | 47 kategori | Tamamlandı | `docs/kategori-kapsami.md` |
| Koleksiyonlar ve kreasyonlar | 31 koleksiyon | Tamamlandı | |
| Filtre paneli (12 başlık, sonuç sayıları, çoklu seçim) | `FacetDrawer` | Tamamlandı | Seçenek adları sade; üç grup örnek veri |
| Sıralama (Yeni Gelenler, Varsayılan, Artan, Azalan) | `ListingToolbar` | Tamamlandı | |
| Arama ve canlı öneriler | `/search` | Tamamlandı | Sonuç sayfası referans düzeninde; adı eşleşen ürünler önde |
| Ürün detayı: galeri, varyant, koku notaları, akordeonlar, mağazada bul | `/product/[id]` | Kısmen | Puan satırı eklendi; soru-cevap sayısı ve ürün başına benzersiz fotoğraf yok |
| Sepet sayfası, mini sepet, kupon, hediye paketi | `/cart`, `MiniCartDrawer` | Tamamlandı | |
| Çıkarma onayı ve "sepette ürün unuttun" kartı | `CartPrompts` | Tamamlandı | |
| İndirim penceresi, çerez şeridi | organism'ler | Tamamlandı | |
| Giriş / kayıt | `AuthPanels` | Tamamlandı | Emulator'da denendi |
| Ödeme ilk ekranı (giriş + misafir) | `CheckoutGate` | Tamamlandı | |
| Ödeme adres, kargo, ödeme adımları ve sipariş onayı | `/checkout` | Doğrulanamadı | Referansta kişisel veri girmeden görülemiyor |
| Hesap sayfaları ve favoriler | `/account/*` | Doğrulanamadı | Referansta giriş gerektiriyor |
| Alt bilgi ve bilgi sayfaları, blog, hediye bulucu | `/info`, `/blog`, `/gift-finder` | Tamamlandı | Video yerine sabit görsel, harita yerine yer tutucu |
| Mobil / tablet / masaüstü | 375 / 768 / 1440 px | Kısmen | Son değişikliklerin bir kısmı tablette denenmedi |

## Güncel Sayılar

| Kalem | Sayı |
| :--- | :--- |
| Ürün / varyant | 694 / 1081 |
| Kategori | 47 (5 ana + 42 alt) |
| Koleksiyon | 31 (8 signature, 12 collection, 11 kreasyon) |
| Marka / mağaza / kampanya / banner | 8 / 12 / 5 / 4 |
| Sayfa | 34 (+ `error.vue`; `ui-preview.vue` yalnızca geliştirme sunucusunda) |
| Render modu | 12 SSR · 10 SSG · 12 CSR |
| Dinamik rota | 8 |
| Bileşen | 16 atom · 15 molecule · 57 organism · 4 layout |
| Pinia store / composable / middleware | 5 / 9 / 3 |
| Express ucu | 16 katalog + `/api/health` |
| Dışa aktarılan TypeScript tip/arayüz | 32 |
| Firestore koleksiyonu | 6 |
| Görsel dosyası | 385 (162'si ürün galerilerinde, 162'si bunların 400 piksellik kopyası) |

## Doğrulama

| Kontrol | Sonuç (2026-12-24/25; commit satırda yazar) |
| :--- | :--- |
| `npm test` | 20 dosya, 112/112 geçti (`1180651`) |
| `npm run test:rules` (Firestore Emulator) | 102/102 geçti (51 senaryo × güncel ve Paket 1 öncesi kurallar; `0c26810`) |
| `npm run typecheck` | exit 0 (`1180651`) |
| `npm run build` | exit 0 (`1180651`) |
| `npm run generate` | exit 0, 22 çıktı prerender (`1180651`) |
| Temiz `git clone` + `npm ci` (Windows 11, Node 24.21.0, `1180651`, 2026-12-25) | 864 paket, exit 0; `npm test` 112/112, typecheck, build, generate exit 0 (`.env` olmadan; bu klonda sunucular açılmadı). macOS/Linux denenmedi |

Lighthouse 13.9.1, yerel production build (`node .output/server/index.mjs`), `localhost`, 2026-12-24, `fa7a425` (sonrasında `4f4b4c9` ve `5dc5edb` uygulama kodunu değiştirdi; yeniden ölçülmedi). Ana sayfa, kategori ve ürün mobil puanları üç ölçümün ortancasıdır (parantez içi aralık); diğer ölçümler tektir. Sepet boş, giriş sayfası oturumsuz ölçüldü.

| Sayfa | Mobil Perf | Mobil LCP | Masaüstü Perf | Erişilebilirlik (mobil / masaüstü) | Best Practices / SEO |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `/` | 91 (85–93) | 3,1 sn | 100 | 93 / 94 | 100 / 100 |
| `/category/parfum` | 94 (94–99) | 3,1 sn | 100 | 100 / 96 | 100 / 100 |
| `/product/prod-453` | 92 (89–92) | 2,0 sn | 94 | 94 / 94 | 100 / 100 |
| `/search?q=parfum` | 95 | 2,9 sn | 100 | 100 / 96 | 100 / 100 |
| `/collections/istanbul` | 99 | 1,7 sn | 100 | 100 / 96 | 100 / 100 |
| `/brands/atelier-botanica` | 100 | 1,5 sn | 100 | 97 / 97 | 100 / 100 |
| `/campaigns` | 89 | 3,7 sn | 100 | 96 / 96 | 100 / 100 |
| `/stores` | 94 | 3,1 sn | 100 | 100 / 100 | 100 / 100 |
| `/about` | 92 | 2,7 sn | 100 | 96 / 97 | 100 / 100 |
| `/cart` | 97 | 2,1 sn | 100 | 100 / 100 | 100 / 100 |
| `/login` | 97 | 2,1 sn | 100 | 100 / 100 | 100 / 100 |

**Mobil performans hedefi (≥ 80) ölçülen 11 sayfanın tamamında sağlanıyor (89–100); performans için kod değiştirilmedi.** Kalan sayfalar ölçülmedi; yayındaki sunucuda ve başka bilgisayarda sonuç değişebilir. 100'ün altındaki erişilebilirlik puanlarının nedeni renk kontrastı ve (ana sayfa, ürün) küçük dokunma hedefleridir. `/about` mobilde yerleşim kayması (CLS) 0,126'dır (boyutu belirtilmemiş alıntı görseli). Bu ikisi tasarımı etkileyeceği için değiştirilmedi.

## Görseller

| Klasör (`public/images/`) | Adet | Kaynak |
| :--- | :---: | :--- |
| `products/` | 162 | Yapay zekâ üretimi stüdyo görselleri (bir kısmı Google Gemini ile proje sahibi tarafından) ve bunlardan alınan tam/yakın/detay kırpımları |
| `banners/`, `pillars/` | 4 + 4 | Yapay zekâ üretimi |
| `pages/` | 37 | Betikle üretilen özgün vektör çizimler (SVG) |
| `placeholders/` | 16 | Özgün SVG yer tutucular |

Kullanım koşulları:
- Referans sitenin logo, ürün fotoğrafı ve metinleri kopyalanmadı; marka **Atelier Botanica**'dır.
- Görseller yalnızca bu eğitim projesi içindir; ticari kullanım yoktur.
- Yapay zekâ görselleri üreten hizmetin kendi şartlarına tabidir; bu şartlar ayrıca hukuki olarak incelenmedi.
- Yazı tipleri (EB Garamond, Work Sans) Google Fonts üzerinden SIL Open Font License ile yüklenir.
- İstemler: `docs/gorsel-uretim-istemleri.md`, `docs/eksik-gorsel-istemleri.md`.

## Liste sayfaları (2026-12-24)

- Sayfada 21 ürün, numaralı sayfalama, altta tanıtım metni.
- Kategori üyeliği ürün verisinden gelir; hiçbir ürün gizlenmez. Mumlar, boy ve indirim sayfaları kuralla, dört hediye sayfası `server-api/data/listings.json` ile yalnızca ek ürün alır (`tests/listings.spec.ts`).
- Referansla adet: 7 sayfa aynı, 35 sayfa farklı; "Lüks Parfüm Hediye Setleri" 7/15. "Kişiye Özel Hediyeler" 8 ürün.
- Kontroller (`49d8e32`): 85/85, kural testleri 102/102, Emulator akışı 17/17, 375/768/1440 px.

## Oturum izolasyonu (2026-12-24)

- Kupon, hediye paketi ve hediye notu sahibinin oturumuna bağlıdır; çıkışta silinir, başka hesaba veya misafire geçmez. Misafirin girdikleri girişte sepetle taşınır.
- `tests/cart-session-isolation.spec.ts`; 90/90, Emulator tarayıcı senaryoları 9/9 (`4e3a269`).

## Oturum kaybında sepet (2026-12-24)

- Üye sepetinin yerel kopyası yalnızca oturum doğrulandıktan sonra sahibine gösterilir; misafire ve başka hesaba geçmez.
- `tests/cart-session-loss.spec.ts`; 95/95, Emulator senaryoları 11/11 (`038a85d`).
- `tests/user-data-isolation.spec.ts` (10 test): favoriler, geciken profil yanıtı ve sipariş kaydı; açık hesap sayfaları oturum bitince yeniden kurulur (`2335634`).
- Favorilerdeki aynı hata `2335634` ile düzeltildi.

## Kapsamlı test turu (2026-12-24, `0c26810`)

**Proje sahibinin manuel testleri (gerçek Firebase; sahibin bildirimi, ayrıca doğrulanmadı):** kayıt, giriş, profil, adres, favoriler, misafir alışverişi, üye siparişleri, kart ve havale simülasyonu, yorumlar ve iki kullanıcı arasında veri izolasyonu başarılı; adres kaydında belirgin gecikme yok. **Şifre sıfırlama e-postası testi tamamlanmadı.**

**Otomatik testler (yerel; tarayıcı testleri Firebase Emulator ile):**

| Kontrol | Sonuç |
| :--- | :--- |
| Sayfa taraması (375, 390, 768, 1024, 1440 px) | 140 adres; yatay taşma, kırık görsel ve hydration uyarısı yok. Tek 404, hiçbir yerden bağlantı verilmeyen `/brands` |
| Menü, mega menü, banner, filtre, galeri, sepet etkileşimleri | 91/91 |
| Ödeme ve hesap sayfaları | 90 görünüm, sorun yok |
| Alışveriş ve üyelik akışı | 17/17 |
| Oturum kaybında sepet ve favoriler | 12/12 |
| Kupon ve hediye paketi | 9/9 |
| Açık sekmede hesap değişimi | 6/8 geçti; **değerlendirmelerim** ve **yorum taslağı** senaryoları doğrulanamadı (zaman aşımı). İkisi `2335634` üzerinde geçmişti |
| `npm test` | 19 dosya, 108/108 |
| `npm run test:rules` | 102/102 |
| `npm run typecheck` | exit 0 |
| `npm run generate` | exit 0 |

**Düzeltilen hatalar:** bütün 404 sayfaları tarayıcıda boş hata ekranı veriyordu (HTML sıkıştırma); bozuk `/category/ev-dekorasyonu` bağlantısı; "sepete eklendi" bildirimi mini sepetteki "Ödemeye Geç" düğmesini kapatıyordu; yüzen sekmeler banner okunu ve birbirini kapatıyordu; "Kaydet"e çift tıklama iki adres oluşturuyordu; yavaş yüklenen listede yeni adres iki kez görünüyordu.

**Bilinen sınırlama (değiştirilmedi):** Emulator'da sepet kaydı sunucuya 40–50 sn geç ulaşabiliyor; kayıt ulaşmadan sayfa yenilenirse son sepet değişikliği kaybolur. Gerçek Firebase'de bu senaryo ölçülmedi.
