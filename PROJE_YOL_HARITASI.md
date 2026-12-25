# Web Programlama Dönem Projesi — Yol Haritası ve İlerleme Takibi

**Hedef Site:** Atelier Rebul Türkiye ([atelierrebul.com.tr](https://www.atelierrebul.com.tr/)) — **Atelier Botanica** marka adı korunarak geliştirilen parfüm, kolonya, ev kokuları ve banyo/vücut bakım e-ticaret ön yüz klonu  
**Mimari Referans:** [Atomic Design — Chapter 2 (Brad Frost)](https://atomicdesign.bradfrost.com/chapter-2/)  
**Gereksinim Belgesi:** [proje_gereksinimleri.pdf](./proje_gereksinimleri.pdf)  
**Gereksinim Kontrol Listesi:** [REQUIREMENTS_CHECKLIST.md](./REQUIREMENTS_CHECKLIST.md)  
**Son Güncelleme:** 2026-12-25 (son kod commit'i `1180651`, 137. commit)

> **Not:** Bu dosya canlı takip belgesidir. Her yeni adımda tamamlanan maddeler `[x]` olarak işaretlenir ve en alttaki **Yapılan İşlemler Günlüğü** bölümüne kayıt eklenir. Kodlama Faz 1'den itibaren **kullanıcı onayı alındıktan sonra** başlatılacaktır.

---

## 1. Teknoloji Yığını, Mimari İlkeler ve Kısıtlar

| Alan | Zorunlu Teknoloji / Kural |
| :--- | :--- |
| **Framework** | Nuxt 3 (dosya tabanlı rotalar `pages/`, `layouts/`, auto-import, `routeRules`) |
| **UI & Script** | Vue 3 + Composition API (`<script setup lang="ts">`, Options API yasak) |
| **Tip Güvenliği** | TypeScript `strict: true` (açık `any` yasak, tipler `types/` altında) |
| **Durum Yönetimi** | Pinia (`auth`, `cart`, `favorites`, `catalog`, `ui` store'ları) |
| **Yönlendirme** | Vue Router (Nuxt üzerinden dinamik/iç içe rotalar + route middleware) |
| **Render Modları** | `routeRules` ile SSR (≥6), SSG/prerender (≥4), CSR `ssr: false` (≥2) |
| **Katalog API** | Öğrenci tarafından yazılan Express sunucusu (port `3001`) + yerel `data/*.json` (`json-server` yasak) |
| **Kullanıcı Verisi** | Firebase Authentication + Cloud Firestore (`*.client.ts` plugin + güvenlik kuralları) |
| **Bileşen Mimarisi** | Atomic Design (`atoms/` → `molecules/` → `organisms/` → `layouts/` → `pages/`) |
| **Marka & Kapsam** | **Atelier Botanica** marka adı korunur. `100 ürün / 10 kategori / 8 marka / 15 sayfa` yalnızca teknik asgari eşiktir; katalog 100 ürünle sınırlandırılamaz, hedef sitenin tüm sayfa ve işlev kapsamı denetlenir. |
| **Etik / Telif / Güvenlik** | Referans sitenin orijinal logo, ürün fotoğrafları ve metinleri doğrudan kopyalanmaz; **Atelier Botanica** markası altında özgün, yer tutucu veya uygun lisanslı görseller ve özgün veriler kullanılır (`proje_gereksinimleri.pdf` Bölüm 3). API scraping, Firebase güvenlik kurallarını gevşetme ve gerçek ödeme entegrasyonu **yasaktır**. |
| **Sadelik & Şablon** | Hazır e-ticaret şablonu kullanılmaz; okunabilir, sürdürülebilir, sözlü savunmada açıklanabilir mimari kurulur. |

### Atomic Design Bağımlılık Kuralları
- **Atom:** Tek sorumlu, başka bileşene bağımlı değil. Store veya API çağrısı içermez.
- **Molecule:** Birden fazla atomun birleşimi. Yalnızca `props` / `emit` ile çalışır; store'a doğrudan erişmez.
- **Organism:** Bağımsız arayüz bölümü. Gerekirse `composable` veya `store` kullanabilir.
- **Template (`layouts/`):** Sayfa iskeleti. Veri içermez, yalnızca yerleşim ve `<slot />` sağlar.
- **Page (`pages/`):** Rotaya karşılık gelir; veriyi çeker (`useAsyncData` / `useFetch`) ve organism'leri bir araya getirir.
- **Yön Kuralı:** Bağımlılık yalnızca yukarı doğrudur (Atom → Molecule → Organism → Template → Page).

### Öğretim Üyesiyle Netleştirilecek Konu (Brand vs Collection)
> [!IMPORTANT]
> **8 Marka Gereksinimi Notu:** `proje_gereksinimleri.pdf` Bölüm 6'da Express API için "En az 100 ürün, 10 kategori, 8 marka" şartı yer almaktadır. Ancak **Atelier Rebul tek markalı (mono-brand)** bir e-ticaret sitesidir; sitede alt ürün grupları **"Koleksiyonlar"** (İstanbul, Pera, 1895, Çırağan, Original Formula vb.) olarak ayrılır.
> - **Mimari Kararımız:** `Brand` (`types/brand.ts`, `/api/brands`, `/brands/[slug]`) ve `Collection` (`types/collection.ts`, `/api/collections`, `/collections/[slug]`) veri modelleri ve rotaları **ayrı** tutulacaktır.
> - **Hocaya Sorulacak Soru:** "Atelier Rebul tek markalı bir site olduğu için `brands` verisini markanın alt serileri/kapsül markaları olarak mı yoksa örnek 8 alt marka/parfüm evi olarak mı kurgulamamız uygun olur?" Onay sonrası veri buna göre kesinleştirilecektir.

---

## 2. Faz 0 Çıktıları: Hedef Site Envanteri ve Teknik Tasarım

> Bu bölüm başlangıçtaki **plandır**; içindeki sayfa, bileşen ve tasarım değerleri güncel değildir. Güncel sayılar 3. bölümün sonunda ve `REQUIREMENTS_CHECKLIST.md` içindedir.

### 2.1 Atelier Rebul Site Envanteri (Sayfalar, Menüler, Modallar, Drawer'lar, Akışlar)

#### A. Üst Menü ve Mega Menü Yapısı
1. **Duyuru Barı (Announcement Bar):** Ücretsiz kargo eşiği, hoş geldin indirimi veya kampanya duyurusu.
2. **Ana Navigasyon (Mega Menü Destekli):**
   - **Parfüm:** Kadın Parfüm, Erkek Parfüm, Unisex / İmza Parfümler, Parfüm Setleri
   - **Kolonya:** Klasik Kolonyalar, İmza Kolonyalar (İstanbul, Lavanda, Ice vb.), Refill / Yedek Seçenekler
   - **Ev İçin:** Çubuklu Oda Kokuları, Kokulu Mumlar, Oda & Çamaşır Spreyleri, Araba Kokuları
   - **Banyo & Vücut:** Sıvı Sabunlar, Katı Sabunlar, Duş Jelleri, El & Vücut Losyonları, Saç & Vücut Mistleri, Saç Bakım
   - **Hediye Setleri:** Özel Gün Setleri, Kişiselleştirilebilir Hediye Kutuları
   - **Koleksiyonlar:** İstanbul, Pera, 1895, Çırağan, Original Formula, Botanical, Green Tea, Mandarin
   - **Markalar / Seriler & Kampanyalar:** Öne çıkan seriler, Çok Satanlar, En Yeniler, Kampanyalar
3. **Yardımcı Üst Bağlantılar:** Mağaza Bul, Hesabım / Giriş Yap, Favorilerim, Arama İkonu, Sepetim (adet rozetli).

#### B. Modal Pencereler ve Drawer (Çekmece) Paneller
1. **Mini Sepet Çekmecesi (`MiniCartDrawer`):** Sağdan açılır; sepetteki ürünler, adet artırma/azaltma, silme, ücretsiz kargo ilerleme çubuğu, ara toplam, "Sepete Git" ve "Ödemeye Geç" butonları.
2. **Mobil Menü Çekmecesi (`MobileMenuDrawer`):** Soldan açılır; akordeon kategori/koleksiyon ağacı, hesap ve mağaza bağlantıları.
3. **Mobil Filtre Çekmecesi (`FilterDrawer`):** Kategori ve arama sayfalarında mobilde açılan filtreleme/sıralama paneli (koku ailesi, notalar, fiyat aralığı, koleksiyon, hacim).
4. **Hızlı Ürün Önizleme Modalı (`QuickViewModal`):** Ürün kartından açılır; görsel, başlık, fiyat, hacim/varyant seçimi, kısa koku notaları, sepete ekle.
5. **Giriş / Kayıt Modalı (`AuthModal`):** Misafir kullanıcı korumalı bir işlem (favori ekleme, hızlı ödeme vb.) tetiklediğinde açılır.
6. **Adres Ekle / Düzenle Modalı (`AddressModal`):** Hesap > Adreslerim ve Ödeme sayfasında kullanılan doğrulamalı adres formu.
7. **Arama Öneri Açılır Paneli (`SearchDropdown`):** Arama çubuğuna yazarken canlı (debounced) öneriler ve popüler aramalar.
8. **Bildirim Sistemi (`ToastContainer`):** Sepete eklendi, favorilere eklendi, form/API hatası gibi anlık bildirimler.

#### C. Temel Kullanıcı Akışları
1. **Keşif ve Arama Akışı:** Ana Sayfa / Mega Menü → Kategori veya Koleksiyon Listeleme (filtre, sıralama, sayfalama) → Arama (canlı öneri + sonuç sayfası) → Ürün Detay (galeri, hacim varyantı, üst/orta/alt koku notaları, yorumlar, benzer ürünler).
2. **Misafir Sepet → Giriş → Firestore Birleştirme Akışı:**
   - Misafir kullanıcı sepete ürün eklediğinde sepet `localStorage` (`ar_guest_cart`) üzerinde saklanır.
   - Kullanıcı giriş yaptığında veya kayıt olduğunda `cart.ts` store'u, `localStorage`'daki misafir sepetini Firestore `carts/{uid}` koleksiyonundaki sepetle güvenli şekilde birleştirir (aynı ürün+varyant varsa adet toplanır, yoksa eklenir) ve `localStorage` misafir anahtarı temizlenir.
3. **Firebase Auth Initialization & Middleware Akışı:**
   - `plugins/firebase.client.ts` başlangıçta `onAuthStateChanged` dinleyicisini tek seferlik bir `authReady` Promise'ine bağlar.
   - `auth.ts` ve `guest.ts` route middleware'leri yönlendirme kararı vermeden önce `await authStore.waitForAuthReady()` bekler; böylece sayfa yenilemede (F5) oturum varken yanlışlıkla `/login`'e atma problemi önlenir.
4. **Çok Adımlı Satın Alma Akışı (Simülasyon):** Sepet (`/cart`) → `cart-not-empty` + `auth` middleware kontrolü → Ödeme (`/checkout`: 1. Adres Seçimi/Ekleme → 2. Kargo Yöntemi → 3. Ödeme Bilgileri Simülasyonu) → Sipariş Onayı (`/order-confirmation/[id]`) ve Firestore `orders` kaydı + sepet sıfırlama.
5. **Hesap Yönetimi Akışı:** Profilim → Siparişlerim (Liste + Detay) → Adreslerim (Ekle/Düzenle/Sil) → Favorilerim → Yorumlarım.

---

### 2.2 Sayfa ve Rota Envanter Tablosu (26 Sayfa — Asgari 15 Şartı Doğrulandı)

> **Doğrulama:** Toplam **26 ayrı `.vue` sayfa dosyası** (`error.vue` dahil 27) planlanmıştır. Dinamik ve iç içe rotalar: **6 adet** (`category/[slug]`, `product/[id]`, `collections/[slug]`, `brands/[slug]`, `order-confirmation/[id]`, `account/orders/[id]` + `account/` nested yapısı) — asgari 4 şartını karşılar.

| # | Route Path | Vue Dosya Yolu (`pages/`) | Layout | Render Modu | Veri Kaynağı | Temel Organism Bileşenleri |
| :-: | :--- | :--- | :--- | :---: | :--- | :--- |
| 1 | `/` | `pages/index.vue` | `default` | **SSR** | Express (`/banners`, `/products`, `/collections`, `/campaigns`) | `HeroCarousel`, `CategoryShowcase`, `ProductGrid`, `CampaignBanner` |
| 2 | `/category/:slug` | `pages/category/[slug].vue` | `default` | **SSR** | Express (`/categories/:slug`, `/products?category=`) | `FilterSidebar`, `ProductGrid`, `QuickViewModal` |
| 3 | `/product/:id` | `pages/product/[id].vue` | `default` | **SSR** | Express (`/products/:id`, `/products/:id/related`) + Firestore (`reviews`) | `ProductDetailGallery`, `ProductDetailInfo`, `ProductReviews`, `ProductGrid` |
| 4 | `/search` | `pages/search.vue` | `default` | **SSR** | Express (`/search?q=...`) | `FilterSidebar`, `ProductGrid` |
| 5 | `/collections/:slug` | `pages/collections/[slug].vue` | `default` | **SSR** | Express (`/collections/:slug`, `/products?collection=`) | `CollectionHero`, `FilterSidebar`, `ProductGrid` |
| 6 | `/brands/:slug` | `pages/brands/[slug].vue` | `default` | **SSR** | Express (`/brands/:slug`, `/products?brand=`) | `CollectionHero`, `ProductGrid` |
| 7 | `/campaigns` | `pages/campaigns.vue` | `default` | **SSR** | Express (`/campaigns`) | `CampaignGrid`, `ProductGrid` |
| 8 | `/stores` | `pages/stores.vue` | `default` | **SSR** | Express (`/api/stores`) | `StoreLocatorList` |
| 9 | `/about` | `pages/about.vue` | `default` | **SSG** | Statik içerik | `StoryTimeline`, `EditorialSection` |
| 10 | `/faq` | `pages/faq.vue` | `default` | **SSG** | Statik içerik | `FaqAccordion` |
| 11 | `/contact` | `pages/contact.vue` | `default` | **SSG** | Statik içerik | `ContactFormSection` |
| 12 | `/privacy-policy` | `pages/privacy-policy.vue` | `default` | **SSG** | Statik içerik | `LegalContentSection` |
| 13 | `/return-policy` | `pages/return-policy.vue` | `default` | **SSG** | Statik içerik | `LegalContentSection` |
| 14 | `/terms` | `pages/terms.vue` | `default` | **SSG** | Statik içerik | `LegalContentSection` |
| 15 | `/cart` | `pages/cart.vue` | `default` | **CSR** (`ssr: false`) | Pinia `cart` + `localStorage` / Firestore | `CartList`, `CheckoutSummary` |
| 16 | `/checkout` | `pages/checkout.vue` | `checkout` | **CSR** (`ssr: false`) | Pinia `cart`, Firestore (`addresses`, `orders`) | `CheckoutStepper`, `AddressSelector`, `PaymentSimulationForm`, `CheckoutSummary` |
| 17 | `/order-confirmation/:id` | `pages/order-confirmation/[id].vue` | `checkout` | **CSR** (`ssr: false`) | Firestore (`orders/:id`) | `OrderConfirmationCard` |
| 18 | `/login` | `pages/login.vue` | `auth` | **CSR** (`ssr: false`) | Firebase Auth | `AuthForm` |
| 19 | `/register` | `pages/register.vue` | `auth` | **CSR** (`ssr: false`) | Firebase Auth + Firestore (`users`) | `AuthForm` |
| 20 | `/forgot-password` | `pages/forgot-password.vue` | `auth` | **CSR** (`ssr: false`) | Firebase Auth | `ForgotPasswordForm` |
| 21 | `/account` | `pages/account/index.vue` | `account` | **CSR** (`ssr: false`) | Firestore (`users`) | `ProfileForm` |
| 22 | `/account/orders` | `pages/account/orders/index.vue` | `account` | **CSR** (`ssr: false`) | Firestore (`orders`) | `OrderHistoryList` |
| 23 | `/account/orders/:id` | `pages/account/orders/[id].vue` | `account` | **CSR** (`ssr: false`) | Firestore (`orders/:id`) | `OrderDetailCard` |
| 24 | `/account/addresses` | `pages/account/addresses.vue` | `account` | **CSR** (`ssr: false`) | Firestore (`addresses`) | `AddressBook`, `AddressModal` |
| 25 | `/account/favorites` | `pages/account/favorites.vue` | `account` | **CSR** (`ssr: false`) | Firestore (`favorites`) + Express | `ProductGrid` |
| 26 | `/account/reviews` | `pages/account/reviews.vue` | `account` | **CSR** (`ssr: false`) | Firestore (`reviews`) | `UserReviewsList` |
| - | Hata / 404 | `error.vue` (kök) | `default` | Dinamik | Nuxt Error | `ErrorStateSection` |

**Render Modu Dağılımı Özeti:** SSR = **8** (asgari 6; **8/8 aktif**) · SSG = **6** (asgari 4; **6/6 aktif**) · CSR = **12** (asgari 2; Faz 5'te eklenecek). Toplam = **26 gerçek sayfa** (`pages/ui-preview.vue` geliştirme önizleme sayfasıdır ve zorunlu sayfa sayısına dahil değildir).

---

### 2.3 Görsel Analiz & Merkezi CSS Design Token Sistemi (`assets/css/tokens.css`)

> [!NOTE]
> **Tahmini Değer Uyarısı:** Aşağıdaki renk, font, spacing ve responsive değerler ön analiz tahminidir; kesinleşmiş hedef site değerleri değildir. Faz 3 tasarım uygulamasına geçilmeden önce Atelier Rebul (`atelierrebul.com.tr`) tarayıcı üzerinden görsel olarak incelenerek bu değerler doğrulanacak ve güncellenecektir.

Atelier Rebul'ün "sessiz lüks (quiet luxury)" ve 1895 eczacılık mirası estetiğine uygun merkezi CSS değişkenleri:

- **Renk Paleti:**
  - `--color-bg-primary: #FAF8F5` (Krem / Fildişi ana zemin)
  - `--color-bg-surface: #FFFFFF` (Ürün kartı ve modal yüzeyi)
  - `--color-bg-subtle: #F2EFE9` (Bölüm ayırıcı / hover yüzeyi)
  - `--color-text-primary: #1F1F1D` (Kömür / Antrasit ana metin)
  - `--color-text-secondary: #5C5A55` (İkincil açıklama metni)
  - `--color-text-muted: #8C8881` (Etiket / kategori üst yazısı)
  - `--color-accent-primary: #2D4233` (Botanik / Koyu Orman Yeşili)
  - `--color-accent-gold: #B08D57` (Altın / Bronz vurgu)
  - `--color-border: #E5E0D8` (İnce zarif kenarlık)
  - `--color-danger: #9E3B33` · `--color-success: #2E6B47` · `--color-warning: #B57C2E`
- **Tipografi:**
  - `--font-heading: 'Cormorant Garamond', 'Playfair Display', Georgia, serif` (Zarif tırnaklı başlıklar)
  - `--font-body: 'Plus Jakarta Sans', 'Inter', -apple-system, sans-serif` (Temiz UI ve gövde metni)
  - Tipografi ölçeği: `--text-xs` (12px) → `--text-sm` (14px) → `--text-base` (16px) → `--text-lg` (18px) → `--text-xl` (22px) → `--text-2xl` (28px) → `--text-3xl` (36px)
- **Spacing & Layout:**
  - 4px tabanlı skala: `--space-1` (4px), `--space-2` (8px), `--space-3` (12px), `--space-4` (16px), `--space-6` (24px), `--space-8` (32px), `--space-12` (48px), `--space-16` (64px)
  - `--container-max: 1360px`, `--header-height: 76px`
- **Responsive Kırılımlar (3 Kırılım):**
  - Mobil: `< 768px` (2 sütun ürün grid, alt/drawer filtre, hamburger menü)
  - Tablet: `768px – 1023px` (3 sütun ürün grid)
  - Masaüstü: `>= 1024px` (4 sütun ürün grid, sabit sol filtre paneli, tam mega menü)
- **Ürün Kartı, Header/Footer & Animasyonlar:**
  - Ürün kartı: Üstte 3:4 oranında görsel + hover'da ikinci görsele yumuşak geçiş (`opacity 0.3s ease`) + sağ altta beliren hızlı sepet/önizleme butonları + üst köşede minimal rozet + altta seri adı, başlık, hacim/fiyat.
  - Drawer & Modal geçişleri: `transform` ve `opacity` ile `250ms cubic-bezier(0.22, 1, 0.36, 1)`.

---

### 2.4 Planlanan Bileşen, Store, Composable, Middleware, Tip, Endpoint ve Koleksiyon İsimleri

- **Layouts (`layouts/`, 4 adet):** `default.vue`, `auth.vue`, `checkout.vue`, `account.vue`
- **Atoms (`components/atoms/`, 16 adet):** `AppButton`, `AppInput`, `AppLabel`, `AppBadge`, `AppIcon`, `AppPrice`, `AppRating`, `AppCheckbox`, `AppRadio`, `AppTag`, `AppSpinner`, `AppSkeleton`, `AppDivider`, `AppAvatar`, `AppImage`, `AppTextarea`
- **Molecules (`components/molecules/`, 13 adet):** `SearchBar`, `ProductPrice`, `QuantitySelector`, `FormField`, `Breadcrumb`, `CartItemRow`, `VariantSelector`, `RatingSummary`, `FilterChip`, `PaginationControls`, `NewsletterForm`, `EmptyState`, `ScentNotesList`
- **Organisms (`components/organisms/`, 33 adet):**
  - *Genel & Alışveriş:* `AppHeader`, `AppFooter`, `HeroCarousel`, `CategoryShowcase`, `CampaignBanner`, `CampaignGrid`, `ProductCard`, `ProductGrid`, `FilterSidebar`, `CollectionHero`, `ProductDetailGallery`, `ProductDetailInfo`, `ProductReviews`, `StoreLocatorList`
  - *Bilgilendirme & Sistem:* `StoryTimeline`, `EditorialSection`, `FaqAccordion`, `ContactFormSection`, `LegalContentSection`, `ErrorStateSection`
  - *Sepet, Ödeme, Hesap & Kimlik:* `CartList`, `CheckoutStepper`, `AddressSelector`, `PaymentSimulationForm`, `CheckoutSummary`, `OrderConfirmationCard`, `AuthForm`, `ForgotPasswordForm`, `ProfileForm`, `OrderHistoryList`, `OrderDetailCard`, `AddressBook`, `UserReviewsList`
  - *Modal & Çekmece:* `MiniCartDrawer`, `MobileMenuDrawer`, `FilterDrawer`, `QuickViewModal`, `AuthModal`, `AddressModal`, `ToastContainer`
- **Pinia Stores (`stores/`, 5 adet):** `auth.ts`, `cart.ts`, `favorites.ts`, `catalog.ts`, `ui.ts`
- **Composables (`composables/`, 7 adet):** `useProducts.ts`, `useCart.ts`, `useAuth.ts`, `useFavorites.ts`, `useDebounce.ts`, `useFormValidation.ts`, `useToast.ts`
- **Middleware (`middleware/`, 3 adet):** `auth.ts`, `guest.ts`, `cart-not-empty.ts`
- **TypeScript Interfaces (`types/`, 14 adet):** `Product`, `ProductVariant`, `ScentNotes`, `Category`, `Brand`, `Collection`, `Campaign`, `Banner`, `CartItem`, `Order`, `UserProfile`, `Address`, `Review`, `ApiResponse<T>` / `PaginatedResponse<T>`
- **Express Endpoints (`server-api/`, 15 işlevsel katalog ucu + `health`):**
  - `GET /api/health` *(servis sağlık kontrolü; katalog endpoint sayısına dahil edilmez)*
  1. `GET /api/products` *(filtreleme, sıralama, sayfalama)*
  2. `GET /api/products/featured` *(öne çıkan / yeni ürünler)*
  3. `GET /api/products/:id` *(id veya slug ile detay)*
  4. `GET /api/products/:id/related` *(benzer ürünler)*
  5. `GET /api/categories`
  6. `GET /api/categories/:slug` *(kategori detay + ürünleri)*
  7. `GET /api/brands`
  8. `GET /api/brands/:slug` *(marka detay + ürünleri)*
  9. `GET /api/collections`
  10. `GET /api/collections/:slug` *(koleksiyon detay + ürünleri)*
  11. `GET /api/campaigns`
  12. `GET /api/banners`
  13. `GET /api/stores`
  14. `GET /api/search` *(Türkçe karakter duyarlı arama + filtreleme, sıralama, sayfalama)*
  15. `GET /api/search/suggestions` *(arama önerileri)*
- **Firebase Koleksiyonları (6 adet):** `users`, `carts`, `orders`, `favorites`, `addresses`, `reviews`

---

## 3. Fazlara Ayrılmış Uygulama Yol Haritası

### Faz 0: Onay, Analiz ve Envanter (TAMAMLANDI — Kullanıcı & Hoca Onayı Bekleniyor)
- [x] **0.1** Hedef site (`atelierrebul.com.tr`) erişilebilir sayfa, mega menü, modal, drawer ve kullanıcı akışlarının envanterlenmesi (scraping yapılmadan).
- [x] **0.2** 22+ sayfalık rota/layout/render modu/veri kaynağı/organism eşleme tablosunun oluşturulması.
- [x] **0.3** Renk paleti, tipografi, spacing, responsive kırılımlar ve merkezi CSS design token sisteminin planlanması.
- [x] **0.4** Atom, molecule, organism, store, composable, middleware, TS interface, Express endpoint ve Firebase koleksiyon isimlerinin belirlenmesi.
- [x] **0.5** Brand vs Collection ayrımının tasarlanması ve öğretim üyesiyle netleştirilecek notun kaydedilmesi.
- [x] **0.6** Misafir sepeti (`localStorage` + Firestore merge) ve Firebase Auth initialization (`authReady`) stratejisinin planlanması.
- [x] **0.7** `PROJE_YOL_HARITASI.md` ve `REQUIREMENTS_CHECKLIST.md` dosyalarının oluşturulması.
- [ ] **0.8** Öğretim üyesinden `atelierrebul.com.tr` ve 8 marka yorumu için onay alınması (paralel sürdürülebilir).

### Faz 1: Proje İskeleti, Kurallar ve Temel Doğrulama *(TAMAMLANDI — Faz 2 için Onay Bekleniyor)*
- [x] **1.1** Git deposunun başlatılması (`git init`, `.gitignore`), anlamlı commit'lerin atılması (`package-lock.json` dahil).
- [x] **1.2** Nuxt 3 (`3.21.11`) + Vue 3 (`3.5.48`) + TypeScript (`strict: true`, `any` yasak) + Pinia (`3.0.1`) kurulumu.
- [x] **1.3** Klasör yapısının (`components/atoms|molecules|organisms`, `layouts`, `pages`, `stores`, `composables`, `middleware`, `types`, `utils`, `plugins`, `server-api`, `tests`) kurulması.
- [x] **1.4** `AGENTS.md` (mimari bağımlılık kuralları, TS strict kuralları, isimlendirme standartları, yasaklar), `AI-LOG.md`, `.env.example`, `README.md` oluşturulması.
- [x] **1.5** `types/` altında 19 TypeScript tip/arayüzünün yazılması.
- [x] **1.6 Faz 1 Doğrulama:** `npm install`, `npm run dev` (HTTP 200), `nuxi typecheck`, Vitest smoke testi (2/2), `nuxi build` ve `nuxi generate` çalıştırılıp doğrulandı.

### Faz 2: Express Yerel API + Örnek JSON Verisi *(TAMAMLANDI — Faz 3 için Onay Bekleniyor)*
- [x] **2.1** `server-api/data/*.json` içinde **108 ürün, 12 kategori, 8 kurgusal marka, 8 koleksiyon, 4 kampanya, 4 banner, 6 mağaza** verisinin özgün olarak üretilmesi.
- [x] **2.2** Express sunucusu (`port 3001`), CORS, query doğrulama, tutarlı HTTP hata kodları (`400/404/500`), tipli `ApiResponse` / `PaginatedResponse`, Türkçe karakter duyarsız arama ve **15 işlevsel katalog endpoint'i** (+ `/api/health`).
- [x] **2.3** `npm run api` ve `npm run dev` scriptlerinin ayarlanması.
- [x] **2.4 Faz 2 Doğrulama:** Supertest entegrasyon testleri + veri bütünlüğü testleri (12/12), `typecheck` (Nuxt + Express), açık `any` taraması, `npm run api`, `npm run dev`, `nuxi build` ve `nuxi generate` doğrulandı.

### Faz 3: Atomic Design UI Kütüphanesi & Design Token'lar *(TAMAMLANDI — Faz 4 için Onay Bekleniyor)*
- [x] **3.1** `atelierrebul.com.tr` tarayıcı üzerinden incelenerek `assets/css/tokens.css` ve `assets/css/main.css` oluşturuldu (`#ffffff`, `#f4f2ef`, `#1f1b1f`, `#253830`, `#c9992b`, `EB Garamond` + `Work Sans`, `1350px` container, `1:1` kare kart oranı, `border-radius: 0`).
- [x] **3.2** 4 Layout (`default`, `auth`, `checkout`, `account` — veri çekme yok).
- [x] **3.3** 16 Atom + 13 Molecule + 14 temel Organism bileşeninin bağımlılık yönüne sadık kalarak geliştirilmesi ve `pages/index.vue` üzerinde canlı önizleme.
- [x] **3.4 Faz 3 Doğrulama:** Atom/Molecule Vitest testleri + katman bağımlılık testi (22/22), `localhost:3000` (1440/768/375px) görsel & konsol kontrolü, `typecheck`, `nuxt build` ve `nuxt generate` doğrulandı.

### Faz 4: Alışveriş & Statik Sayfalar, Store'lar ve Render Modları *(TAMAMLANDI — Faz 5 için Onay Bekleniyor)*
- [x] **4.1** 5 Pinia Store (`ui`, `catalog`, `cart`, `favorites`, `auth`) ve 7 Composable'ın yazılması (`cart` validasyonları dahil).
- [x] **4.2** SSR (8 sayfa) ve SSG (6 sayfa) sayfalarının geliştirilmesi, `useSeoMeta` + Open Graph etiketleri, URL query senkronizasyonu, `error.vue` 404 ekranı ve loading/error/empty state'lerin eklenmesi.
- [x] **4.3** `nuxt.config.ts` `routeRules` ve `buildDir` (`.nuxt-build`) yapılandırması; 24 eksik katalog görsel referansının düzeltilmesi ve modal/drawer focus trap eklenmesi.
- [x] **4.4 Faz 4 Doğrulama:** Store/Composable/Görsel bütünlüğü Vitest testleri (5 dosya, 28 test), `nuxi typecheck`, **`nuxt build` ve `nuxt generate`** doğrulandı.

### Faz 5: Firebase Auth/Firestore, Kullanıcı Akışları & Middleware *(KAPATILDI — Canlı Tarayıcı Testleri Doğrulandı)*
- [x] **5.1** `plugins/firebase.client.ts` (`authReady` mekanizması dahil) ve Firestore güvenlik kuralları (`firestore.rules` — kullanıcı yalnızca kendi verisine erişir, sahiplik değişimi engelli).
- [x] **5.2** Giriş, kayıt ve şifre sıfırlama akışları (`Firebase Authentication`: e-posta/şifre).
- [x] **5.3** `localStorage` misafir sepeti → giriş sonrası Firestore `carts/{uid}` idempotent sepet birleştirme akışı; çıkışta tüm özel store durumlarının temizlenmesi; kullanıcı profili (`users`), adresler (`addresses`), favoriler (`favorites`), siparişler (`orders`) ve yorumlar (`reviews`).
- [x] **5.4** 3 Route Middleware (`auth`, `guest`, `cart-not-empty`) ve 4+ formda istemci doğrulaması.
- [x] **5.5** Planlanan tüm CSR sayfaları (12 sayfa: `/cart`, `/checkout` çok adımlı ödeme simülasyonu, `/order-confirmation/[id]`, `/login`, `/register`, `/forgot-password`, `/account`, `/account/orders`, `/account/orders/[id]`, `/account/addresses`, `/account/favorites`, `/account/reviews`).
- [x] **5.6 Faz 5 Doğrulama:** Store/Cart merge/Rules Vitest testleri (6 dosya, 33/33), `nuxi typecheck` (0 hata), `nuxt build` ve `nuxt generate` doğrulandı; ayrıca kullanıcı tarafından Firebase Console Rules Playground ve iki test hesabıyla canlı manuel uçtan uca testler (`ORD-317225-8V2` örnek siparişi dahil) doğrulandı. *(Not: Yerel makinede Java & Firebase CLI bulunmadığından Firebase Emulator testi çalıştırılmamıştır.)*

### Faz 5.5: Kapsam, Katalog ve Kullanıcı Denetimi *(TAMAMLANDI — Faz 6 için Onay Bekleniyor)*
- [x] **5.5.1** Atelier Rebul (`atelierrebul.com.tr`) sistematik incelemesi tamamlandı.
- [x] **5.5.2** Katalog **30 kategori (5 ana + 25 alt), 26 koleksiyon, 355 ürün ve 765 varyanta** genişletildi.
- [x] **5.5.3** Masaüstü mega menüler, mobil akordeon menü, gelişmiş filtre/arama, ürün detay akordeonları + `Mağazada Bul`, adres formu (telefon/posta kodu/düzenle), sepet kupon/hediye paketi ve **üye + misafir ödeme akışı** tamamlandı.
- [x] **5.5.4** `FEATURE_PARITY_CHECKLIST.md` oluşturuldu ve tüm maddeler güncellendi.

### Faz 6: Görsel Kalite, Final Testleri ve Teslim *(Kısmen Tamamlandı — Görsel Kalite & Katalog Galerileri Tamamlandı; Rapor Hazırlandı; Video Çekildi (8:53); GitHub Yayımlandı)*
- [x] **6.1** 12 yeni özgün stüdyo ürün/banner görseli üretilerek toplam 18 fotorealistik görsel sağlandı; 355 ürünün tamamına 3 farklı görselli çok açılı galeri, 30 kategori, 26 koleksiyon, 4 banner ve 4 kampanya görselleri atandı ve `tests/catalog-data.spec.ts` ile doğrulandı.
- [x] **6.2** Masaüstü (1440px), tablet (768px) ve mobil (375px) görsel kalite ve responsive denetimi tamamlandı (`CollectionHero` z-index ve sıralama kutusu hizalaması düzeltildi; 0 taşma, 0 konsol/hidrasyon hatası). *(Lighthouse performans ≥ 80 ve temiz `npm install` testi teslim öncesi yapılacaktır.)*
- [ ] **6.3** Final teslim paketi: En az 50 anlamlı Git commit (**56+ sağlandı**), en az 10 anlamlı `AI-LOG.md` kaydı (**15 sağlandı**), güncel `README.md` ve `AGENTS.md`, en çok 2 sayfalık kısa rapor, 3–5 dk demo videosu, gizli anahtar sızıntısı kontrolü ve GitHub private repository'ye yükleme. *(Güncel durum: Rapor hazırlandı (2 sayfa). Öğrenci bilgili nihai kopya yalnızca teslim paketindedir; depodaki adsız `docs/rapor/Atelier_Botanica_Proje_Raporu.pdf` şablondur. Video çekildi (`Proje_Tanitim.mp4`, 8:53); öğretim üyesinin istediği 7:30’dan 1 dk 23 sn uzundur. GitHub deposu **Public** olarak yayımlandı: https://github.com/yagmurgrbz/atelier-botanica (bu belge commit'iyle `main` dalında 139 commit, 2026-12-25).)*

### Faz 7: Opsiyonel Bonus Özellikler & Ek İyileştirmeler *(Zaman Kalırsa)*
- [ ] **7.1** Çoklu dil desteği (`@nuxtjs/i18n` — TR/EN).
- [ ] **7.2** Karanlık tema (Dark Mode CSS token varyantı).
- [ ] **7.3** Canlı yayın (Deploy).
- [x] **7.4** Performans incelemesi ve optimizasyonu *(Faz 5 manuel testlerinde bazı sayfalarda gözlemlenen geç yüklenmenin analizi — `plugins/firebase.client.ts` paralel sync, non-blocking Google Fonts, JPEG sıkıştırma ve `HeroCarousel` CLS/LCP düzeltmeleri tamamlandı)*.

### Güncel Plan: 7 Paket (2026-12-23'ten itibaren)

| Paket | İçerik | Durum |
| :-: | :--- | :--- |
| 1 | Hata düzeltmeleri ve README | Tamamlandı |
| 2 | Menü ve kategoriler | Tamamlandı |
| 3 | Katalog ve filtreler | Tamamlandı |
| 4 | Görseller | Tamamlandı (görsel tekrarı sürüyor) |
| 5 | Referans düzeni ve tasarım | Kısmen: hesap, favori ve ödeme adımları karşılaştırılamadı |
| 6 | Test ve performans | Testler yapıldı; 11 sayfada mobil Lighthouse 89–100; Windows temiz kurulumu doğrulandı |
| 7 | Rapor, demo, GitHub | Rapor hazırlandı, video çekildi (8:53; istenen 7:30), GitHub Public |

### Güncel Sayılar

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

### Doğrulama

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

### Görsel Kaynakları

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

## 4. Yapılan İşlemler Günlüğü

| Tarih / Saat | Yapılan İşlem | Güncellenen Dosyalar |
| :--- | :--- | :--- |
| 2026-12-19 22:38 | `proje_gereksinimleri.pdf` incelendi, ilk yol haritası oluşturuldu. | `PROJE_YOL_HARITASI.md` |
| 2026-12-19 22:51 | Faz 0 tamamlandı: Atelier Rebul sayfa/menü/modal/drawer envanteri, 26 satırlık rota tablosu, CSS design token planı, tüm bileşen/store/endpoint/koleksiyon isim listeleri, Brand-Collection ayrımı notu, misafir sepeti + Firebase `authReady` stratejisi eklendi; gereksinim takip dosyası oluşturuldu. | `PROJE_YOL_HARITASI.md`, `REQUIREMENTS_CHECKLIST.md` |
| 2026-12-19 23:12 | Faz 1 tamamlandı: Nuxt 3 (`3.21.11`), Vue 3 (`3.5.48`), Pinia (`3.0.1`), TypeScript (`strict: true`) ve Vitest (`3.2.7`) kuruldu. Atomic Design klasör yapısı, `AGENTS.md`, `AI-LOG.md`, `README.md`, `.env.example`, `types/` (19 tip/arayüz) ve `tests/smoke.spec.ts` oluşturuldu. `npm install`, `npm run dev` (HTTP 200), `nuxi typecheck`, Vitest (2/2), `nuxi build` ve `nuxi generate` doğrulandı. | `package.json`, `package-lock.json`, `nuxt.config.ts`, `tsconfig.json`, `vitest.config.ts`, `app.vue`, `layouts/default.vue`, `pages/index.vue`, `AGENTS.md`, `AI-LOG.md`, `README.md`, `.env.example`, `types/*.ts`, `tests/smoke.spec.ts`, `PROJE_YOL_HARITASI.md`, `REQUIREMENTS_CHECKLIST.md` |
| 2026-12-19 23:36 | Faz 2 tamamlandı: Dokümantasyon tutarsızlıkları (26 sayfa, 33 organism, `/stores` -> `/api/stores`) giderildi. `server-api/` altında TypeScript strict Express API (15 katalog ucu + `/api/health`), 108 ürün / 12 kategori / 8 marka / 8 koleksiyon / 4 kampanya / 4 banner / 6 mağaza JSON verisi, Türkçe arama, Supertest & veri bütünlüğü testleri (12/12) eklendi ve doğrulandı. | `types/catalog.ts`, `server-api/**`, `tests/catalog-data.spec.ts`, `tests/api.spec.ts`, `package.json`, `package-lock.json`, `README.md`, `AI-LOG.md`, `PROJE_YOL_HARITASI.md`, `REQUIREMENTS_CHECKLIST.md` |
| 2026-12-20 00:35 | Faz 3 tamamlandı: `atelierrebul.com.tr` tarayıcıda incelenerek gerçek tasarım tokenları (`tokens.css`, `main.css`) çıkarıldı; 4 Layout, 16 Atom, 13 Molecule, 14 temel Organism ve `pages/index.vue` canlı önizleme sayfası geliştirildi; Vitest (22/22), `typecheck`, `nuxt build` ve `nuxt generate` doğrulandı. | `assets/css/**`, `public/images/placeholders/**`, `layouts/**`, `components/**`, `pages/index.vue`, `tests/atoms-molecules.spec.ts`, `nuxt.config.ts`, `package.json`, `package-lock.json`, `AI-LOG.md`, `PROJE_YOL_HARITASI.md`, `REQUIREMENTS_CHECKLIST.md` |
| 2026-12-20 01:12 | Faz 3 revizyonu tamamlandı: `atelierrebul.com.tr` 10 ana bölümünün tam analizi sonrası `EditorialBannerSlider`, `EditorialSplitSection`, `ArtisanalShowcase`, `SeoTextBlock` eklendi; 6 fotorealistik ürün/banner `.jpg` görseli üretilip bağlandı; test alanı `pages/ui-preview.vue` sayfasına taşındı; 4 sütun masaüstü grid ve 375px mobil fiyat taşması düzeltildi. | `public/images/products/**`, `public/images/banners/**`, `server-api/data/**`, `assets/css/tokens.css`, `components/**`, `pages/index.vue`, `pages/ui-preview.vue`, `tests/atoms-molecules.spec.ts`, `AI-LOG.md`, `PROJE_YOL_HARITASI.md`, `REQUIREMENTS_CHECKLIST.md` |
| 2026-12-20 18:35 | Yeni conversation geçişi için `PROJECT_HANDOFF.md` oluşturuldu; `README.md` ve `REQUIREMENTS_CHECKLIST.md` tutarlılık güncellemeleri yapıldı. | `PROJECT_HANDOFF.md`, `README.md`, `REQUIREMENTS_CHECKLIST.md`, `PROJE_YOL_HARITASI.md` |
| 2026-12-20 19:28 | Faz 4 tamamlandı: 24 eksik görsel referansı düzeltildi, `.gitignore` & `buildDir` (`.nuxt-build`) ayrıştırıldı, 5 Pinia store + 7 composable + modal/drawer focus trap + 8 SSR + 6 SSG sayfası + `error.vue` + Open Graph + `routeRules` eklendi ve test edildi. | `.gitignore`, `nuxt.config.ts`, `server-api/data/*.json`, `utils/focusTrap.ts`, `stores/**`, `composables/**`, `components/organisms/**`, `pages/**`, `error.vue`, `app.vue`, `tests/**` |
| 2026-12-20 20:25 | Yol haritası güncellendi: Faz 5.5 (Kapsam, Katalog ve UX Denetimi + `FEATURE_PARITY_CHECKLIST.md`) ve Faz 6 (Görsel Kalite + Final Testleri) eklendi; Faz 5 planı hazırlandı. | `PROJE_YOL_HARITASI.md`, `PROJECT_HANDOFF.md`, `REQUIREMENTS_CHECKLIST.md` |
| 2026-12-21 21:01 | Faz 5 tamamlandı ve doğrulandı: `firebase` SDK, `plugins/firebase.client.ts`, `firestore.rules`, idempotent sepet birleştirme (`utils/cartMerge.ts`), çıkışta özel durum temizliği, `useFirestoreData.ts`, 3 middleware, 13 organism, 12 CSR sayfası eklendi; Rollup `error: 4551` sorunu `@rollup/wasm-node@4.71.1` ile çözüldü; Vitest (31/31), `typecheck`, `build` ve `generate` geçti. | `package.json`, `package-lock.json`, `nuxt.config.ts`, `firestore.rules`, `plugins/**`, `utils/cartMerge.ts`, `stores/**`, `composables/**`, `middleware/**`, `components/organisms/**`, `pages/**`, `tests/**` |
| 2026-12-21 23:55 | Faz 5 kapanış düzeltmeleri tamamlandı: Yenilemede sepet/favori sayacı 0'a düşme sorunu önbellek + `<ClientOnly>` + `markAuthReady` sıralamasıyla giderildi; `firestore.indexes.json` (3 composite index) eklendi; tüm Firestore sayfalarında loading/error/empty ayrıştırıldı; sipariş durumları Türkçeleştirildi (`utils/orderStatus.ts`); yorum güncelleme (`updateReview` + inline düzenleme) eklendi; Faz 5.5 eksikleri kaydedildi. | `stores/cart.ts`, `stores/favorites.ts`, `plugins/firebase.client.ts`, `components/organisms/AppHeader.vue`, `DefaultPageShell.vue`, `AccountPageShell.vue`, `OrderHistoryList.vue`, `OrderDetailCard.vue`, `UserReviewsList.vue`, `composables/useFirestoreData.ts`, `utils/orderStatus.ts`, `firestore.indexes.json`, `pages/**`, `tests/**`, `README.md` |
| 2026-12-22 20:10 | Faz 5 canlı test regresyon düzeltmeleri tamamlandı: `AppImage` SSR tamamlanmış görsel kontrolü (`img.complete`), `firebase.client.ts` `app:mounted` sonrası hidrasyon uyumu (`AppIcon` fill mismatch giderildi), demo + Firebase yorum birleştirme, dinamik ortalama puan/yorum sayısı, `utils/dateFormat.ts` Türkçe tarih biçimlendirme ve güncel Bölüm 3 görsel benzerlik notu işlendi. | `components/atoms/AppImage.vue`, `components/organisms/ProductDetailGallery.vue`, `ProductDetailInfo.vue`, `ProductReviews.vue`, `UserReviewsList.vue`, `plugins/firebase.client.ts`, `pages/product/[id].vue`, `types/user.ts`, `utils/dateFormat.ts`, `tests/ui-regressions.spec.ts`, `README.md`, `PROJE_YOL_HARITASI.md`, `PROJECT_HANDOFF.md`, `REQUIREMENTS_CHECKLIST.md`, `AI-LOG.md` |
| 2026-12-22 20:39 | Deadlock & hidrasyon kök neden düzeltmesi: `plugins/firebase.client.ts` içindeki `appMountedPromise` kilidi kaldırıldı (`/account*` beyaz ekran düzeltildi), `ProductCard` & `ProductDetailInfo` `isClientMounted` ile `AppIcon` `fill` hidrasyon uyuşmazlığı giderildi, `uid` bazlı önbellek izolasyonu eklendi. | `plugins/firebase.client.ts`, `components/organisms/ProductCard.vue`, `ProductDetailInfo.vue`, `stores/cart.ts`, `stores/favorites.ts`, `pages/account/favorites.vue`, `tests/ui-regressions.spec.ts` |
| 2026-12-22 21:15 | Faz 5 kapatıldı: Dinamik rota parametre temizlenme yarış durumu (`[id].vue` & `[slug].vue`) giderildi; kullanıcının gerçek tarayıcı testleriyle tüm Faz 5 akışları doğrulandı (Emulator güvenlik testi yapılmadı; geç yüklenme incelemesi Faz 7'ye not edildi). | `pages/**`, `components/organisms/ProductDetailGallery.vue`, `tests/ui-regressions.spec.ts`, `README.md`, `PROJE_YOL_HARITASI.md`, `PROJECT_HANDOFF.md`, `REQUIREMENTS_CHECKLIST.md`, `AI-LOG.md` |
| 2026-12-22 21:46 | Faz 5.5.1 tamamlandı: Gerçek kaynak kodu üzerinden tüm teknik gereksinimler doğrulandı, `atelierrebul.com.tr` tarayıcı ile kapsamlı denetlendi ve `FEATURE_PARITY_CHECKLIST.md` oluşturuldu. | `FEATURE_PARITY_CHECKLIST.md` |
| 2026-12-22 22:00 | Faz 5.5.2 (Kategori & Alt Kategori Yapısı) tamamlandı: `categories.json` 5 ana + 25 alt kategori (30 kategori) olacak şekilde genişletildi, `CategoryTreeNode` tipi, `GET /api/categories/tree`, alt kategori tabanlı ürün filtreleme ve dinamik `productCount` hesaplaması eklendi; 42/42 Vitest ve `typecheck` geçti. | `types/catalog.ts`, `server-api/data/categories.json`, `server-api/src/services/catalogService.ts`, `server-api/src/routes/catalogRoutes.ts`, `tests/catalog-data.spec.ts`, `tests/api.spec.ts`, `FEATURE_PARITY_CHECKLIST.md`, `PROJE_YOL_HARITASI.md` |
| 2026-12-22 22:03 | Faz 5.5.2 (Koleksiyon Altyapısı) tamamlandı: `collections.json` 8'den 26 koleksiyona (`signature`, `collection`, `creation`) genişletildi, `CollectionKind` tipi, `GET /api/collections?kind=` filtresi ve dinamik `productCount` eklendi; 44/44 Vitest ve `typecheck` geçti. | `types/catalog.ts`, `server-api/data/collections.json`, `server-api/src/services/catalogService.ts`, `server-api/src/routes/catalogRoutes.ts`, `tests/catalog-data.spec.ts`, `tests/api.spec.ts`, `FEATURE_PARITY_CHECKLIST.md`, `PROJE_YOL_HARITASI.md` |
| 2026-12-22 22:06 | Faz 5.5.2 (Ürün Kataloğu Genişletmesi) tamamlandı: Mevcut `prod-001`..`prod-108` ve varyant ID'leri korunarak 247 yeni benzersiz ürün eklendi (`355 ürün`, `765 varyant`, `30 kategori`, `26 koleksiyon` tam kapsam); 44/44 Vitest ve `typecheck` geçti. | `server-api/data/products.json`, `tests/catalog-data.spec.ts`, `FEATURE_PARITY_CHECKLIST.md`, `PROJE_YOL_HARITASI.md` |
| 2026-12-22 22:11 | Faz 5.5.3 (Masaüstü Mega Menü İşlevleri) tamamlandı: `utils/navigationData.ts` veri kaynağı ve `MegaMenuPanel.vue` molecule bileşeni oluşturuldu; `AppHeader.vue` içindeki 8 açılır menünün tamamı 30 kategori & 26 koleksiyonla bağlandı; hover + klavye (`ArrowDown`, `Escape`, `focusout`, `aria-expanded`) eklendi; 46/46 Vitest ve `typecheck` geçti. | `utils/navigationData.ts`, `components/molecules/MegaMenuPanel.vue`, `components/organisms/AppHeader.vue`, `tests/atoms-molecules.spec.ts`, `tests/ui-regressions.spec.ts`, `FEATURE_PARITY_CHECKLIST.md`, `PROJE_YOL_HARITASI.md` |
| 2026-12-22 22:32 | Faz 5.5.3 Paketi (Mobil Navigasyon, Gelişmiş Filtreleme & Arama, Ürün Detay & Mağazada Bul) tamamlandı: `MobileMenuDrawer.vue` akordeon menü, `FilterSidebar.vue` & `queryParser.ts` (fiyat, koleksiyon, hacim, stok) + URL query senkronizasyonu, `SearchBar.vue` canlı öneri listesi, `ProductDetailInfo.vue` (`Kalıcılık`/`Yayılma`, 4 akordeon, varyant galeri/stok senkronizasyonu) ve `FindInStoreModal.vue` eklendi; 48/48 Vitest, `typecheck`, `build`, `generate` ve masaüstü/tablet/mobil tarayıcı testleri geçti. | `components/organisms/MobileMenuDrawer.vue`, `FilterSidebar.vue`, `ProductDetailInfo.vue`, `ProductDetailGallery.vue`, `FindInStoreModal.vue`, `AppHeader.vue`, `SearchBar.vue`, `pages/category/[slug].vue`, `pages/search.vue`, `pages/product/[id].vue`, `utils/filterOptions.ts`, `utils/productDetails.ts`, `composables/useProducts.ts`, `types/api.ts`, `server-api/src/**`, `tests/**`, `FEATURE_PARITY_CHECKLIST.md`, `PROJE_YOL_HARITASI.md`, `PROJECT_HANDOFF.md`, `REQUIREMENTS_CHECKLIST.md`, `AI-LOG.md` |
| 2026-12-22 22:44 | Faz 5.5 Kapanış Paketi tamamlandı: Mobil yatay taşma (`overflow-x: clip`) ve `AppImage` (`prod-049`) tembel yükleme görünürlüğü düzeltildi; `AddressModal` telefon/posta kodu/düzenleme, `cart` kupon/hediye paketi/notu ve `GuestCheckoutForm` + `OrderConfirmationCard` misafir/üye ödeme akışı tamamlandı; 50/50 Vitest, `typecheck`, `build`, `generate` ve canlı 355 ürünlü tarayıcı E2E testleri geçti. | `assets/css/main.css`, `components/atoms/AppImage.vue`, `components/organisms/{AddressModal,AddressBook,CheckoutSummary,GuestCheckoutForm,OrderConfirmationCard}.vue`, `pages/{cart,checkout,account/addresses,order-confirmation/[id]}.vue`, `stores/cart.ts`, `composables/useCart.ts`, `types/order.ts`, `utils/cartExtras.ts`, `tests/**`, `*.md` |
| 2026-12-22 22:59 | Faz 6 (Görsel Kalite & Katalog Galerileri) tamamlandı: 10 yeni özgün stüdyo ürün görseli ve 2 yeni banner görseli (`14 ürün + 4 banner = 18 görsel`) üretildi; 355 ürünün tamamına 3 farklı görselli çok açılı galeri, 4 banner/kampanya ve 4 slaytlı editoryal vitrin bağlandı; `CollectionHero` `z-index` ve sıralama kutusu hizalaması düzeltildi; 50/50 Vitest, `typecheck`, `build`, `generate` ve 1440/768/375px tarayıcı denetimi geçti. | `public/images/{products,banners}/*.jpg`, `server-api/data/*.json`, `pages/index.vue`, `pages/category/[slug].vue`, `components/organisms/CollectionHero.vue`, `tests/catalog-data.spec.ts`, `*.md` |
| 2026-12-22 23:20 | Faz 7 (Final Teknik Doğrulama) tamamlandı: `package.json` `EOVERRIDE` düzeltildi; geçici dizinde temiz `npm install` (`850` paket, exit 0) + `test` (`50/50`) + `typecheck` (0) + `build` + `generate` doğrulandı; `plugins/firebase.client.ts` paralel sync, `HeroCarousel` LCP/CLS=0 ve görsel sıkıştırma (~%80 küçültme) ile Lighthouse Masaüstü **Perf 98 / A11y 93 / BP 100 / SEO 100** ve Mobil **Perf 75** ölçüldü; 375px mobil header taşması (`AppHeader.vue`) giderildi; `firebase-tools` eksikliği nedeniyle Emulator testi çalıştırılamadığı kaydedildi. | `package.json`, `nuxt.config.ts`, `plugins/firebase.client.ts`, `components/organisms/HeroCarousel.vue`, `components/organisms/AppHeader.vue`, `pages/index.vue`, `public/images/**/*.jpg`, `REQUIREMENTS_CHECKLIST.md`, `PROJE_YOL_HARITASI.md`, `PROJECT_HANDOFF.md`, `AI-LOG.md` |

| 2026-12-23 20:32 | **Claude Code Proje Devri:** `Kolonya 80°` ve `Parfüm` mega menü/katalog hizalamaları (`355` ürün / `742` varyant / `33` kategori / `27` koleksiyon / `12` mağaza) ve çapraz kategori galeri düzeltmeleri sonrası tüm devir belgeleri senkronize edildi; kalan 7 menü/alt kategori doğrulaması, özgün görsel genişletmesi (`HTTP 429`/`503`), Firebase Emulator testi ve Mobil Lighthouse (`>= 80`) hedefleri devredildi. | `PROJECT_HANDOFF.md`, `README.md`, `PROJE_YOL_HARITASI.md`, `REQUIREMENTS_CHECKLIST.md`, `FEATURE_PARITY_CHECKLIST.md`, `AI-LOG.md` |
| 2026-12-23 | Paket 1–5: hata düzeltmeleri, menü/kategori, katalog ve filtreler, görseller, referans düzeni (ayrıntı `AI-LOG.md`). | uygulama kodu, `docs/` |
| 2026-12-24 | Alt bilgi sayfaları, giriş/sepet/ödeme düzeni, Emulator denemeleri, ortak filtre paneli ve sıralama. | uygulama kodu, `tests/` |
| 2026-12-24 | Tüm doğrulamalar yeniden çalıştırıldı, Lighthouse ölçüldü, yedi doküman kaynak koduyla eşitlendi. | `*.md` |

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
