# PROJECT_HANDOFF.md — Conversation Geçiş ve Proje Devir Belgesi

**Hazırlanma Tarihi:** 2026-12-20  
**Proje:** Web Programlama Dönem Projesi — Atelier Rebul E-Ticaret Sitesi Ön Yüz Klonu (`atelier-rebul-clone`)  
**Hedef Site:** [https://www.atelierrebul.com.tr/](https://www.atelierrebul.com.tr/)  
**Mevcut Aşama:** Faz 0, Faz 1, Faz 2, Faz 3 (revizyon dahil), Faz 4 ve **Faz 5 KAPATILDI** (tüm canlı tarayıcı testleri doğrulandı). **Sıradaki Adım: Faz 5.5** (Güncel gereksinim belgesi esas alınarak Kapsam, Katalog ve Kullanıcı Denetimi).

> [!IMPORTANT]
> **Çalışma Ortamı & Süreç Kuralı:**
> - Kullanıcı VS Code üzerinden **Nuxt Frontend (`http://localhost:3000`)** ve **Express API (`http://localhost:3001`)** sunucularını çalıştırmaktadır. **Kullanıcının açık süreçleri kesinlikle izinsiz kapatılmamalıdır.**
> - `scripts/ensure-port.mjs` portu kilitler: Nuxt her zaman `3000`, Express API her zaman `3001` portunu kullanır.
> - `nuxt.config.ts` `buildDir` ayarı `build`/`generate` komutlarında `.nuxt-build` kullanır; böylece çalışan `dev` sunucusunun `.nuxt` klasörüyle çakışmaz.
> - GitHub uzak deposu (`origin` → `main`) tanımlanmıştır; push işlemi proje tamamlanana kadar ertelenmiştir. **Firebase projesi / `.env` yapılandırması** Faz 5'te kurulacaktır.

---

## 1. Projenin Amacı ve Zorunlu Teknoloji Yığını

`proje_gereksinimleri.pdf` kapsamında gerçek bir e-ticaret sitesinin (`atelierrebul.com.tr`) ön yüzünü yalnızca ana sayfa değil tüm sayfa, modal ve çekmeceleriyle yeniden geliştirmek:

- **Framework:** Nuxt 3 (`3.x`, Nuxt 4'e geçilmez; çalışan sürüm `3.21.11`, Nitro `2.14.0`, Vite `7.3.8`)
- **UI & Script:** Vue 3 Composition API — tüm `.vue` dosyalarında yalnızca `<script setup lang="ts">` (Options API yasak)
- **Tip Güvenliği:** TypeScript `strict: true`, `noImplicitAny: true`, `noUncheckedIndexedAccess: true` (açık `any`, `@ts-ignore`, `@ts-expect-error` yasak)
- **Durum Yönetimi:** Pinia (`^3.0.1` + `@pinia/nuxt@^0.10.1`)
- **Katalog API:** Öğrenci tarafından yazılan Express sunucusu (`server-api/`, port `3001`) + yerel `server-api/data/*.json` (`json-server` yasak)
- **Kullanıcı Verisi (Faz 5):** Firebase Authentication + Cloud Firestore (`plugins/firebase.client.ts` + güvenlik kuralları)
- **Mimari:** Atomic Design ([Brad Frost Chapter 2](https://atomicdesign.bradfrost.com/chapter-2/))
- **Test:** Vitest (`^3.1.1` / `3.2.7`) + `@vue/test-utils` + `supertest` + `happy-dom`
- **Etik & Telif:** API scraping yapılmaz. *(Öğretim üyesi güncellemesi: Referans sitedeki orijinal ürün ve banner görsellerinin eğitim projesinde kullanılmasına izin verilmiştir; mevcut geçici AI görsellerin orijinal görsellerle değiştirilmesi Faz 6'da yapılacaktır.)*

---

## 2. `proje_gereksinimleri.pdf` Asgari Sayısal Gereksinimleri

| Gereksinim | Asgari | Mevcut Durum |
| :--- | :---: | :--- |
| Sayfa (`pages/`) | 15 | **14 aktif** (8 SSR + 6 SSG; `ui-preview.vue` hariç) — Faz 5'te 26 sayfaya tamamlanacak |
| Template / Layout (`layouts/`) | 4 | **4/4 Tamamlandı** (`default`, `auth`, `checkout`, `account`) |
| Atom (`components/atoms/`) | 15 | **16/16 Tamamlandı** |
| Molecule (`components/molecules/`) | 12 | **13/13 Tamamlandı** |
| Organism (`components/organisms/`) | 8 | **31/33 Tamamlandı** (asgari 8 sağlandı; kalan Faz 5 hesap/ödeme organism'leri) |
| Pinia Store (`stores/`) | 5 | **5/5 Tamamlandı** (`auth`, `cart`, `favorites`, `catalog`, `ui`) |
| Composable (`composables/`) | 6 | **7/7 Tamamlandı** (`useProducts`, `useCart`, `useAuth`, `useFavorites`, `useDebounce`, `useFormValidation`, `useToast`) |
| Route Middleware (`middleware/`) | 3 | 0 (Faz 5'te: `auth`, `guest`, `cart-not-empty`) |
| Dinamik / İç İçe Rota | 4 | **4/6 Tamamlandı** (`category/[slug]`, `product/[id]`, `collections/[slug]`, `brands/[slug]`) |
| Express Endpoint | 12 | **15 katalog ucu + `/api/health` Tamamlandı** |
| Firebase Koleksiyonu | 4 | 0 (Faz 5'te: `users`, `carts`, `orders`, `favorites`, `addresses`, `reviews`) |
| Render Modu (`SSR / SSG / CSR`) | 6 / 4 / 2 | Planlanan: `8 / 6 / 12` · Mevcut: **8 / 6 / 0** |
| TypeScript Tip / Arayüz (`types/`) | 12 | **20/20 Tamamlandı** |
| Responsive Kırılım | 3 | **3/3 Tamamlandı** (Mobil `375px`, Tablet `768px`, Masaüstü `1440px`) |
| Form Doğrulaması | 4 form | `ContactFormSection` + `AuthModal` + `AddressModal` + `NewsletterForm` aktif; kalan sayfa formları Faz 5'te |
| Git Commit Geçmişi | 50 | Artımlı yerel commitler devam ediyor (`main` dalı) |
| `AI-LOG.md` | 10 kayıt | **7** gerçek kayıt |

---

## 3. Tamamlanan Fazların Özeti

- **Faz 0 (Analiz & Envanter):** `atelierrebul.com.tr` envanteri, 26 sayfalık rota/layout/render modu tablosu, bileşen/endpoint/koleksiyon isim listeleri, `Brand` vs `Collection` ayrımı notu, misafir sepeti (`localStorage` + Firestore merge) ve Firebase `authReady` stratejisi planlandı (`PROJE_YOL_HARITASI.md`, `REQUIREMENTS_CHECKLIST.md`).
- **Faz 1 (İskelet & Kurallar):** Git, Nuxt 3, Vue 3, Pinia, TypeScript `strict: true`, Vitest, `AGENTS.md`, `AI-LOG.md`, `README.md`, `.env.example` ve `types/*.ts` (20 tip/arayüz) kuruldu.
- **Faz 2 (Express API):** `server-api/` altında `routes`, `services`, `middleware`, `utils`, `data` katmanları oluşturuldu. 108 ürün, 12 kategori, 8 kurgusal marka, 8 koleksiyon, 4 kampanya, 4 banner, 6 mağaza JSON verisi ve 15 işlevsel katalog endpoint'i (+ `/api/health`) yazıldı. Türkçe karakter duyarsız arama, parametre doğrulama ve Supertest testleri doğrulandı.
- **Faz 3 & Revizyon (Atomic Design UI & Görsel Eşleştirme):**
  - `atelierrebul.com.tr` tarayıcı üzerinden `1440px`, `768px`, `375px` görünümlerinde incelenip `assets/css/tokens.css` ve `main.css` doğrulandı (`#ffffff`, `#f4f2ef`, `#333333` header, `#522c13` artisanal, `#efe6db`, `#FAF8F7`, `EB Garamond` + `Work Sans`, `1350px` container, `1:1` kart oranı, `border-radius: 0`).
  - 4 Layout, 16 Atom, 13 Molecule, 18 Organism geliştirildi.
  - 6 fotorealistik stüdyo ürün & banner `.jpg` görseli üretilip `public/images/` altına kondu ve JSON verilerine bağlandı.
  - `pages/index.vue` hedef site bölümleriyle (Duyuru geri sayım, Header + 9 nav, HeroCarousel, EditorialBannerSlider, 2x EditorialSplitSection, 3 sekmeli ürün karuseli, ArtisanalShowcase, SeoTextBlock, AppFooter) eşleştirildi; test butonları `pages/ui-preview.vue` sayfasına taşındı.

---

## 4. Mevcut Dosya ve Klasör Mimarisi

```text
.
├── assets/css/                     # tokens.css, main.css
├── components/
│   ├── atoms/ (16 .vue)            # AppAvatar, AppBadge, AppButton, AppCheckbox, AppDivider, AppIcon, AppImage, AppInput, AppLabel, AppPrice, AppRadio, AppRating, AppSkeleton, AppSpinner, AppTag, AppTextarea
│   ├── molecules/ (13 .vue)        # Breadcrumb, CartItemRow, EmptyState, FilterChip, FormField, NewsletterForm, PaginationControls, ProductPrice, QuantitySelector, RatingSummary, ScentNotesList, SearchBar, VariantSelector
│   └── organisms/ (18 .vue)        # AddressModal, AppFooter, AppHeader, ArtisanalShowcase, AuthModal, CheckoutSummary, EditorialBannerSlider, EditorialSplitSection, FilterDrawer, FilterSidebar, HeroCarousel, MiniCartDrawer, MobileMenuDrawer, ProductCard, ProductGrid, QuickViewModal, SeoTextBlock, ToastContainer
├── layouts/ (4 .vue)               # default.vue, auth.vue, checkout.vue, account.vue
├── pages/ (2 .vue)                 # index.vue (SSR), ui-preview.vue
├── public/images/
│   ├── banners/                    # hero-1.jpg, hero-2.jpg
│   ├── products/                   # perfume-1.jpg, cologne-1.jpg, candle-1.jpg, diffuser-1.jpg
│   └── placeholders/               # SVG yer tutucular
├── scripts/ensure-port.mjs         # 3000 (Nuxt) & 3001 (API) port koruma betiği
├── server-api/
│   ├── tsconfig.json               # Strict TS (../types paylaşımı)
│   ├── data/                       # products.json (108), categories.json (12), brands.json (8), collections.json (8), campaigns.json (4), banners.json (4), stores.json (6)
│   └── src/                        # app.ts, index.ts, routes/, services/, middleware/, utils/
├── types/                          # api.ts, catalog.ts, product.ts, user.ts, order.ts, index.ts
├── tests/                          # smoke.spec.ts, catalog-data.spec.ts, api.spec.ts, atoms-molecules.spec.ts
├── stores/ composables/ middleware/ plugins/ utils/  # (.gitkeep — Faz 4–5'te doldurulacak)
├── AGENTS.md, AI-LOG.md, PROJE_YOL_HARITASI.md, REQUIREMENTS_CHECKLIST.md, README.md, .env.example
└── nuxt.config.ts, tsconfig.json, vitest.config.ts, package.json, package-lock.json
```

---

## 5. Atomic Design Kuralları ve Bağımlılık Yönü
- **Yalnızca yukarı doğru bağımlılık:** `Atom → Molecule → Organism → Layout (Template) → Page`.
- **Atomlar & Molecule'ler:** Pinia store, `useFetch`/`useAsyncData`, `$fetch` veya üst katman bileşeni içe aktaramaz (`tests/atoms-molecules.spec.ts` bunu otomatik test eder).
- **Layout'lar:** Veri çekmez, yalnızca yerleşim ve `<slot />` sağlar.

---

## 6. Express API Endpoint'leri ve Veri Modelleri
- **Paylaşılan Modeller (`types/`):** `ApiError`, `ApiResponse<T>`, `PaginationMeta`, `PaginatedResponse<T>`, `ProductSortOption`, `ProductQueryParams`, `ScentNotes`, `ProductVariant`, `Product`, `Category`, `Brand`, `Collection`, `Campaign`, `Banner`, `StoreLocation`, `UserProfile`, `Address`, `Review`, `CartItem`, `ShippingMethod`, `OrderStatus`, `Order`.
- **Endpoint'ler (`http://localhost:3001/api`):**
  - `/health` *(sağlık kontrolü)*
  - `/products` *(filtre/sıralama/sayfalama)*, `/products/featured`, `/products/:id`, `/products/:id/related`
  - `/categories`, `/categories/:slug`
  - `/brands`, `/brands/:slug` *(8 kurgusal marka; Brand vs Collection ayrıdır — hocaya sorulacak not `PROJE_YOL_HARITASI.md` içinde)*
  - `/collections`, `/collections/:slug`
  - `/campaigns`, `/banners`, `/stores`
  - `/search` *(Türkçe karakter duyarsız + filtre/sıralama/sayfalama)*, `/search/suggestions`

---

## 7. Kurulu Paketler ve Sürümleri (`package.json`)
- **Dependencies:** `nuxt@^3.16.2`, `vue@^3.5.13`, `vue-router@^4.5.0`, `@pinia/nuxt@^0.10.1`, `pinia@^3.0.1`, `express@^5.3.0`, `cors@^2.8.6`, `dotenv@^18.0.10`
- **DevDependencies:** `typescript@^5.8.2`, `vue-tsc@^2.2.8`, `vitest@^3.1.1`, `@vitejs/plugin-vue@^5.2.3`, `@vue/test-utils@^2.6.0`, `happy-dom@^17.4.4`, `supertest@^7.3.2`, `@types/supertest@^7.2.1`, `tsx@^4.23.16`, `@types/express@^5.0.6`, `@types/cors@^2.8.19`, `@types/node@^26.6.12`

---

## 8. Gerçek Test Sonuçları (Faz 3 Revizyon Sonu)
- **`npm.cmd run typecheck`:** `nuxt typecheck && tsc --noEmit -p server-api/tsconfig.json` — **0 hata** ✅
- **`npm.cmd test` (Vitest):** **4 dosya, 22 test geçti** (`smoke` 2, `catalog-data` 3, `atoms-molecules` 10, `api` 7) ✅
- **`npm.cmd run build`:** SSR Nitro server derlemesi (`.output/server/index.mjs`) — **exit code 0** ✅
- **`npm.cmd run generate`:** Statik üretim (`.output/public`) — **exit code 0** ✅
- **Açık `any` / `@ts-ignore` taraması:** Tüm `.ts` ve `.vue` kaynaklarında **0 eşleşme** ✅

---

## 9. Bilinen Hatalar, Eksiklikler ve Geçici Çözümler
1. **PowerShell `npm.ps1` ExecutionPolicy:** Windows PowerShell'de `npm` yerine `npm.cmd` / `npx.cmd` kullanılmaktadır.
2. **Nitro `EPERM: symlink` Uyarısı:** Windows'ta Developer Mode kapalı olduğu için `nuxi build` sırasında `.output/server/node_modules` symlink uyarısı çıkar ancak fallback kopyalama ile build başarıyla tamamlanır.
3. **`nuxt.config.ts` `crawlLinks: false`:** Faz 4–5 sayfaları (`/category/*`, `/about`, `/stores` vb.) henüz oluşturulmadığı için `nuxi generate` sırasında eksik linklerin 404 verip build'i kırmasını önlemek amacıyla geçici olarak `nitro.prerender.crawlLinks: false` ayarlanmıştır; Faz 4'te SSG sayfaları eklenince açılacaktır.
4. **Görsel & Link Eksikleri:** Header/footer alt rotaları Faz 4–5'te eklenecektir (şu an 404). Express API (`npm run api`) `tsx` ile çalıştığı için `products.json`/`banners.json` güncellemelerinden sonra kullanıcı tarafından bir kez yeniden başlatılmalıdır.
5. **Faz 3'te Ertelenen Görsel İyileştirmeler:** Final (Faz 6) aşamasında hedef siteyle ek görsel cila ve Lighthouse/erişilebilirlik iyileştirmeleri yeniden değerlendirilecektir.

---

## 10. Kalan Fazlar (Faz 5, 5.5, 6, 7)
- **Faz 5 (SIRADAKİ ADIM):** Firebase Auth + Firestore (`plugins/firebase.client.ts`, `authReady` Promise'i, `firestore.rules`), `localStorage` misafir sepeti → Firestore merge, 3 Route Middleware (`auth`, `guest`, `cart-not-empty`), Kimlik/Sepet/Çok Adımlı Ödeme/Sipariş Onayı/İç İçe Hesap sayfaları (12 CSR sayfa) + 4+ form doğrulama.
- **Faz 5.5 (Kapsam, Katalog ve UX Denetimi):** Güncellenmiş gereksinim belgesi Bölüm 3 doğrultusunda artırılan görsel benzerlik beklentisi esas alınarak Atelier Rebul sistematik incelemesi, kategori/ürün/varyant/koku notası/fiyat filtresi kapsamının hedef siteye eşdeğer genişletilmesi, hover alt menüler/dropdown/modal/drawer/galeri tamamlama, **misafir alışveriş/ödeme akışı**, **adres formunda telefon ve posta kodu alanları**, üye/misafir ödeme akışı karşılaştırması ve `FEATURE_PARITY_CHECKLIST.md` oluşturulması.
- **Faz 6 (Görsel Kalite & Final Testleri):** Tekrarlanan görsellerin özgün fotorealistik AI görselleriyle değiştirilmesi, çok açılı ürün galerileri, banner/kategori görselleri, tüm görsel yollarının testi, fonksiyonel/responsive/erişilebilirlik/Lighthouse ≥ 80/SSR-SSG-CSR/temiz `npm install` doğrulamaları, 50+ commit, `AI-LOG.md` (≥10), `README.md`, `AGENTS.md`, 2 sayfa rapor, 3–5 dk demo videosu, GitHub private repo yüklemesi.
- **Faz 7 (Opsiyonel Bonus):** Çoklu dil (`i18n`), karanlık tema, canlı yayın (deploy), **bazı sayfalarda gözlemlenen geç yüklenme için performans incelemesi**.

---

## 11. Bir Sonraki Conversation Nasıl Başlamalı?
Yeni conversation'da kullanıcı ilgili faz onayını verdiğinde:
1. `PROJECT_HANDOFF.md` ve `AGENTS.md` okunarak bağlam yüklenir.
2. Sıradaki faz (`Faz 5` / `Faz 5.5` / `Faz 6`) onaylı plana göre uygulanır.
