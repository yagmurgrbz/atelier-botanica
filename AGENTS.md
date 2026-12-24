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

## 6. Tasarım, Marka ve Kapsam Doğrulama Kuralları
- **Marka Kimliği:** Projede **Atelier Botanica** marka adı korunacaktır.
- **Tasarım Doğrulama:** `PROJE_YOL_HARITASI.md` içinde yer alan ilk renk, font, spacing ve responsive değerleri başlangıç tahminidir; tasarım kararları Atelier Rebul (`atelierrebul.com.tr`) tarayıcı incelemesiyle doğrulanır.
- **Tam Kapsam Zorunluluğu:** Proje kökündeki [proje_gereksinimleri.pdf](./proje_gereksinimleri.pdf) belgesi temel gereksinim kaynağıdır. 100 ürün, 10 kategori, 8 marka ve 15 sayfa yalnızca **asgari teknik alt sınırlardır**; katalog 100 ürünle sınırlandırılamaz, hedef sitenin tüm sayfa, kategori, koleksiyon, varyant, galeri, kampanya, yardımcı sayfa ve kullanıcı işlev kapsamı denetlenerek karşılanmalıdır.

## 7. Yapılmaması Gerekenler ve Telif/Güvenlik Sınırları
- Vue Options API (`data()`, `methods:`, `mounted()`) kullanmak.
- Hazır e-ticaret şablonu veya başka bir öğrencinin/projenin kodunu izinsiz kopyalamak.
- `json-server` gibi hazır mock sunucuları Express yerine kullanmak.
- Hedef sitenin gerçek API'lerine otomatik istek (scraping) atmak, referans sitenin orijinal logo, ürün fotoğrafları ve metinlerini doğrudan kopyalamak yasaktır; **Atelier Botanica** marka adı korunarak özgün, yer tutucu veya uygun lisanslı görseller (ör. yapay zekâ üretimi veya özgün vektör varlıklar) ve özgün örnek veriler kullanılır.
- Gerçek ödeme, gerçek kargo veya gerçek kart bilgisi toplama işlemi yapmak (ödeme adımları simüle edilir).
- Firebase güvenlik kurallarını gevşetmek veya `.env` / Firebase gizli anahtarlarını Git reposuna / yapay zeka bağlamına koymak.
- Çalıştırılıp doğrulanmamış kodu commit etmek.

## 8. Dokümantasyon Güncelliği (her geliştirme aşamasının sonunda zorunlu)

Aşağıdaki dosyalar mevcut kaynak koduyla uyumlu tutulur:

- `AGENTS.md`, `AI-LOG.md`, `README.md`, `PROJECT_HANDOFF.md`
- `PROJE_YOL_HARITASI.md`, `REQUIREMENTS_CHECKLIST.md`, `FEATURE_PARITY_CHECKLIST.md`

Güncel tutulacak bilgiler:

- Ürün, varyant, kategori, koleksiyon, sayfa ve bileşen sayıları (belgeden kopyalanmaz, kaynak dosyalardan sayılır).
- Gerçek Git commit sayısı (`git rev-list --count HEAD`) ve son commit. Doküman commit'i kendi kimliğini içeremeyeceği için "son kod commit'i" yazılır.
- Tamamlanan, kısmen tamamlanan ve eksik görevler; yapılan geliştirmeler ve çözülen hatalar.
- Otomatik test, Firebase Emulator güvenlik testi, build, generate, typecheck ve Lighthouse sonuçları (tarih ve commit ile).
- Görsel kaynakları ve kullanım koşulları.

Kurallar:

- `AI-LOG.md` içindeki geçmiş kayıtlar silinmez ve değiştirilmez; yeni çalışmalar için tarihli kayıt eklenir.
- Doğrulanmamış hiçbir işlem tamamlanmış olarak işaretlenmez; tekrar ölçülmeyen sonuç eski tarihiyle yazılır.
- Yalnızca yerel commit oluşturulur; GitHub push veya deploy proje sahibinin onayı olmadan yapılmaz.

## 9. Sunucu Yönetimi (geliştirme ve test aşamalarında)

Express API ve Nuxt sunucularını kodlama ajanı yönetir:

- API `npm.cmd run api` (port `3001`), Nuxt `npm.cmd run dev` (port `3000`) ile çalıştırılır.
- Gerektiğinde ilgili sunucu güvenli şekilde yeniden başlatılır: önce portu kullanan sürecin bu projeye ait olduğu doğrulanır, yalnızca o süreç durdurulur.
- `3000` ve `3001` portlarında çakışma olmamalıdır; başlatmadan önce portlar denetlenir, başka porta geçilmez.
- Testlerden önce iki sunucunun güncel kod ve verilerle çalıştığı doğrulanır (API verisi değiştiyse API yeniden başlatılır).
- Testler bitince proje sahibinin tarayıcıdan kontrol edebilmesi için iki sunucu açık bırakılır.
- Sunucu yönetimi GitHub push veya deploy yetkisi vermez.
