# Gereksinim Kontrol Listesi (Requirements Checklist)

**Kaynak Belge:** [proje_gereksinimleri.pdf](./proje_gereksinimleri.pdf)  
**Yol Haritası:** [PROJE_YOL_HARITASI.md](./PROJE_YOL_HARITASI.md)  
**Son Güncelleme:** 2026-12-19

> Bu dosya geliştirme boyunca her faz sonunda güncellenir. Durum kodları: `⬜ Bekliyor` · `🟡 Devam Ediyor` · `✅ Tamamlandı` · `⚠️ Netleştirilecek`

---

## 1. Asgari Sayısal Gereksinimler

| # | Gereksinim | Asgari | Planlanan | Mevcut | Durum | İlgili Dosya Yolları | Doğrulama Sonucu |
| :-: | :--- | :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | Sayfa (`pages/`) | 15 | 26 | 1 | 🟡 Devam Ediyor | `pages/index.vue` | `pages/index.vue` SSR olarak doğrulandı |
| 2 | Template / Layout (`layouts/`) | 4 | 4 | 1 | 🟡 Devam Ediyor | `layouts/default.vue` | `default.vue` çalışıyor |
| 3 | Atom bileşeni | 15 | 16 | 0 | ⬜ Bekliyor | `components/atoms/*.vue` | Faz 0 planlandı |
| 4 | Molecule bileşeni | 12 | 13 | 0 | ⬜ Bekliyor | `components/molecules/*.vue` | Faz 0 planlandı |
| 5 | Organism bileşeni | 8 | 14 | 0 | ⬜ Bekliyor | `components/organisms/*.vue` | Faz 0 planlandı |
| 6 | Pinia Store | 5 | 5 | 0 | ⬜ Bekliyor | `stores/{auth,cart,favorites,catalog,ui}.ts` | Faz 0 planlandı |
| 7 | Composable | 6 | 7 | 0 | ⬜ Bekliyor | `composables/*.ts` | Faz 0 planlandı |
| 8 | Route Middleware | 3 | 3 | 0 | ⬜ Bekliyor | `middleware/{auth,guest,cart-not-empty}.ts` | Faz 0 planlandı |
| 9 | Dinamik / İç İçe Rota | 4 | 6 | 0 | ⬜ Bekliyor | `pages/category/[slug].vue`, `pages/product/[id].vue`, `pages/collections/[slug].vue`, `pages/brands/[slug].vue`, `pages/order-confirmation/[id].vue`, `pages/account/orders/[id].vue` | Faz 0 planlandı |
| 10 | Express Endpoint | 12 | 13+ | 0 | ⬜ Bekliyor | `server-api/src/routes/*.ts` | Faz 0 planlandı |
| 11 | Firebase Koleksiyonu | 4 | 6 | 0 | ⬜ Bekliyor | `firestore.rules`, `plugins/firebase.client.ts` | Faz 0 planlandı |
| 12 | Render Modu Dağılımı (SSR / SSG / CSR) | 6 / 4 / 2 | 7 / 7 / 12 | 0 / 0 / 0 | ⬜ Bekliyor | `nuxt.config.ts` (`routeRules`) | Faz 0 planlandı |
| 13 | TypeScript Tip / Arayüz | 12 | 14 | 19 | ✅ Tamamlandı | `types/*.ts` | `npx nuxi typecheck` hatasız geçti |
| 14 | Responsive Kırılım | 3 | 3 | 0 | ⬜ Bekliyor | `assets/css/tokens.css` | Faz 0 planlandı |
| 15 | Form Doğrulaması | 4 form | 5+ form | 0 | ⬜ Bekliyor | `pages/login.vue`, `pages/register.vue`, `pages/checkout.vue`, `components/organisms/AddressModal.vue`, `pages/contact.vue` | Faz 0 planlandı |
| 16 | Git Commit Geçmişi | 50 | 50+ | 4+ | 🟡 Devam Ediyor | `.git/` | Faz 1 anlamlı commitler atıldı |

---

## 2. Mimari, Teknoloji ve Veri Katmanı Kuralları

| # | Kural / Gereksinim | Durum | İlgili Dosya Yolları | Doğrulama Sonucu |
| :-: | :--- | :---: | :--- | :--- |
| 17 | Hedef site (`atelierrebul.com.tr`) öğretim üyesi onayı | ⚠️ Netleştirilecek | `PROJE_YOL_HARITASI.md` | Kullanıcı hocadan onay alacak |
| 18 | 8 Marka vs Koleksiyon ayrımı (`Brand` / `Collection` ayrı modeller; hocayla netleştirme) | ⚠️ Netleştirilecek | `PROJE_YOL_HARITASI.md`, `types/brand.ts`, `types/collection.ts` | Ayrım planlandı, hoca onayı bekleniyor |
| 19 | Vue 3 `<script setup lang="ts">` zorunluluğu (Options API yok) | ⬜ Bekliyor | `components/`, `pages/`, `layouts/` | - |
| 20 | TypeScript `strict: true` ve sıfır açık `any` | ✅ Tamamlandı | `tsconfig.json`, `types/*.ts` | `nuxi typecheck` 0 hata |
| 21 | Atomic Design yukarı yönlü bağımlılık kuralı | 🟡 Devam Ediyor | `AGENTS.md`, `components/` | Kurallar `AGENTS.md` içinde tanımlandı; klasörler hazır |
| 22 | Express sunucusu (`json-server` yok, ≥100 ürün, ≥10 kategori, ≥8 marka/seri, ≥2 uçta filtre/sıralama/sayfalama) | ⬜ Bekliyor | `server-api/` | - |
| 23 | Standart tipli Express response ve tutarlı HTTP hata kodları + CORS + query doğrulama | ⬜ Bekliyor | `server-api/` | - |
| 24 | Misafir sepeti (`localStorage`) + giriş sonrası Firestore sepet birleştirme | ⬜ Bekliyor | `stores/cart.ts` | Strateji Faz 0'da planlandı |
| 25 | Firebase Auth initialization (`authReady`) & middleware yarış durumu önleme | ⬜ Bekliyor | `plugins/firebase.client.ts`, `stores/auth.ts`, `middleware/` | Strateji Faz 0'da planlandı |
| 26 | Firestore güvenlik kuralları (yalnızca kendi verisine erişim) | ⬜ Bekliyor | `firestore.rules` | - |
| 27 | Gizli anahtarlar repoda ve AI bağlamında yok (`.env.example` mevcut) | ✅ Tamamlandı | `.env.example`, `.gitignore` | `.gitignore` `.env*` hariç tutuyor; `.env.example` oluşturuldu |
| 28 | Tüm açık sayfalarda `useSeoMeta` / `useHead` + loading/error/empty state | ⬜ Bekliyor | `pages/*.vue` | - |
| 29 | `nuxt build` ve `nuxt generate` hatasız + sıfır hidrasyon hatası | ⬜ Bekliyor | `nuxt.config.ts` | - |
| 30 | Telifli logo/fotoğraf/metin ve scraping yok (özgün/AI/lisanssız içerik) | ⬜ Bekliyor | `public/`, `server-api/data/` | Faz 0'da scraping yapılmadı |

---

## 3. Yapay Zeka Yönetimi, Dokümantasyon ve Teslim

| # | Gereksinim | Durum | İlgili Dosya Yolları | Doğrulama Sonucu |
| :-: | :--- | :---: | :--- | :--- |
| 31 | `AGENTS.md` (kurallar, bağımlılık yönü, TS kuralları, yasaklar) | ✅ Tamamlandı | `AGENTS.md` | Faz 1'de oluşturuldu ve doğrulandı |
| 32 | `AI-LOG.md` (en az 10 anlamlı kayıt) | 🟡 Devam Ediyor | `AI-LOG.md` | 2 gerçek kayıt eklendi |
| 33 | `README.md` (seçim gerekçesi, kurulum, klasör yapısı, render tablosu, sayfalar, eksikler) | 🟡 Devam Ediyor | `README.md` | Faz 1 kurulum ve çalıştırma adımları eklendi |
| 34 | Demo videosu (3–5 dk, yan yana karşılaştırma + ana akış) | ⬜ Bekliyor | - | Faz 6'da hazırlanacak |
| 35 | Kısa rapor (en çok 2 sayfa) | ⬜ Bekliyor | - | Faz 6'da hazırlanacak |
| 36 | Temiz `npm install` sonrası 1–2 komutla çalışma | ⬜ Bekliyor | `package.json` | - |

---

## 4. Bonus Hedefleri (En Çok +10 Puan)

| # | Bonus Kalemi | Durum | İlgili Dosya Yolları | Doğrulama Sonucu |
| :-: | :--- | :---: | :--- | :--- |
| B1 | Birim testleri (Vitest) — her faz sonunda artımlı | 🟡 Devam Ediyor | `tests/smoke.spec.ts`, `vitest.config.ts` | Smoke testi 2/2 geçti |
| B2 | Lighthouse performans skoru ≥ 80 | ⬜ Bekliyor | - | Faz 6'da ölçülecek |
| B3 | Erişilebilirlik iyileştirmeleri (ARIA, klavye, kontrast) | ⬜ Bekliyor | `components/`, `assets/css/` | Faz 3'ten itibaren uygulanacak |
| B4 | Çoklu dil (`i18n`) *(Opsiyonel Faz 7)* | ⬜ Bekliyor | - | Opsiyonel |
| B5 | Karanlık tema *(Opsiyonel Faz 7)* | ⬜ Bekliyor | - | Opsiyonel |
| B6 | Canlı yayın (Deploy) *(Opsiyonel Faz 7)* | ⬜ Bekliyor | - | Opsiyonel |
