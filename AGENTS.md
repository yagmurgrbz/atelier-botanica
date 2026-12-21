# AGENTS.md — Proje Mimari ve Kodlama Kuralları

Bu dosya, projede çalışan geliştiriciler ve yapay zeka kodlama ajanları için uyulması zorunlu teknik kuralları tanımlar.

## 1. Teknoloji Yığını
- **Framework:** Nuxt 3 (`3.x`, Nuxt 4'e geçilmez)
- **UI & Script:** Vue 3 Composition API — tüm `.vue` dosyalarında yalnızca `<script setup lang="ts">` kullanılır.
- **Tip Güvenliği:** TypeScript `strict: true` (merkezi tipler `types/` klasöründe).
- **Durum Yönetimi:** Pinia (`stores/`).
- **Katalog API:** Öğrenci tarafından yazılan Express sunucusu (`server-api/`, port `3001`) + yerel `data/*.json`.
- **Kullanıcı Verisi:** Firebase Authentication + Cloud Firestore (`plugins/firebase.client.ts`).
- **Test:** Vitest (`tests/`).

## 2. Atomic Design Bağımlılık Kuralları
Bileşenler `components/` altında katmanlara ayrılır ve bağımlılık yönü **yalnızca yukarı doğrudur**:

1. **Atoms (`components/atoms/`):**
   - Tek sorumlu, başka bileşene bağımlı olmayan en küçük arayüz parçalarıdır.
   - **Yasak:** Doğrudan Pinia store, `useFetch`/`useAsyncData` veya API çağrısı içeremez.
   - **Yasak:** Molecule veya Organism içe aktaramaz.
2. **Molecules (`components/molecules/`):**
   - Yalnızca atomların birleşiminden oluşur.
   - Yalnızca `props` ve `emit` ile çalışır.
   - **Yasak:** Doğrudan Pinia store'a veya API'ye erişemez; Organism içe aktaramaz.
3. **Organisms (`components/organisms/`):**
   - Atom ve molecule'lerden oluşan bağımsız arayüz bölümleridir (Header, Footer, ProductCard, MiniCartDrawer vb.).
   - Gerekirse `composable` veya Pinia `store` kullanabilir.
4. **Templates (`layouts/`):**
   - Sayfa iskeletleridir (`default`, `auth`, `checkout`, `account`).
   - Veri çekmez, yalnızca yerleşim ve `<slot />` sağlar.
5. **Pages (`pages/`):**
   - Dosya tabanlı rotalardır; veriyi (`useAsyncData` / `useFetch`) ve SEO meta etiketlerini (`useSeoMeta` / `useHead`) yönetir, organism'leri bir araya getirir.

## 3. TypeScript ve Kod Kalitesi Kuralları
- `strict: true`, `noImplicitAny: true`, `noUncheckedIndexedAccess: true` aktiftir.
- Açık `any`, `@ts-ignore`, `@ts-expect-error` veya tip kontrolünü devre dışı bırakan geçici çözümler **kesinlikle yasaktır**.
- Tüm API yanıtları, store state'leri, bileşen prop/emit'leri tiplendirilir.

## 4. İsimlendirme Standartları
- **Bileşenler:** PascalCase (`AppButton.vue`, `ProductCard.vue`, `MiniCartDrawer.vue`).
- **Sayfalar ve Middleware:** kebab-case (`privacy-policy.vue`, `cart-not-empty.ts`).
- **Composables:** `use` öneki (`useProducts.ts`, `useCart.ts`).
- **Types:** Tekil PascalCase arayüzler (`Product`, `CartItem`, `ApiResponse<T>`).
- **CSS Tokenlar:** `--color-*`, `--font-*`, `--space-*`, `--radius-*`.

## 5. SSR ve Firebase Client-Only Uyumluluğu
- Firebase yalnızca istemci tarafında (`plugins/firebase.client.ts`) çalışır.
- SSR sayfalarında (özellikle Header, sepet rozeti, kullanıcı menüsü ve favori ikonları) sunucu HTML'i ile istemci durumu arasında **hidrasyon uyuşmazlığı** oluşturulmamalıdır.
- İstemciye özel dinamik durumlar (`localStorage` sepeti, Firebase oturum durumu) `<ClientOnly>` veya `onMounted` / güvenli başlangıç state'i ile senkronize edilir.

## 6. Tasarım Doğrulama Kuralı
- `PROJE_YOL_HARITASI.md` içinde yer alan ilk renk, font, spacing ve responsive değerleri başlangıç tahminidir.
- Faz 3 tasarım uygulamasına geçilmeden önce Atelier Rebul (`atelierrebul.com.tr`) tarayıcı üzerinden görsel olarak incelenerek token değerleri doğrulanacaktır.

## 7. Yapılmaması Gerekenler (Kesin Yasaklar)
- Vue Options API (`data()`, `methods:`, `mounted()`) kullanmak.
- Hazır e-ticaret şablonu veya başka bir projenin kodunu izinsiz kopyalamak.
- `json-server` gibi hazır mock sunucuları Express yerine kullanmak.
- Hedef sitenin gerçek API'lerine otomatik istek (scraping) atmak yasaktır. *(Öğretim üyesi güncellemesi: Referans sitedeki orijinal ürün ve banner görsellerinin yalnızca bu eğitim projesinde kullanılmasına ders kapsamında izin verilmiştir; görsel değişimi Faz 6'da yapılacaktır.)*
- `.env` veya Firebase gizli anahtarlarını Git reposuna veya yapay zeka bağlamına koymak.
- Çalıştırılıp doğrulanmamış kodu commit etmek.
