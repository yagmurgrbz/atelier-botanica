# Gereksinim Kontrol Listesi

**Kaynak:** [proje_gereksinimleri.pdf](./proje_gereksinimleri.pdf) · **Son Güncelleme:** 2026-12-25 · **Son kod commit'i:** `1180651` (137. commit)

## 1. Son Denetim (2026-12-24, `c377914`; açık maddeler `4f4b4c9` ile güncellendi)

Durumlar: **Karşılandı** · **Kısmen** · **Karşılanmadı** · **Doğrulanamadı**. Sayılar kaynak dosyalardan betikle sayıldı; API ve SEO satırları çalışan yerel sunucuda denendi.

### Asgari sayısal gereksinimler

| # | Gereksinim (asgari) | Mevcut ve kanıt | Durum |
| :-: | :--- | :--- | :---: |
| 1 | Sayfa (15) | 34 dosya, `pages/` (`ui-preview.vue` hariç; o yalnızca geliştirme sunucusunda) | Karşılandı |
| 2 | Layout (4) | `layouts/{default,auth,checkout,account}.vue`. Sayfalar `DefaultPageShell` (26) ve `AccountPageShell` (6) ile, ödeme `<NuxtLayout name="checkout">`, şifre sıfırlama `auth` ile kullanır | Karşılandı |
| 3 | Atom (15) | 16, `components/atoms/`; 15'i kullanılıyor (`AppRadio` kullanılmıyor) | Karşılandı |
| 4 | Molecule (12) | 15, `components/molecules/` | Karşılandı |
| 5 | Organism (8) | 57, `components/organisms/`; `AccountNavSidebar` ve `StoryTimeline` kullanılmıyor | Karşılandı |
| 6 | Pinia store (5; auth, cart, favorites, catalog, ui) | 5 dosya, `stores/`; hepsi kullanılıyor. `catalog` altı sayfada, `tests/catalog-store.spec.ts` | Karşılandı |
| 7 | Composable (6) | 9, `composables/`; hepsi kullanılıyor | Karşılandı |
| 8 | Middleware (3) | `auth` (6 sayfa), `guest` (3), `cart-not-empty` (ödeme) | Karşılandı |
| 9 | Dinamik / iç içe rota (4) | 8: `product/[id]`, `category/[slug]`, `collections/[slug]`, `brands/[slug]`, `blog/[slug]`, `info/[slug]`, `account/orders/[id]`, `order-confirmation/[id]` | Karşılandı |
| 10 | Express ucu (12; 2'sinde filtre/sıralama/sayfalama) | 16 katalog + `/api/health`, `server-api/src/routes/catalogRoutes.ts`; `/products` ve `/search` denendi; 400/404 kodları ve CORS kısıtı doğrulandı | Karşılandı |
| 11 | Firestore koleksiyonu (4) | 6: `users`, `carts`, `favorites`, `addresses`, `orders`, `reviews` | Karşılandı |
| 12 | SSR / SSG / CSR (6 / 4 / 2) | 12 / 10 / 12, `nuxt.config.ts` `routeRules`; gerekçe README'de | Karşılandı |
| 13 | TypeScript tip/arayüz (12) | 32 dışa aktarım, `types/` | Karşılandı |
| 14 | Responsive kırılım (3) | 768 ve 1024 px ana kırılımlar; 375–1440 px taraması (`0c26810`) | Karşılandı |
| 15 | Form doğrulaması (4 form) | `AuthPanels` (giriş, kayıt), `AddressModal`, `GuestCheckoutForm`, `PaymentSimulationForm`, `ForgotPasswordForm`, `ProfileForm`, `ContactFormSection`; `useFormValidation` | Karşılandı |
| 16 | Git commit (50) | 120'den fazla (güncel sayı: `git rev-list --count HEAD`); yazar adı hepsinde "Student Developer" | Karşılandı |
| 17 | Ürün / kategori / marka (100 / 10 / 8) | 694 (1081 varyant) / 47 / 8, her markada en az 49 ürün, `server-api/data/` | Karşılandı |

### Mimari, teknoloji ve davranış kuralları

| # | Kural | Kanıt | Durum |
| :-: | :--- | :--- | :---: |
| 18 | `<script setup lang="ts">`, Options API yok | Tarama 0 aykırı dosya (`layouts/default.vue` ve `auth.vue` yalnızca şablon) | Karşılandı |
| 19 | `strict: true`, açık `any` yok | `tsconfig.json`, `nuxt.config.ts`; `any` ve `@ts-ignore` 0; typecheck exit 0 | Karşılandı |
| 20 | Atom: bağımlılık, store, API yok | 16 atomun hiçbirinde yok | Karşılandı |
| 21 | Molecule: atomlardan oluşur, store yok, organism yok | Store/API/organism ve başka molecule içe aktarımı yok; `MegaMenuPanel` ve `VariantSelector` `AppImage` kullanır, `CartItemRow` adet seçiciyi slot olarak alır | Karşılandı |
| 22 | Template veri çekmez; sayfa veriyi `useAsyncData` ile çeker | Layout'larda store/fetch yok; `AppHeader` ve `LeaveSuggestions` composable ile veri çeker (organism'e izinli) | Karşılandı |
| 23 | Vue Router: sayfa geçişleri (Bölüm 2) | `nuxt.config.ts` `app.pageTransition`, `assets/css/main.css` `.page-*`; hareket azaltma tercihine uyar | Karşılandı |
| 24 | Herkese açık sayfalarda başlık, açıklama, Open Graph | 22 herkese açık adreste dört etiket de var; `/ui-preview` üretimde 404 | Karşılandı |
| 25 | Yükleme, hata, boş durum | Veri çeken sayfalarda üç durum da kodda var (kaynak taraması; her durum tek tek tetiklenmedi) | Karşılandı |
| 26 | Hidrasyon hatası yok | 140 adres taraması (`0c26810`); sonraki `4f4b4c9`, `5dc5edb` ve `dd70281` değişiklikleri hedefli tarayıcı kontrolünde uyarısız | Karşılandı |
| 27 | `build` / `generate` hatasız | 2026-12-24, temiz klon | Karşılandı |
| 28 | Firebase Auth + Firestore, `*.client.ts`, güvenlik kuralları | `plugins/firebase.client.ts`, `firestore.rules`; Emulator 102/102 (`0c26810`); canlı akışlar ve kuralların güncelliği proje sahibinin bildirimi | Karşılandı |
| 29 | Gizli anahtar repoda ve geçmişte yok | Tüm Git nesneleri tarandı: API anahtarı, özel anahtar, servis hesabı, jeton yok; yalnızca herkese açık proje kimliği bir belgede geçiyor | Karşılandı |
| 30 | `.env.example`, iki komutla çalışma | `npm run api`, `npm run dev` | Karşılandı |

### Zorunlu sayfa ve pencereler

| Grup | Kanıt | Durum |
| :--- | :--- | :---: |
| Alışveriş, satın alma, kimlik, hesap, bilgilendirme | `pages/`; ayrıntı README sayfa tablosunda | Karşılandı |
| 404 ve genel hata | `error.vue` | Karşılandı |
| Modal / çekmece | `MiniCartDrawer`, `MobileMenuDrawer`, `FilterDrawer`, `AddressModal`, `AuthModal`, `QuickViewModal`, `ToastContainer` | Karşılandı |
| Hedef siteye birebir benzerlik ve tüm sayfaları | `FEATURE_PARITY_CHECKLIST.md`; giriş gerektiren referans sayfaları karşılaştırılmadı | Doğrulanamadı |
| Telifli içerik kopyalanmaması, scraping yok | README "Görsel Kaynakları", AI-LOG (beyana dayalı) | Karşılandı |

## 2. Yapay Zekâ, Dokümantasyon ve Teslim

| # | Gereksinim | Kanıt / not | Durum |
| :-: | :--- | :--- | :---: |
| 31 | `AGENTS.md` | Yığın, Atomic Design, isimlendirme, TypeScript, yasaklar | Karşılandı |
| 32 | `AI-LOG.md` (≥ 10 kayıt: araç, istem, değerlendirme, düzeltme) | 40'tan fazla tarihli kayıt | Karşılandı |
| 33 | `README.md` | Hedef ve gerekçe, kurulum, klasör yapısı, render tablosu, sayfa listesi, eksikler | Karşılandı |
| 34 | Temiz `npm install` | Windows 11 klonu (`72d68d8`); macOS/Linux denenmedi | Karşılandı |
| 35 | En az 1 test kullanıcısı ve örnek sipariş | Proje sahibi teslim için demo hesabı açtı; adres, favoriler, siparişler, indirim kuponu ve ürün değerlendirmesi başarıyla tamamlandı (kullanıcı tarafından doğrulandı, 2026-12-24; ayrıca denetlenmedi). Hesap bilgisi depoda tutulmaz; teslim paketine Git dışında eklenir | Karşılandı (kullanıcı doğrulaması) |
| 36 | Kısa rapor (≤ 2 sayfa) | Rapor hazırlandı (2 sayfa). Öğrenci bilgili nihai kopya yalnızca teslim paketindedir; depodaki adsız `docs/rapor/Atelier_Botanica_Proje_Raporu.pdf` şablondur. | Karşılandı |
| 37 | Demo videosu (güncel süre 7 dk 30 sn) | Video çekildi (`Proje_Tanitim.mp4`, 8:53); öğretim üyesinin istediği 7:30’dan 1 dk 23 sn uzundur. | Kısmen |
| 38 | Git deposu bağlantısı, hocaya açık | GitHub deposu **Public** olarak yayımlandı: https://github.com/yagmurgrbz/atelier-botanica (bu belge commit'iyle `main` dalında 139 commit, 2026-12-25). | Karşılandı |
| 39 | Hedef site için öğretim üyesi onayı | Kayıt yok; proje sahibi doğrulamalı | Doğrulanamadı |
| 40 | 8 marka / koleksiyon yorumu | `Brand` ve `Collection` ayrı modeller; teyit yok | Doğrulanamadı |
| 41 | Projeyi sözlü savunabilme | Proje sahibine ait | Doğrulanamadı |

## 3. Bonus

| Kalem | Durum | Sonuç |
| :--- | :---: | :--- |
| Vitest | ✅ | 112/112 (`4f4b4c9`) + kural testleri 102/102 (`0c26810`) |
| Lighthouse ≥ 80 | ✅ | 11 sayfada mobil 89–100, masaüstü 94–100 |
| Erişilebilirlik | 🟡 | Lighthouse 93–100 (11 sayfa); renk kontrastı ve dokunma hedefi açık; elle tam denetim yok |
| i18n, karanlık tema, deploy | ⬜ | Yapılmadı |

## 4. Ölçüm Ayrıntıları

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

## 5. Görsel Kaynakları ve Kullanım Koşulları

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
