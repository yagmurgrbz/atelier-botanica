# Atelier Botanica — E-Ticaret Ön Yüz Klonu (Web Programlama Dönem Projesi)

Bu proje, Web Programlama dersi dönem projesi kapsamında **Atelier Rebul Türkiye** (`atelierrebul.com.tr`) e-ticaret sitesinin ön yüzünün **Atelier Botanica** marka adı korunarak **Nuxt 3**, **Vue 3**, **TypeScript (`strict: true`)**, **Pinia**, **Atomic Design**, **Express (yerel JSON API)** ve **Firebase (Auth + Firestore)** teknolojileriyle yeniden geliştirilmesidir.

> **Hedef Site Seçim Gerekçesi:** Atelier Rebul; parfüm, kolonya, ev kokuları ve banyo/vücut bakım kategorileri, hacim/koku notası varyantları, koleksiyon sayfaları, mega menüsü, mini sepet çekmecesi ve çok adımlı ödeme akışıyla 15+ sayfa asgari eşiğinin ötesinde tüm e-ticaret bileşenlerini doğal biçimde karşılayan zengin bir yapıya sahiptir.
>
> **Kapsam, Telif ve Güvenlik Notu:** Proje yalnızca eğitim amaçlıdır ve [proje_gereksinimleri.pdf](./proje_gereksinimleri.pdf) belgesini esas alır. Katalog kapsamı 100 ürün alt sınırıyla sınırlı tutulmamış (`694 ürün / 1081 varyant / 47 kategori / 31 koleksiyon / 34 sayfa / 12 mağaza`), hedef sitenin sayfa ve işlev kapsamı denetlenmiştir. Referans sitenin orijinal logo, ürün fotoğrafı ve metinleri doğrudan kopyalanmaz; **Atelier Botanica** marka adı korunarak özgün, yer tutucu veya uygun lisanslı görseller kullanılır. Hedef site API'lerine otomatik istek (scraping), gerçek ödeme entegrasyonu ve ticari kullanım kesinlikle yasaktır.

---

## Kurulum ve Çalıştırma (Yerel Bilgisayar)

Komutlar Windows, macOS ve Linux'ta aynıdır ve proje klasöründe çalıştırılır. Temiz kurulum 2026-12-24'te **Windows 11** üzerinde denendi; macOS ve Linux'ta çalıştırılmadı.

### Ön Koşullar
- **Node.js `24.12` veya üzeri** (24.21.0 ile denendi). Nuxt `20.19+` / `22.12+` ile de çalışacağını bildirir, ancak Firebase paketleri `>= 24.12` ister; eski sürümler denenmedi.
- **npm 10 veya üzeri** (11.19.0 ile denendi)
- Emulator, Java veya genel (global) paket kurulumu **gerekmez**.

### 1. Bağımlılıkları Yükleme
```bash
npm install
```
`deprecated` ve `install-scripts` uyarıları kurulumu engellemez.

**Windows uygulama denetimi ve WASI uyarısı:** Akıllı Uygulama Denetimi imzasız yerel dosyaları (`oxc-transform`, `oxc-minify`) engelleyebilir. Bu durumda Nuxt, projeye eklenen WebAssembly sürümlerine (`@oxc-transform/binding-wasm32-wasi`, `@oxc-minify/binding-wasm32-wasi`, 0.143.0) kendiliğinden geçer; güvenlik ayarı değiştirmek gerekmez. Komutlar `ExperimentalWarning: WASI is an experimental feature` yazar (bazen `ERROR` etiketiyle); bu uyarıdır, komut çalışmaya devam eder. Nuxt güncellenip `oxc` sürümü değişirse bu iki paket de aynı sürüme çekilmelidir.

### 2. İki Terminalde Çalıştırma
```bash
# Terminal 1 — Express katalog API (port 3001)
npm run api
```
```bash
# Terminal 2 — Nuxt ön yüzü (port 3000)
npm run dev
```
Tarayıcı: `http://localhost:3000` · API sağlık kontrolü: `http://localhost:3001/api/health`

Portlar sabittir; doluysa komut durur (`scripts/ensure-port.mjs`). Portu kullanan süreç: Windows `netstat -ano | findstr ":3000"`, macOS/Linux `lsof -i :3000`. Windows PowerShell "script çalıştırma devre dışı" hatası verirse `npm.cmd install`, `npm.cmd run api`, `npm.cmd run dev` kullanın.

Örnek API adresleri:
- `http://localhost:3001/api/products?category=parfum&sort=price_asc&page=1&limit=10`
- `http://localhost:3001/api/search?q=istanbul`
- `/api/categories`, `/api/brands`, `/api/collections`, `/api/campaigns`, `/api/banners`, `/api/stores`

### 3. Firebase Yapılandırması (üyelik, favori bulut kaydı, sipariş, yorum)
`.env` dosyası depoda yoktur. Dosya olmadan katalog, arama, ürün ve sepet sayfaları açılır; giriş ve kayıt "Firebase yapılandırması bulunamadı" uyarısı verir.

```bash
# macOS / Linux
cp .env.example .env
```
```powershell
# Windows
copy .env.example .env
```

1. [Firebase Console](https://console.firebase.google.com/) → proje oluşturun → **Project settings** → Web uygulaması ekleyin; verilen değerleri `.env` içindeki `NUXT_PUBLIC_FIREBASE_*` satırlarına yazın.
2. **Authentication → Sign-in method → Email/Password** yöntemini açın.
3. **Firestore Database** oluşturun; **Rules** sekmesine depodaki `firestore.rules` içeriğini yapıştırıp yayınlayın.
4. **Indexes** sekmesinde aşağıdaki üç birleşik indeksi oluşturun ([firestore.indexes.json](./firestore.indexes.json)); durumları `Enabled` olmalıdır:
   - `orders`: `userId` (Ascending) + `createdAt` (Descending)
   - `reviews`: `productId` (Ascending) + `createdAt` (Descending)
   - `reviews`: `userId` (Ascending) + `createdAt` (Descending)
5. `npm run dev` komutunu yeniden başlatın.

### 4. Üretim Derlemesini Deneme
```bash
npm run build
npm run preview -- --port 3000   # API ayrı terminalde açık olmalı; önce dev sunucusunu kapatın
```

### 5. Doğrulama ve Build Komutları
```bash
# TypeScript tip kontrolü
npm run typecheck

# Vitest birim testleri (bir test `git ls-files` kullanır; klasör bir Git deposu olmalıdır)
npm test

# Firestore güvenlik kuralı testleri (yerel Emulator; Java 21+ gerekir,
# ilk çalıştırmada firebase-tools indirilir; gerçek projeye bağlanmaz)
npm run test:rules

# SSR üretim derlemesi (.output/server)
npm run build

# Statik HTML üretimi (.output/public)
npm run generate
```

---

## Klasör Yapısı

```text
.
├── components/
│   ├── atoms/        # 16 atom: store/API erişimi olmayan en küçük parçalar
│   ├── molecules/    # 15 molecule: yalnızca props/emit
│   └── organisms/    # 57 organism: header, footer, kartlar, çekmeceler, modallar, sayfa bölümleri
├── layouts/          # default, auth, checkout, account
├── pages/            # 34 sayfa + ui-preview.vue (yalnızca `npm run dev`; üretim derlemesine girmez)
├── stores/           # ui, catalog, cart, favorites, auth
├── composables/      # useAuth, useCart, useProducts, useFavorites, ...
├── middleware/       # auth, guest, cart-not-empty
├── types/            # merkezi TypeScript tipleri
├── utils/            # saf yardımcı fonksiyonlar
├── plugins/          # firebase.client.ts
├── server-api/       # Express + data/*.json
├── tests/            # Vitest birim ve Supertest entegrasyon testleri
├── public/images/    # görsel varlıklar
├── firestore.rules, firestore.indexes.json
└── AGENTS.md, AI-LOG.md, PROJECT_HANDOFF.md, kontrol listeleri
```

---

## Katalog Verisi ve Pinia

Kategori, marka, mağaza, kampanya ve banner listeleri `stores/catalog.ts` üzerinden okunur. Sayfa `useAsyncData` ile store eylemini çağırır; her liste bir kez istenir, SSR'de dolan durum istemciye taşınır.

| Sayfa | Store'dan okunan |
| :--- | :--- |
| `/` | banner |
| `/category/[slug]` | kategori |
| `/product/[id]` | kategori, marka, mağaza |
| `/search` | kategori |
| `/campaigns` | kampanya |
| `/stores` | mağaza |

Ürün listeleri filtre ve sayfaya bağlı olduğu için sayfalarda doğrudan çekilir. Liste oturum boyunca önbellektedir; API verisi değişirse sayfa yenilenmelidir.

---

## Sayfalar ve Render Modları

Modlar `nuxt.config.ts` içindeki `routeRules` ile tanımlanır. SEO gerektiren ve sık değişen katalog sayfaları **SSR**, nadiren değişen bilgi sayfaları **SSG (prerender)**, kullanıcıya özel sayfalar **CSR** (`ssr: false`) çalışır.

| Sayfa | Rota | Mod |
| :--- | :--- | :---: |
| Ana sayfa | `/` | SSR |
| Kategori listeleme | `/category/[slug]` | SSR |
| Ürün detayı | `/product/[id]` | SSR |
| Arama sonuçları | `/search` | SSR |
| Koleksiyon | `/collections/[slug]` | SSR |
| Marka | `/brands/[slug]` | SSR |
| Koleksiyon dizini | `/collections` | SSR |
| Bilgi sayfaları | `/info/[slug]` | SSR |
| Blog listesi | `/blog` | SSR |
| Blog yazısı | `/blog/[slug]` | SSR |
| Kampanyalar | `/campaigns` | SSR |
| Mağaza bulucu | `/stores` | SSR |
| Hikayemiz | `/about` | SSG |
| Sürdürülebilirlik | `/sustainability` | SSG |
| Teslimat ve kargo | `/shipping` | SSG |
| Kurumsal satış | `/corporate` | SSG |
| Sıkça sorulan sorular | `/faq` | SSG |
| İletişim | `/contact` | SSG |
| Gizlilik politikası | `/privacy-policy` | SSG |
| İade ve değişim | `/return-policy` | SSG |
| Kullanım koşulları | `/terms` | SSG |
| Hediye bulucu | `/gift-finder` | SSG |
| Sepet | `/cart` | CSR |
| Ödeme | `/checkout` | CSR |
| Sipariş onayı | `/order-confirmation/[id]` | CSR |
| Giriş | `/login` | CSR |
| Kayıt | `/register` | CSR |
| Şifre sıfırlama | `/forgot-password` | CSR |
| Profilim | `/account` | CSR |
| Siparişlerim | `/account/orders` | CSR |
| Sipariş detayı | `/account/orders/[id]` | CSR |
| Adreslerim | `/account/addresses` | CSR |
| Favorilerim | `/account/favorites` | CSR |
| Yorumlarım | `/account/reviews` | CSR |

**Seçim gerekçesi**

| Mod | Neden | Kazanç / bedel |
| :--- | :--- | :--- |
| SSR | Arama motorunda görünmesi gereken, fiyat ve stok gibi verisi değişen katalog sayfaları | İçerik ilk HTML'de gelir; her istekte sunucu çalışır |
| SSG | Metni nadiren değişen bilgi sayfaları | Hazır dosya sunulur; değişiklik için yeniden derleme gerekir |
| CSR | Kişiye özel, oturum ve `localStorage` isteyen sayfalar | Sunucu kullanıcı verisi görmez; SEO beklenmez |

Toplam: **12 SSR + 10 SSG + 12 CSR = 34 sayfa**. Ayrıca `error.vue` (404 ve genel hata).

---

## API Uç Noktaları

Temel adres `http://localhost:3001/api`; yalnızca `GET`. Yanıt `{ success, data }`, listelerde ayrıca `meta` (`page`, `limit`, `total`, `totalPages`, `facets`). Hatalı parametre 400, bulunamayan kayıt 404 döner. CORS izinli kaynak `CORS_ORIGIN` ile ayarlanır.

| Uç | İçerik |
| :--- | :--- |
| `/health` | Servis durumu (katalog ucu sayılmaz) |
| `/products` | Filtre, sıralama, sayfalama |
| `/products/featured` | Öne çıkanlar |
| `/products/:id` | Ürün (kimlik veya slug) |
| `/products/:id/related` | Benzer ürünler |
| `/categories`, `/categories/tree`, `/categories/:slug` | Kategoriler |
| `/brands`, `/brands/:slug` | Markalar |
| `/collections`, `/collections/:slug` | Koleksiyonlar |
| `/campaigns`, `/banners`, `/stores` | Kampanya, banner, mağaza |
| `/search`, `/search/suggestions` | Arama ve öneriler |

## Firestore Veri Yapısı

| Koleksiyon | Erişim (`firestore.rules`) |
| :--- | :--- |
| `users`, `carts`, `favorites` | Yalnızca sahibi |
| `addresses` | Yalnızca sahibi |
| `orders` | Sahibi oluşturur ve okur; güncelleme ve silme yok |
| `reviews` | Herkes okur; yalnızca sahibi yazar, değiştirir, siler |

---

## Test Kullanıcısı ve Örnek Sipariş

Proje sahibi teslim için demo hesabı açtı; adres, favoriler, siparişler, indirim kuponu ve ürün değerlendirmesi başarıyla tamamlandı (kullanıcı tarafından doğrulandı, 2026-12-24; ayrıca denetlenmedi). Giriş bilgisi depoda yoktur; teslim paketinde ayrıca verilir. Kendi Firebase projenizle denemek için aşağıdaki adımları izleyin.

Depoda hazır şifre tutulmaz. Kendi Firebase projenizde:
1. `/register` sayfasından bir test hesabı açın.
2. Sepete ürün ekleyip `BOTANICA10` kuponunu uygulayın.
3. Ödeme adımlarını tamamlayın; örnek sipariş `/account/orders` altında görünür. Ödeme simülasyondur, kart bilgisi istenmez.

Kupon, hediye paketi ve sipariş notunun Firestore'a yazılabilmesi için depodaki güncel `firestore.rules` yayınlanmalıdır. Yayınlanmadıysa sipariş yine oluşur, ek bilgiler yalnızca o tarayıcıda saklanır.

---

## Doğrulama Sonuçları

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

## Görsel Kaynakları ve Kullanım Koşulları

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

---

## Teslim Belgeleri

- Rapor hazırlandı (2 sayfa). Öğrenci bilgili nihai kopya yalnızca teslim paketindedir; depodaki adsız `docs/rapor/Atelier_Botanica_Proje_Raporu.pdf` şablondur. Ad ve numaralı kopya: `node docs/rapor/pdf-olustur.mjs "Ad Soyad" "Numara"` (çıktı `*_teslim.pdf`, Git'e girmez).
- Video anlatım rehberi (7 dk 30 sn): [docs/video-rehberi.md](./docs/video-rehberi.md).

---

## Yapay Zekâ Katkısı ve Doğrulama

- **Araçlar:** ilk aşamalarda Antigravity (Gemini, görsel üretimi ve tarayıcı alt ajanı); denetim, düzeltme ve teslim hazırlığında Claude Code. Kodun, testlerin ve belgelerin büyük bölümü istemlerle üretildi. Kayıtlar: [AI-LOG.md](./AI-LOG.md).
- **Ajanın doğrulaması:** typecheck, Vitest, Emulator kural testleri, build/generate, tarayıcı kontrolleri, Lighthouse.
- **Proje sahibinin elle kontrolü (kendi bildirimi):** gerçek Firebase projesinde kayıt, giriş, profil, adres, favori, misafir ve üye siparişi, ödeme simülasyonu, yorum ve iki kullanıcı arası veri ayrımı. Şifre sıfırlama e-postası denenmedi.

---

## Teslim Durumu

- Rapor hazırlandı (2 sayfa). Öğrenci bilgili nihai kopya yalnızca teslim paketindedir; depodaki adsız `docs/rapor/Atelier_Botanica_Proje_Raporu.pdf` şablondur.
- Video çekildi (`Proje_Tanitim.mp4`, 8:53); öğretim üyesinin istediği 7:30’dan 1 dk 23 sn uzundur.
- GitHub deposu **Public** olarak yayımlandı: https://github.com/yagmurgrbz/atelier-botanica (bu belge commit'iyle `main` dalında 139 commit, 2026-12-25).

## Bilinen Eksikler

- **Referansla görünüm eşliği:** hesap ve favori sayfaları (referansta giriş gerektirir) ile ödemenin adres sonrası adımları karşılaştırılmadı; ana sayfa, ürün ve arama sayfaları 2026-12-24'te yan yana karşılaştırıldı; bilgi sayfaları ve sepet bu turda yinelenmedi.
- **Lighthouse:** 11 sayfada mobil 89–100 (`fa7a425`); diğer sayfalar ölçülmedi. Renk kontrastı, küçük dokunma hedefleri ve `/about` CLS 0,126 açık.
- **Canlı Firebase:** proje sahibinin 2026-12-24 manuel testleri başarılı (aşağıdaki test turu bölümü); şifre sıfırlama e-postası denenmedi. Proje sahibinin bildirimine göre canlıdaki kurallar güncel ve üç indeks `Enabled` (2026-12-24; ayrıca denetlenmedi).
- **Görsel çeşitliliği:** 694 ürün 162 dosyayı paylaşıyor.
- **Örnek veri:** "Kullanım Alanı", "Doğası" ve "Hediye Tarzı" filtre değerleri koku ailesi ve fiyattan türetilir.
- Tam sayfa taraması (`0c26810`) ve Lighthouse (`fa7a425`) sonraki kod değişikliklerinden sonra yinelenmedi.
- Öğretim üyesiyle hedef site ve 8 marka yorumunun teyidi (teyit alındığına dair kayıt yok).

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
