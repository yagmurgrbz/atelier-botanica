# Gereksinim Kontrol Listesi (Requirements Checklist)

**Kaynak Belge:** [proje_gereksinimleri.pdf](./proje_gereksinimleri.pdf)  
**Yol Haritası:** [PROJE_YOL_HARITASI.md](./PROJE_YOL_HARITASI.md)  
**Son Güncelleme:** 2026-12-19

> Bu dosya geliştirme boyunca her faz sonunda güncellenir. Durum kodları: `⬜ Bekliyor` · `🟡 Devam Ediyor` · `✅ Tamamlandı` · `⚠️ Netleştirilecek`

---

## 1. Asgari Sayısal Gereksinimler

| # | Gereksinim | Asgari | Planlanan | Mevcut | Durum | İlgili Dosya Yolları | Doğrulama Sonucu |
| :-: | :--- | :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | Sayfa (`pages/`) | 15 | 26 | 14 | 🟡 Devam Ediyor | `pages/` (8 SSR + 6 SSG; `ui-preview.vue` hariç) | `ui-preview.vue` zorunlu sayfa sayısına dahil edilmez |
| 2 | Template / Layout (`layouts/`) | 4 | 4 | 4 | ✅ Tamamlandı | `layouts/{default,auth,checkout,account}.vue` | 4 layout geliştirildi; veri çekme yok |
| 3 | Atom bileşeni | 15 | 16 | 16 | ✅ Tamamlandı | `components/atoms/*.vue` | 16 atom geliştirildi ve test edildi |
| 4 | Molecule bileşeni | 12 | 13 | 13 | ✅ Tamamlandı | `components/molecules/*.vue` | 13 molecule geliştirildi ve test edildi |
| 5 | Organism bileşeni | 8 | 33 | 31 | ✅ Asgari Sağlandı (Devam Ediyor) | `components/organisms/*.vue` | 31 organism geliştirildi (Faz 4 sayfa & kabuk bileşenleri dahil) |
| 6 | Pinia Store | 5 | 5 | 5 | ✅ Tamamlandı | `stores/{auth,cart,favorites,catalog,ui}.ts` | `cart` validasyonları ve store testleri geçti |
| 7 | Composable | 6 | 7 | 7 | ✅ Tamamlandı | `composables/*.ts` | 7 composable geliştirildi ve doğrulandı |
| 8 | Route Middleware | 3 | 3 | 0 | ⬜ Bekliyor | `middleware/{auth,guest,cart-not-empty}.ts` | Faz 5'te eklenecek |
| 9 | Dinamik / İç İçe Rota | 4 | 6 | 4 | ✅ Asgari Sağlandı (Devam Ediyor) | `pages/category/[slug].vue`, `pages/product/[id].vue`, `pages/collections/[slug].vue`, `pages/brands/[slug].vue` | 4 dinamik SSR rota aktif; kalanlar Faz 5'te |
| 10 | Express Endpoint | 12 | 15 | 15 | ✅ Tamamlandı | `server-api/src/routes/catalogRoutes.ts` | `/api/health` hariç 15 katalog ucu Supertest ile doğrulandı |
| 11 | Firebase Koleksiyonu | 4 | 6 | 0 | ⬜ Bekliyor | `firestore.rules`, `plugins/firebase.client.ts` | Faz 0 planlandı |
| 12 | Render Modu Dağılımı (SSR / SSG / CSR) | 6 / 4 / 2 | 8 / 6 / 12 | 8 / 6 / 0 | 🟡 Devam Ediyor | `nuxt.config.ts` (`routeRules`) | 8 SSR + 6 SSG aktif; 12 CSR Faz 5'te |
| 13 | TypeScript Tip / Arayüz | 12 | 20 | 20 | ✅ Tamamlandı | `types/*.ts` | `StoreLocation` eklendi; `npm run typecheck` hatasız |
| 14 | Responsive Kırılım | 3 | 3 | 3 | ✅ Tamamlandı | `assets/css/tokens.css`, `components/` | 375px, 768px, 1440px tarayıcıda incelendi |
| 15 | Form Doğrulaması | 4 form | 5+ form | 0 | ⬜ Bekliyor | `pages/login.vue`, `pages/register.vue`, `pages/checkout.vue`, `components/organisms/AddressModal.vue`, `pages/contact.vue` | Faz 0 planlandı |
| 16 | Git Commit Geçmişi | 50 | 50+ | 20 | 🟡 Devam Ediyor | `.git/` | Faz 0–3 gerçek commitler (+1 devir teslim değişikliği uncommitted) |

---

## 2. Mimari, Teknoloji ve Veri Katmanı Kuralları

| # | Kural / Gereksinim | Durum | İlgili Dosya Yolları | Doğrulama Sonucu |
| :-: | :--- | :---: | :--- | :--- |
| 17 | Hedef site (`atelierrebul.com.tr`) öğretim üyesi onayı | ⚠️ Netleştirilecek | `PROJE_YOL_HARITASI.md` | Kullanıcı hocadan onay alacak |
| 18 | 8 Marka vs Koleksiyon ayrımı (`Brand` / `Collection` ayrı modeller; hocayla netleştirme) | ⚠️ Netleştirilecek | `PROJE_YOL_HARITASI.md`, `types/brand.ts`, `types/collection.ts` | Ayrım planlandı, hoca onayı bekleniyor |
| 19 | Vue 3 `<script setup lang="ts">` zorunluluğu (Options API yok) | ⬜ Bekliyor | `components/`, `pages/`, `layouts/` | - |
| 20 | TypeScript `strict: true` ve sıfır açık `any` | ✅ Tamamlandı | `tsconfig.json`, `types/*.ts` | `nuxi typecheck` 0 hata |
| 21 | Atomic Design yukarı yönlü bağımlılık kuralı | ✅ Tamamlandı | `AGENTS.md`, `components/`, `tests/atoms-molecules.spec.ts` | Atom/Molecule katman uyumu Vitest ile doğrulandı |
| 22 | Express sunucusu (`json-server` yok, ≥100 ürün, ≥10 kategori, ≥8 marka/seri, ≥2 uçta filtre/sıralama/sayfalama) | ✅ Tamamlandı | `server-api/` | 108 ürün, 12 kategori, 8 marka, 8 koleksiyon; Supertest ile doğrulandı |
| 23 | Standart tipli Express response ve tutarlı HTTP hata kodları + CORS + query doğrulama | ✅ Tamamlandı | `server-api/src/` | `ApiResponse<T>` / `PaginatedResponse<T>`, `400/404/500`, CORS doğrulandı |
| 24 | Misafir sepeti (`localStorage`) + giriş sonrası Firestore sepet birleştirme | ⬜ Bekliyor | `stores/cart.ts` | Strateji Faz 0'da planlandı |
| 25 | Firebase Auth initialization (`authReady`) & middleware yarış durumu önleme | ⬜ Bekliyor | `plugins/firebase.client.ts`, `stores/auth.ts`, `middleware/` | Strateji Faz 0'da planlandı |
| 26 | Firestore güvenlik kuralları (yalnızca kendi verisine erişim) | ⬜ Bekliyor | `firestore.rules` | - |
| 27 | Gizli anahtarlar repoda ve AI bağlamında yok (`.env.example` mevcut) | ✅ Tamamlandı | `.env.example`, `.gitignore` | `.gitignore` `.env*` hariç tutuyor; `.env.example` oluşturuldu |
| 28 | Tüm açık sayfalarda `useSeoMeta` / `useHead` + loading/error/empty state | ✅ Tamamlandı (Faz 4) | `pages/*.vue` | Tüm 14 SSR/SSG sayfasında `useSeoMeta` + Open Graph ve loading/error/empty ekranları mevcut |
| 29 | `nuxt build` ve `nuxt generate` hatasız + sıfır hidrasyon hatası | ✅ Tamamlandı (Faz 4) | `nuxt.config.ts` | `.nuxt-build` izolasyonu ile `build` ve `generate` hatasız tamamlandı |
| 30 | Telifli logo/fotoğraf/metin ve scraping yok (özgün/AI/lisanssız içerik) | ⬜ Bekliyor | `public/`, `server-api/data/` | Faz 0'da scraping yapılmadı |

---

## 3. Yapay Zeka Yönetimi, Dokümantasyon ve Teslim

| # | Gereksinim | Durum | İlgili Dosya Yolları | Doğrulama Sonucu |
| :-: | :--- | :---: | :--- | :--- |
| 31 | `AGENTS.md` (kurallar, bağımlılık yönü, TS kuralları, yasaklar) | ✅ Tamamlandı | `AGENTS.md` | Faz 1'de oluşturuldu ve doğrulandı |
| 32 | `AI-LOG.md` (en az 10 anlamlı kayıt) | 🟡 Devam Ediyor | `AI-LOG.md` | 7 gerçek kayıt eklendi |
| 33 | `README.md` (seçim gerekçesi, kurulum, klasör yapısı, render tablosu, sayfalar, eksikler) | 🟡 Devam Ediyor | `README.md` | Faz 4 klasör yapısı ve render tablosu güncellendi |
| 34 | Demo videosu (3–5 dk, yan yana karşılaştırma + ana akış) | ⬜ Bekliyor | - | Faz 6'da hazırlanacak |
| 35 | Kısa rapor (en çok 2 sayfa) | ⬜ Bekliyor | - | Faz 6'da hazırlanacak |
| 36 | Temiz `npm install` sonrası 1–2 komutla çalışma | ⬜ Bekliyor | `package.json` | Faz 6'da doğrulanacak |
| 37 | Hedef site kapsam & UX denetimi (`FEATURE_PARITY_CHECKLIST.md`) | ⬜ Bekliyor | `FEATURE_PARITY_CHECKLIST.md` | Faz 5.5'te hazırlanacak |

---

## 4. Bonus Hedefleri (En Çok +10 Puan)

| # | Bonus Kalemi | Durum | İlgili Dosya Yolları | Doğrulama Sonucu |
| :-: | :--- | :---: | :--- | :--- |
| B1 | Birim testleri (Vitest) — her faz sonunda artımlı | 🟡 Devam Ediyor | `tests/*.spec.ts`, `vitest.config.ts` | 5 dosya, 28 test geçti (`smoke`, `catalog-data`, `stores-composables`, `atoms-molecules`, `api`) |
| B2 | Lighthouse performans skoru ≥ 80 | ⬜ Bekliyor | - | Faz 6'da ölçülecek |
| B3 | Erişilebilirlik iyileştirmeleri (ARIA, klavye, kontrast) | ✅ Uygulandı (Faz 3) | `components/`, `assets/css/` | Escape kapatma, `role="dialog"`, `aria-modal`, `:focus-visible` eklendi |
| B4 | Çoklu dil (`i18n`) *(Opsiyonel Faz 7)* | ⬜ Bekliyor | - | Opsiyonel |
| B5 | Karanlık tema *(Opsiyonel Faz 7)* | ⬜ Bekliyor | - | Opsiyonel |
| B6 | Canlı yayın (Deploy) *(Opsiyonel Faz 7)* | ⬜ Bekliyor | - | Opsiyonel |
