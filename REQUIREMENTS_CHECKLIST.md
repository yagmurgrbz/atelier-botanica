# Gereksinim Kontrol Listesi (Requirements Checklist)

**Kaynak Belge:** [Web Programlama – Dönem Projesi Gereksinim Belgesi.pdf](./Web%20Programlama%20%E2%80%93%20D%C3%B6nem%20Projesi%20Gereksinim%20Belgesi.pdf)  
**Yol Haritası:** [PROJE_YOL_HARITASI.md](./PROJE_YOL_HARITASI.md)  
**Son Güncelleme:** 2026-12-23

> Bu dosya geliştirme boyunca her faz sonunda güncellenir. Durum kodları: `⬜ Bekliyor` · `🟡 Devam Ediyor` · `✅ Tamamlandı` · `⚠️ Netleştirilecek`

---

## 1. Asgari Sayısal Gereksinimler

| # | Gereksinim | Asgari | Planlanan | Mevcut | Durum | İlgili Dosya Yolları | Doğrulama Sonucu |
| :-: | :--- | :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | Sayfa (`pages/`) | 15 | 26 | 29 | ✅ Tamamlandı | `pages/` (8 SSR + 9 SSG + 12 CSR; `ui-preview.vue` hariç) | Tüm 29 sayfa `build` ve `generate` ile doğrulandı; hedef site kapsamı denetlendi |
| 2 | Template / Layout (`layouts/`) | 4 | 4 | 4 | ✅ Tamamlandı | `layouts/{default,auth,checkout,account}.vue` | 4 layout geliştirildi; veri çekme yok |
| 3 | Atom bileşeni | 15 | 16 | 16 | ✅ Tamamlandı | `components/atoms/*.vue` | 16 atom geliştirildi ve test edildi |
| 4 | Molecule bileşeni | 12 | 14 | 14 | ✅ Tamamlandı | `components/molecules/*.vue` | 14 molecule geliştirildi ve test edildi |
| 5 | Organism bileşeni | 8 | 33 | 47 | ✅ Asgari Sağlandı | `components/organisms/*.vue` | 47 organism geliştirildi (`FindInStoreModal`, `GuestCheckoutForm` dahil) |
| 6 | Pinia Store | 5 | 5 | 5 | ✅ Tamamlandı | `stores/{auth,cart,favorites,catalog,ui}.ts` | Firestore sync & logout temizliği eklendi |
| 7 | Composable | 6 | 7 | 8 | ✅ Tamamlandı | `composables/*.ts` | 7 temel + `useFirestoreData.ts` |
| 8 | Route Middleware | 3 | 3 | 3 | ✅ Tamamlandı | `middleware/{auth,guest,cart-not-empty}.ts` | 3 middleware oluşturuldu ve derlendi |
| 9 | Dinamik / İç İçe Rota | 4 | 6 | 6 | ✅ Tamamlandı | `category/[slug]`, `product/[id]`, `collections/[slug]`, `brands/[slug]`, `order-confirmation/[id]`, `account/orders/[id]` | 6 dinamik/iç içe rota oluşturuldu |
| 10 | Express Endpoint | 12 | 15 | 16 | ✅ Tamamlandı | `server-api/src/routes/catalogRoutes.ts` | `/api/health` hariç 16 katalog ucu (`/api/categories/tree` dahil) Supertest ile doğrulandı |
| 11 | Firebase Koleksiyonu | 4 | 6 | 6 | ✅ Canlı Manuel Doğrulandı | `firestore.rules`, `firestore.indexes.json`, `plugins/firebase.client.ts` | Rules Playground + 2 test hesabı + `ORD-317225-8V2` ile canlı doğrulandı (Emulator kullanılmadı) |
| 12 | Render Modu Dağılımı (SSR / SSG / CSR) | 6 / 4 / 2 | 8 / 6 / 12 | 8 / 9 / 12 | ✅ Tamamlandı | `nuxt.config.ts` (`routeRules`) | `8 SSR + 9 SSG + 12 CSR` doğrulandı |
| 13 | TypeScript Tip / Arayüz | 12 | 20 | 27 | ✅ Tamamlandı | `types/*.ts` | 23 interface + 4 type; `npm run typecheck` 0 hata |
| 14 | Responsive Kırılım | 3 | 3 | 3 | ✅ Tamamlandı | `assets/css/tokens.css`, `components/` | 375px, 768px, 1440px tarayıcıda incelendi |
| 15 | Form Doğrulaması | 4 form | 5+ form | 6 form | ✅ Tamamlandı | `AuthForm`, `ForgotPasswordForm`, `ProfileForm`, `PaymentSimulationForm`, `ContactFormSection`, `AddressModal` | İstemci doğrulamaları aktif |
| 16 | Git Commit Geçmişi | 50 | 50+ | 61+ | ✅ Tamamlandı | `.git/` | Faz 0–7 ve kapsam tamamlama yerel commitleri (`main` dalı) |

---

## 2. Mimari, Teknoloji ve Veri Katmanı Kuralları

| # | Kural / Gereksinim | Durum | İlgili Dosya Yolları | Doğrulama Sonucu |
| :-: | :--- | :---: | :--- | :--- |
| 17 | Hedef site (`atelierrebul.com.tr`) öğretim üyesi onayı | ⚠️ Netleştirilecek | `PROJE_YOL_HARITASI.md` | Kullanıcı hocadan onay alacak |
| 18 | 8 Marka vs Koleksiyon ayrımı (`Brand` / `Collection` ayrı modeller; hocayla netleştirme) | ⚠️ Netleştirilecek | `PROJE_YOL_HARITASI.md`, `types/brand.ts`, `types/collection.ts` | Ayrım planlandı, hoca onayı bekleniyor |
| 19 | Vue 3 `<script setup lang="ts">` zorunluluğu (Options API yok) | ✅ Tamamlandı | `components/`, `pages/`, `layouts/` | Script içeren tüm `.vue` dosyalarında `<script setup lang="ts">` doğrulandı (`layouts/default.vue` ve `layouts/auth.vue` yalnızca template+style) |
| 20 | TypeScript `strict: true` ve sıfır açık `any` | ✅ Tamamlandı | `tsconfig.json`, `types/*.ts` | `nuxi typecheck` 0 hata |
| 21 | Atomic Design yukarı yönlü bağımlılık kuralı | ✅ Tamamlandı | `AGENTS.md`, `components/`, `tests/atoms-molecules.spec.ts` | Atom/Molecule katman uyumu Vitest ile doğrulandı |
| 22 | Express sunucusu (`json-server` yok, ≥100 ürün alt sınırı, ≥10 kategori, ≥8 marka/seri, ≥2 uçta filtre/sıralama/sayfalama; 100 ürün üst sınır değildir) | ✅ Tamamlandı | `server-api/` | 355 ürün (765 varyant), 30 kategori, 8 marka, 26 koleksiyon, 12 mağaza; Supertest ile doğrulandı |
| 23 | Standart tipli Express response ve tutarlı HTTP hata kodları + CORS + query doğrulama | ✅ Tamamlandı | `server-api/src/` | `ApiResponse<T>` / `PaginatedResponse<T>`, `400/404/500`, CORS doğrulandı |
| 24 | Misafir sepeti (`localStorage`) + giriş sonrası Firestore sepet birleştirme | ✅ Doğrulandı | `stores/cart.ts`, `utils/cartMerge.ts` | Idempotent `mergeCartItems` + canlı test doğrulandı |
| 25 | Firebase Auth initialization (`authReady`) & middleware yarış durumu önleme | ✅ Doğrulandı | `plugins/firebase.client.ts`, `stores/auth.ts`, `middleware/` | `syncWithFirestore` sonrası `markAuthReady` + önbellek |
| 26 | Firestore güvenlik kuralları (yalnızca kendi verisine erişim) | ✅ Canlı Manuel Doğrulandı | `firestore.rules`, `firestore.indexes.json` | Console Rules Playground + 2 kullanıcı ile doğrulandı (Emulator yok) |
| 27 | Gizli anahtarlar repoda ve AI bağlamında yok (`.env.example` mevcut) | ✅ Tamamlandı | `.env.example`, `.gitignore` | `.gitignore` `.env*` hariç tutuyor; `.env.example` oluşturuldu |
| 28 | Tüm açık sayfalarda `useSeoMeta` / `useHead` + loading/error/empty state | ✅ Tamamlandı (Faz 4) | `pages/*.vue` | Tüm 14 SSR/SSG sayfasında `useSeoMeta` + Open Graph ve loading/error/empty ekranları mevcut |
| 29 | `nuxt build` ve `nuxt generate` hatasız + sıfır hidrasyon hatası | ✅ Tamamlandı (Faz 5) | `nuxt.config.ts`, `plugins/firebase.client.ts` | `build`/`generate` hatasız; hidrasyon, görsel ve rota geçişleri canlı tarayıcıda doğrulandı |
| 30 | Marka adı (**Atelier Botanica**), kullanım izni bulunan orijinal ürün/kampanya görselleri ile özgün görsellerin kullanımı, API scraping ve gerçek ödeme yasağı | ✅ Güncellendi | `AGENTS.md`, `public/`, `server-api/data/` | Güncel PDF Bölüm 3 ile hizalandı: yalnızca AI görsel zorunluluğu kaldırıldı, scraping/gerçek ödeme yasağı ve Firebase güvenliği korundu |

---

## 3. Yapay Zeka Yönetimi, Dokümantasyon ve Teslim

| # | Gereksinim | Durum | İlgili Dosya Yolları | Doğrulama Sonucu |
| :-: | :--- | :---: | :--- | :--- |
| 31 | `AGENTS.md` (kurallar, bağımlılık yönü, TS kuralları, yasaklar) | ✅ Tamamlandı | `AGENTS.md` | Faz 1'de oluşturuldu ve doğrulandı |
| 32 | `AI-LOG.md` (en az 10 anlamlı kayıt) | ✅ Tamamlandı | `AI-LOG.md` | 16 gerçek kayıt eklendi |
| 33 | `README.md` (seçim gerekçesi, kurulum, klasör yapısı, render tablosu, sayfalar, eksikler) | ✅ Tamamlandı | `README.md` | Güncel klasör yapısı, kurulum ve sayfa/render tablosu doğrulandı |
| 34 | Demo videosu (3–5 dk, yan yana karşılaştırma + ana akış) | ⬜ Bekliyor | - | Kullanıcı tarafından teslim öncesi çekilecek |
| 35 | Kısa rapor (en çok 2 sayfa) | ⬜ Bekliyor | - | Kullanıcı tarafından teslim öncesi hazırlanacak |
| 36 | Temiz `npm install` sonrası 1–2 komutla çalışma | ✅ Doğrulandı | `package.json` | Ayrı geçici dizinde temiz `npm install` (850 paket, exit 0) + `test` + `typecheck` + `build` + `generate` doğrulandı |
| 37 | Hedef site kapsam & UX denetimi (`FEATURE_PARITY_CHECKLIST.md`) | ✅ Tamamlandı | `FEATURE_PARITY_CHECKLIST.md` | Faz 5.5 kapsamında oluşturuldu ve doğrulandı |

---

## 4. Bonus Hedefleri (En Çok +10 Puan)

| # | Bonus Kalemi | Durum | İlgili Dosya Yolları | Doğrulama Sonucu |
| :-: | :--- | :---: | :--- | :--- |
| B1 | Birim testleri (Vitest) — her faz sonunda artımlı | ✅ Tamamlandı | `tests/*.spec.ts`, `vitest.config.ts` | 7 dosya, 50/50 test geçti (`smoke`, `catalog-data`, `cart-merge-auth-rules`, `ui-regressions`, `stores-composables`, `atoms-molecules`, `api`) |
| B2 | Lighthouse performans skoru ≥ 80 | 🟡 Kısmen Sağlandı | `nuxt.config.ts`, `HeroCarousel.vue` | Production build: Masaüstü **Perf 98** (A11y 93, BP 100, SEO 100, CLS 0); Mobil **Perf 75** (CLS 0, FCP 1.4s, LCP 5.5s — 80 hedefinin 5 puan altında) |
| B3 | Erişilebilirlik iyileştirmeleri (ARIA, klavye, kontrast) | ✅ Uygulandı (Faz 3) | `components/`, `assets/css/` | Escape kapatma, `role="dialog"`, `aria-modal`, `:focus-visible` eklendi |
| B4 | Çoklu dil (`i18n`) *(Opsiyonel Faz 7)* | ⬜ Bekliyor | - | Opsiyonel |
| B5 | Karanlık tema *(Opsiyonel Faz 7)* | ⬜ Bekliyor | - | Opsiyonel |
| B6 | Canlı yayın (Deploy) *(Opsiyonel Faz 7)* | ⬜ Bekliyor | - | Opsiyonel |
