# PROJECT_HANDOFF.md — Claude Code Proje Devir ve Teknik Referans Belgesi

**Son Güncelleme:** 2026-12-23  
**Proje:** Web Programlama Dönem Projesi — **Atelier Botanica** E-Ticaret Sitesi Ön Yüz Klonu (`atelier-rebul-clone`)  
**Hedef Referans Site:** [https://www.atelierrebul.com.tr/](https://www.atelierrebul.com.tr/)  
**Temel Gereksinim Kaynağı:** [proje_gereksinimleri.pdf](./proje_gereksinimleri.pdf)  
**Git Durumu (Devir Öncesi Doğrulanan):** `main` dalı, **68 commit** (`HEAD: 1984f19 feat(parfum): align Parfüm mega menu, subcategories, Signature Collection and Collection Atelier with reference`), temiz çalışma dizini  
**Son Test Sonuçları:** `npm.cmd run typecheck` **0 hata** · `npm.cmd test` **7 dosya / 51/51 test geçti** · `npm.cmd run build` & `npm.cmd run generate` **exit 0** (son kod değişikliği `1984f19` öncesi/sonrası doğrulandı)

> [!IMPORTANT]
> **Korunacak Kurallar & Çalışma Ortamı:**
> - **Marka & Telif (`proje_gereksinimleri.pdf` Bölüm 3):** **Atelier Botanica** marka adı ve özgün logosu korunacaktır. Referans sitenin orijinal logo, ürün fotoğrafları ve metinleri doğrudan kopyalanmaz; özgün, yer tutucu veya uygun lisanslı görseller kullanılır.
> - **Kesin Yasaklar:** API scraping, gerçek ödeme/kargo/kart bilgisi toplama, Firebase güvenlik kurallarını gevşetme, mevcut `prod-*` / `variant.id` kimliklerini bozma ve mevcut testleri gevşetme/silme yasaktır.
> - **Sabit Portlar & Dev Build:** `scripts/ensure-port.mjs` Nuxt için `3000`, Express API için `3001` portunu kilitler. `nuxt.config.ts` `buildDir` olarak `.nuxt-build` kullanır; böylece çalışan `dev` sunucusuyla çakışmaz.
> - **Firebase Ortamı:** `atelier-botanica-edu` (Spark), Email/Password Auth + Cloud Firestore (Production Mode), `firestore.rules` ve 3 composite index (`orders`, `reviews` x2) aktiftir. Gizli anahtarlar yalnızca yerel `.env` dosyasındadır (`.env.example` şablonu mevcuttur).

---

## 1. Teknoloji Yığını, Mimari ve Önemli Dosyalar

- **Framework & Build:** Nuxt `3.21.11` (Nuxt 4'e geçilmez), Vue `3.5.48` (`<script setup lang="ts">`, Options API yasak), Vite `7.3.8`, Nitro `2.14.0`.
- **Tip Güvenliği:** TypeScript `strict: true`, `noImplicitAny: true`, `noUncheckedIndexedAccess: true` (sıfır `any` / `@ts-ignore`). Merkezi tipler: `types/{api,catalog,order,product,user}.ts`.
- **Atomic Design (`components/`):** Bağımlılık yalnızca yukarı doğrudur (`atoms/` → `molecules/` → `organisms/` → `layouts/` → `pages/`).
  - `layouts/` (`4`): `default.vue`, `auth.vue`, `checkout.vue`, `account.vue`.
  - `stores/` (`5`): `auth.ts`, `cart.ts`, `favorites.ts`, `catalog.ts`, `ui.ts`.
  - `composables/` (`8`): `useAuth`, `useCart`, `useProducts`, `useDebounce`, `useFormValidation`, `useToast`, `useFavorites`, `useFirestoreData`.
  - `middleware/` (`3`): `auth.ts`, `guest.ts`, `cart-not-empty.ts`.
- **Veri Katmanı:**
  - **Katalog API (`server-api/`):** Express + yerel JSON (`products.json`, `categories.json`, `collections.json`, `brands.json`, `banners.json`, `campaigns.json`, `stores.json`). `json-server` kullanılmaz.
  - **Kullanıcı Verisi (`plugins/firebase.client.ts`, `firestore.rules`):** `users`, `carts`, `orders`, `favorites`, `addresses`, `reviews`.
- **Önemli Dosyalar:** `nuxt.config.ts` (`routeRules`: 8 SSR, 9 SSG, 12 CSR), `utils/navigationData.ts`, `components/molecules/MegaMenuPanel.vue`, `components/organisms/{AppHeader,AppFooter,ProductCard,ProductDetailGallery,BrandPillarsSection,ScentFinderModal,StoreLocatorList}.vue`, `tests/*.spec.ts`.

### Çalıştırma ve Doğrulama Komutları (Windows PowerShell)
```powershell
npm.cmd run api        # Terminal 1 — Express Katalog API (http://localhost:3001/api)
npm.cmd run dev        # Terminal 2 — Nuxt 3 Ön Yüz (http://localhost:3000)
npm.cmd test           # Vitest birim & veri bütünlüğü testleri (51 test)
npm.cmd run typecheck  # Nuxt + server-api strict TypeScript kontrolü
npm.cmd run build      # Production SSR build (.nuxt-build)
npm.cmd run generate   # Statik SSG prerender (.output/public)
```

---

## 2. Tamamlanan, Kısmen Tamamlanan ve Eksik Kalan Özellikler

### A. Tamamlananlar (Çalışır ve Doğrulanmış)
- **Çekirdek Teknik Altyapı (Faz 0–5):** 29 gerçek sayfa (`pages/`, `ui-preview.vue` hariç) + `error.vue`, 4 layout, 16 atom, 14+ molecule, 47+ organism, 5 Pinia store, 8 composable, 3 middleware, 16 Express katalog ucu + `/api/health`, Firebase Auth + Firestore (`6` koleksiyon, `firestore.rules`, `firestore.indexes.json`).
- **Alışveriş & Kullanıcı Akışları (Faz 5.5):** Misafir ödeme akışı (`GuestCheckoutForm`), telefon & posta kodlu adres formu, kupon kodu (`BOTANICA10` vb.) + hediye paketi/notu hesaplaması, gelişmiş filtreleme & URL query senkronizasyonu, ürün detay akordeonları, `Mağazada Bul` modalı, galeri okları/sayacı/lightbox zoom modalı, `İmza Kokunu Bul` 3 adımlı modalı.
- **Bilgi & Kurumsal Sayfalar:** `/stores` (12 mağaza, canlı arama, yol tarifi), `/about` (2 editoryal bölüm, 6 aşamalı `1895–2026` zaman çizelgesi), `/sustainability` (4 sütun + `%78 Daha Az Plastik`), `/faq` (3 iletişim kartı + canlı arama + 15 soru), `/shipping` (3 teslimat kademesi), `/corporate` (talep formu simülasyonu), `/campaigns`.
- **Çapraz Kategori Galeri Düzeltmesi & Seçili Mega Menüler:** 355 ürünün tamamındaki şablon açıklamalar ve 264 üründeki çapraz kategori görsel sızıntıları temizlendi (`tests/catalog-data.spec.ts` regresyon testi eklendi). **`Kolonya 80°`** (7 link, `prod-029`, `prod-031`, `prod-032`, `prod-181`, `prod-175`, `kolonyali-mendil`) ve **`Parfüm`** (`orijinal-boy-parfumler`, `mini-boy-parfumler`, `indirimli-parfumler`, `signature-collection`, `collection-atelier`) mega menü ve katalog verileri referans siteye göre hizalandı.

### B. Kısmen Tamamlananlar
- **Mega Menü & Alt Kategori Doğrulaması:** 9 üst menüden yalnızca `Kolonya 80°` ve `Parfüm` derinlemesine denetlenip güncellendi; `Parfüm` altındaki 9 tekil ürün detay sayfası (`Golden Hour EDP` + 8 `Collection Atelier` ürünü) sunucu yeniden başlatması sonrası `HUB_WINDOW_REQUIRED` nedeniyle bireysel açılamadı. Diğer 7 üst menü/kategori henüz tek tek doğrulanmadı.
- **Görsel Çeşitlilik & Yılbaşı/Tanıtım Görselleri:** 355 ürün hâlâ **16 temel stüdyo ürün fotoğrafı** (+ 4 detay kırpması) paylaşmaktadır. Ana sayfa Yılbaşı bannerı (`newyear-hero.svg`) ve 4 tanıtım kartı (`public/images/pillars/*.svg`) geçici/vektör SVG varlıklardır; fotorealistik görsel üretimi **HTTP 429 (`RESOURCE_EXHAUSTED`)** ve **HTTP 503 (`UNAVAILABLE: No capacity available for model gemini-nano-banana-3`)** hataları nedeniyle tamamlanamamıştır.
- **Lighthouse Performansı:** Production build üzerinde Masaüstü **Perf 98**, Mobil **Perf 75** ölçülmüştür (Mobil `>= 80` hedefinin 5 puan altındadır; yeni revizyonlar sonrası tekrar ölçülmemiştir).

### C. Eksik Kalanlar (Devredilen Açık Kalemler)
1. **Diğer Ana Kategoriler, Alt Kategoriler ve Mega Menüler:** `Yılbaşı Özel`, `Hediyeler`, `Parfum Artisanal`, `Koleksiyonlar`, `Ev Dekorasyonu` ve `Banyo ve Vücut` menülerindeki bağlantıların hedef siteyle tek tek karşılaştırılması, eksik alt kategori/ürün içeriklerinin doğrulanması.
2. **Ürün Kataloğundaki Doğrulanmamış Veriler:** `Kolonya 80°` ve `Parfüm` dışındaki alt kategorilere tıklandığında açılan sayfalardaki ürün isimleri, hacimler, fiyatlar ve açıklamaların referans kapsamıyla uyumluluğu.
3. **Görsel Kalite & Özgün Ürün Fotoğrafları:** Görsel üretim kotası/kapasitesi (`HTTP 429` / `HTTP 503`) açıldığında veya uygun lisanslı varlıklar eklendiğinde 355 ürün arasındaki tekrarın azaltılması; `newyear-hero.svg` ve `pillars/*.svg` geçici SVG’lerinin yüksek kaliteli özgün/lisanslı fotoğraflarla değiştirilmesi ve ana sayfa/diğer sayfaların görsel kalitesinin yükseltilmesi.
4. **Firebase Emulator Güvenlik Testleri:** Yerel ortamda `firebase-tools` / Java Emulator kurulumu olmadığı için otomatik kullanıcı izolasyonu güvenlik kuralı testleri çalıştırılmamıştır.
5. **Kalan Regresyon Testleri & Mobil Lighthouse:** Güncellenen mega menüler, mobil performans (`>= 80`) ve kalan akışlar için ek E2E/Lighthouse doğrulamaları.
6. **Teslim Paketleri (Kullanıcı):** En çok 2 sayfalık kısa rapor, 3–5 dakikalık yan yana demo videosu ve GitHub deposuna push.

---

## 3. Önceden Çözülen Kritik Hatalar (Tekrar Yaşanmaması İçin)

1. **SSR `AppImage.vue` Görünmezlik Hatası:** SSR sonrası erken yüklenen görsellerin `opacity: 0` kalmaması için `onMounted` içinde `img.complete` kontrolü korunmalıdır.
2. **Firebase Auth Deadlock (`/account`, `/account/favorites` Ctrl+F5):** `plugins/firebase.client.ts` içinde `appMountedPromise` beklenmemelidir; `syncWithFirestore` sonrası `markAuthReady` çağrısı korunmalıdır.
3. **`<Suspense>` Hidrasyon Uyuşmazlığı & Önbellek İzolasyonu:** `ProductCard.vue`, `ProductDetailInfo.vue` ve `AppHeader.vue` içindeki istemciye özel ikon/rozet durumları `isClientMounted` / `<ClientOnly>` ile korunmalı, `cart`/`favorites` yerel önbellekleri `uid` ile izole edilmelidir.
4. **Dinamik Rota `undefined` Parametre Yarış Durumu:** `[id].vue` ve `[slug].vue` sayfalarında rota çıkışında `route.params` `undefined` olduğunda oluşan `404` / `images[0]` hatalarını önleyen `ref` + `watch` korumaları kaldırılmamalıdır.
5. **Favori Yönlendirmesi & Yorum Birleştirme:** Favoriler rotası `/account/favorites` olarak sabit kalmalı; demo + Firebase yorumları `id` tekilliğiyle birleştirilip dinamik ortalama puan hesaplaması korunmalıdır.

---

## 4. Claude Code İçin Önceliklendirilmiş Başlangıç Görev Listesi

- **P0 — Katalog & Mega Menü Kapsam Eşitlemesi:**
  1. `Parfüm` mega menüsündeki kalan 9 tekil PDP’yi (`Golden Hour EDP` + 8 `Collection Atelier`) doğrula.
  2. Sırayla `Yılbaşı Özel`, `Hediyeler`, `Parfum Artisanal`, `Koleksiyonlar`, `Ev Dekorasyonu` ve `Banyo ve Vücut` mega menülerini ve alt kategori sayfalarını referans siteyle karşılaştırıp `navigationData.ts`, `categories.json`, `collections.json` ve `products.json` verilerini hizala (mevcut `prod-*` ve `variant.id` değerlerini koruyarak).
- **P1 — Görsel Kalite & Yılbaşı/Sayfa İyileştirmeleri:**
  3. Görsel üretim servisi veya uygun lisanslı özgün görsellerle `newyear-hero.svg` ve `pillars/*.svg` varlıklarını fotoğraflarla değiştir; 355 ürün arasındaki görsel tekrarını azalt.
  4. Ana sayfa ve alt sayfaların görsel boşluk, tipografi ve responsive kalitesini son kez cilala.
- **P2 — Güvenlik, Performans & Teslim:**
  5. Mümkünse Firebase Emulator ile kullanıcı izolasyon testlerini çalıştır.
  6. Production build üzerinde Mobil Lighthouse (`>= 80`) ve son `typecheck` / `vitest` / `build` / `generate` doğrulamalarını tamamla.
  7. Kısa rapor (≤ 2 sayfa), demo videosu (3–5 dk) ve GitHub push ile teslimi tamamla.
