# PROJECT_HANDOFF.md — Conversation Geçiş ve Proje Devir Belgesi

**Son Güncelleme:** 2026-12-23  
**Proje:** Web Programlama Dönem Projesi — **Atelier Botanica** E-Ticaret Sitesi Ön Yüz Klonu (`atelier-rebul-clone`)  
**Hedef Site:** [https://www.atelierrebul.com.tr/](https://www.atelierrebul.com.tr/)  
**Gereksinim Belgesi:** `Web Programlama – Dönem Projesi Gereksinim Belgesi.pdf` *(Temel gereksinim kaynağı; Bölüm 3 kapsam ve görsel benzerlik kuralları güncellendi)*  
**Mevcut Aşama:** Teknik altyapı (Faz 0–7), bilgi sayfaları ve çapraz kategori galeri eşleştirmesi (`355/355`) tamamlandı (`29 gerçek sayfa`, `355 ürün / 765 varyant / 30 kategori / 26 koleksiyon / 12 mağaza`, `51/51 Vitest`, `typecheck 0`, `build`/`generate` exit 0). **Görsel Kapsam Notu:** `16` temel stüdyo ürün fotoğrafı + `4` stüdyo detay kırpması + `1` Yılbaşı SVG hero + `4` tanıtım kartı SVG görseli mevcuttur; 355 ürün için daha fazla benzersiz ürün fotoğrafı `image-generator` kota sınırı (`HTTP 429`) nedeniyle üretilememiştir. **Teslim öncesi kalan kullanıcı adımları:** Kalan benzersiz ürün görselleri (kota sonrası veya izinli varlıklarla), 2 sayfa kısa rapor, 3–5 dk demo videosu ve GitHub push.

> [!IMPORTANT]
> **Çalışma Ortamı & Süreç Kuralı:**
> - Kullanıcı VS Code üzerinden **Nuxt Frontend (`http://localhost:3000`)** ve **Express API (`http://localhost:3001`)** sunucularını çalıştırmaktadır. **Kullanıcının açık süreçleri kesinlikle izinsiz kapatılmamalıdır.**
> - `scripts/ensure-port.mjs` portu kilitler: Nuxt her zaman `3000`, Express API her zaman `3001` portunu kullanır.
> - `nuxt.config.ts` `buildDir` ayarı `build`/`generate` komutlarında `.nuxt-build` kullanır; böylece çalışan `dev` sunucusunun `.nuxt` klasörüyle çakışmaz.
> - GitHub uzak deposu (`origin` → `main`) tanımlanmıştır; push işlemi proje tamamlanana kadar ertelenmiştir.
> - **Firebase Ortamı:** `atelier-botanica-edu` projesi (ücretsiz **Spark** planı), `atelier-botanica-web` Web App, Email/Password Authentication ve Cloud Firestore (Production Mode) aktiftir. `firestore.rules` ve 3 composite index (`orders`, `reviews` x2) Firebase Console üzerinden yayınlanmış ve `Enabled` durumuna gelmiştir. Gerçek anahtarlar yalnızca yerel `.env` dosyasındadır (Git ve AI bağlamı dışındadır).

---

## 1. Projenin Amacı ve Zorunlu Teknoloji Yığını

`Web Programlama – Dönem Projesi Gereksinim Belgesi.pdf` kapsamında gerçek bir e-ticaret sitesinin (`atelierrebul.com.tr`) ön yüzünü tüm sayfa, modal ve çekmeceleriyle yeniden geliştirmek:

- **Framework:** Nuxt 3 (`3.x`, Nuxt 4'e geçilmez; çalışan sürüm `3.21.11`, Nitro `2.14.0`, Vite `7.3.8`)
- **UI & Script:** Vue 3 Composition API — tüm `.vue` dosyalarında yalnızca `<script setup lang="ts">` (Options API yasak)
- **Tip Güvenliği:** TypeScript `strict: true`, `noImplicitAny: true`, `noUncheckedIndexedAccess: true` (açık `any`, `@ts-ignore`, `@ts-expect-error` yasak)
- **Durum Yönetimi:** Pinia (`^3.0.1` + `@pinia/nuxt@^0.10.1`)
- **Katalog API:** Öğrenci tarafından yazılan Express sunucusu (`server-api/`, port `3001`) + yerel `server-api/data/*.json` (`json-server` yasak)
- **Kullanıcı Verisi:** Firebase Authentication + Cloud Firestore (`plugins/firebase.client.ts`, `firestore.rules`, `firestore.indexes.json`)
- **Mimari:** Atomic Design ([Brad Frost Chapter 2](https://atomicdesign.bradfrost.com/chapter-2/))
- **Test:** Vitest (`^3.1.1` / `3.2.7`) + `@vue/test-utils` + `supertest` + `happy-dom`
- **Marka & Kapsam Kuralı:** Uygulamada **Atelier Botanica** marka adı korunur. `100 ürün / 10 kategori / 8 marka / 15 sayfa` değerleri yalnızca teknik asgari eşiktir; katalog 100 ürünle sınırlandırılmaz ve hedef sitenin tüm sayfa ve işlev kapsamı denetlenir.
- **Etik, Görsel & Güvenlik:** Kullanım izni bulunan orijinal ürün ve kampanya görselleri ile özgün görseller eğitim kapsamında kullanılabilir (yalnızca yapay zekâ görseli kullanma zorunluluğu kaldırılmıştır). API scraping, Firebase güvenlik kurallarının gevşetilmesi ve gerçek ödeme entegrasyonu kesinlikle yasaktır.

---

## 2. Asgari Sayısal Gereksinimler Durumu

| Gereksinim | Asgari | Mevcut Durum |
| :--- | :---: | :--- |
| Sayfa (`pages/`) | 15 | **26/26 Tamamlandı** (8 SSR + 6 SSG + 12 CSR; `ui-preview.vue` hariç) + `error.vue` |
| Template / Layout (`layouts/`) | 4 | **4/4 Tamamlandı** (`default`, `auth`, `checkout`, `account`) |
| Atom (`components/atoms/`) | 15 | **16/16 Tamamlandı** |
| Molecule (`components/molecules/`) | 12 | **14/14 Tamamlandı** (`MegaMenuPanel` dahil) |
| Organism (`components/organisms/`) | 8 | **47/47 Tamamlandı** (`FindInStoreModal`, `GuestCheckoutForm` dahil) |
| Pinia Store (`stores/`) | 5 | **5/5 Tamamlandı** (`auth`, `cart`, `favorites`, `catalog`, `ui`) |
| Composable (`composables/`) | 6 | **8/8 Tamamlandı** (`useProducts`, `useCart`, `useAuth`, `useFavorites`, `useDebounce`, `useFormValidation`, `useToast`, `useFirestoreData`) |
| Route Middleware (`middleware/`) | 3 | **3/3 Tamamlandı** (`auth`, `guest`, `cart-not-empty`) |
| Dinamik / İç İçe Rota | 4 | **6/6 Tamamlandı** (`category/[slug]`, `product/[id]`, `collections/[slug]`, `brands/[slug]`, `order-confirmation/[id]`, `account/orders/[id]`) |
| Express Endpoint | 12 | **15 katalog ucu + `/api/health` Tamamlandı** |
| Firebase Koleksiyonu | 4 | **6/6 Tamamlandı** (`users`, `carts`, `orders`, `favorites`, `addresses`, `reviews`) |
| Render Modu (`SSR / SSG / CSR`) | 6 / 4 / 2 | **8 / 6 / 12 Tamamlandı** (`nuxt.config.ts` `routeRules`) |
| TypeScript Tip / Arayüz (`types/`) | 12 | **20/20 Tamamlandı** |
| Responsive Kırılım | 3 | **3/3 Tamamlandı** (Mobil `375px`, Tablet `768px`, Masaüstü `1440px`) |
| Form Doğrulaması | 4 form | **6 form Tamamlandı** (`AuthForm`, `ForgotPasswordForm`, `ProfileForm`, `PaymentSimulationForm`, `ContactFormSection`, `AddressModal`) |
| Git Commit Geçmişi | 50 | **42+ anlamlı yerel commit** (`main` dalı — artımlı devam ediyor) |
| `AI-LOG.md` | 10 kayıt | **12 gerçek kayıt** (asgari 10 sağlandı) |

---

## 3. Tamamlanan Fazlar, Önemli Teknik Değişiklikler ve Çözülen Hatalar

- **Faz 0–3 (Analiz, İskelet, Express API, Atomic UI):** `atelierrebul.com.tr` envanteri, strict TypeScript + Nuxt 3 + Pinia, 15 Express katalog ucu (108 ürün, 12 kategori, 8 marka, 8 koleksiyon, 4 kampanya, 4 banner, 6 mağaza), 4 layout, 16 atom, 13 molecule ve ilk 18 organism tamamlandı.
- **Faz 4 (Store'lar, Composable'lar, SSR + SSG, SEO):**
  - 24 eksik katalog görsel referansı düzeltildi ve `public/` dosya varlığı testi eklendi.
  - 5 Pinia store (sepet varyant/stok/adet doğrulamalarıyla), 7 composable, 6 modal/drawer için `utils/focusTrap.ts`, 8 SSR ve 6 SSG sayfası, URL query senkronizasyonu, `error.vue` ve Open Graph etiketleri tamamlandı.
  - `.gitignore` `.env.*` ve `.data/` için sertleştirildi; `nuxt.config.ts` içinde `buildDir` (`.nuxt-build`) ayrıştırıldı.
- **Faz 5 & Kapanış Düzeltmeleri (Firebase Auth/Firestore, Middleware, 12 CSR Sayfası):**
  - `firebase@^13.5.1` kuruldu; Windows Uygulama Denetimi (`error: 4551`) nedeniyle `rollup` paketi resmi WebAssembly paketi `npm:@rollup/wasm-node@4.71.1` ile değiştirildi.
  - `plugins/firebase.client.ts`, `firestore.rules` (şema alan listeleri + değişmez siparişler), `firestore.indexes.json` (3 composite index), idempotent `utils/cartMerge.ts`, çıkışta özel durum temizliği, `utils/orderStatus.ts` (Türkçe sipariş/kargo durumları), `utils/dateFormat.ts` (Türkçe tarih), `useFirestoreData.ts` (yorum oluşturma/güncelleme/silme dahil), 3 middleware ve 12 CSR sayfası tamamlandı.
  - **Çözülen Kritik Hatalar:**
    1. `AppImage.vue`: SSR'da erken yüklenen görsellerin `opacity: 0` kalması `onMounted` `img.complete` kontrolüyle çözüldü.
    2. `firebase.client.ts` Deadlock: `appMountedPromise` beklemesi kaldırılarak `/account` ve `/account/favorites` Ctrl+F5 beyaz ekran sorunu giderildi.
    3. `<Suspense>` Hidrasyon Uyumsuzluğu: `ProductCard.vue` ve `ProductDetailInfo.vue` içinde `isClientMounted` ile SSR/client ilk render eşitlendi (`AppIcon` `fill` mismatch giderildi); `cart`/`favorites` önbellekleri `uid` ile izole edildi.
    4. Dinamik Rota Parametre Yarış Durumu: `[id].vue` ve `[slug].vue` sayfalarında rota çıkışında `route.params` `undefined` olduğunda tetiklenen `GET /api/products//related 404` ve `images[0]` hataları `ref` + `watch` korumasıyla çözüldü.
    5. Demo + Firebase yorumları `id` tekilliğiyle birleştirildi, dinamik puan ve değerlendirme sayısı hesaplandı.
- **Doğrulanan Manuel Tarayıcı Testleri:** İki farklı test kullanıcısıyla hydration, ürün görselleri, favori yönlendirmesi, profil, sepet, auth deadlock çözümü, sayfalar arası geçiş, kullanıcılar arası veri izolasyonu (`ORD-317225-8V2` siparişi dahil), yorum CRUD, dinamik puan/sayı, demo yorumların korunması ve Türkçe tarih formatı canlı tarayıcıda doğrulandı.

---

## 4. Yeniden Çalıştırma Komutları ve Yapılandırma

```powershell
# Terminal 1 — Yerel Express Katalog API (Sabit Port: 3001)
npm.cmd run api

# Terminal 2 — Nuxt 3 Ön Yüz (Sabit Port: 3000)
npm.cmd run dev

# Doğrulama ve Derleme Komutları
npm.cmd test
npm.cmd run typecheck
npm.cmd run build
npm.cmd run generate
```

- **Firebase Yapılandırması:** Yerel `.env` dosyasında `NUXT_PUBLIC_API_BASE_URL` ve 6 adet `NUXT_PUBLIC_FIREBASE_*` değişkeni tanımlıdır (şablon: `.env.example`; gizli değerler Git'e veya AI bağlamına konmaz).

---

## 5. Gerçek Test Sonuçları (Faz 5 Kapanışı)

- **`npm.cmd test` (Vitest):** **7 dosya, 50/50 test geçti** (`smoke`, `catalog-data`, `cart-merge-auth-rules`, `ui-regressions`, `stores-composables`, `atoms-molecules`, `api`) ✅
- **`npm.cmd run typecheck`:** `nuxt typecheck && tsc --noEmit -p server-api/tsconfig.json` — **0 hata** ✅
- **`npm.cmd run build` & `npm.cmd run generate`:** Her ikisi de **exit code 0** ✅
- **Yapılmamış Güvenlik Testi Notu:** Yerel makinede Java / Firebase CLI bulunmadığından **kapsamlı Firebase Emulator güvenlik kuralı testi çalıştırılmamıştır** (yalnızca Rules Playground ve iki test hesabıyla manuel UI doğrulaması yapılmıştır).

---

## 6. Güncel Durum ve Teslim Öncesi Kalan Adımlar

- **Tamamlanan Fazlar (Faz 0 – Faz 7 + Kapsam Tamamlama):**
  - `FEATURE_PARITY_CHECKLIST.md` oluşturuldu; misafir ödeme akışı, telefon/posta kodlu adres formu, kupon/hediye paketi, hover mega menüler, gelişmiş filtreler, ürün detay galerisi/büyütme modalı, `İmza Kokunu Bul`, `/sustainability`, `/shipping`, `/corporate`, 12 mağazalı `/stores`, 6 aşamalı `/about` ve 15 sorulu `/faq` sayfaları tamamlandı.
  - Katalog `355 ürün / 765 varyant / 30 kategori / 26 koleksiyon` kapsamına genişletildi ve tüm ürün açıklamalarından şablon ifadeler kaldırıldı.
- **Teslim Öncesi Kalan Adımlar (Kullanıcı):**
  1. `3–5` dakikalık demo videosu (hedef site ile yan yana karşılaştırma ve ana akışlar).
  2. En çok `2` sayfalık kısa proje raporu.
  3. GitHub deposuna push ve öğretim üyesine erişim verilmesi.

---

## 7. Yeni Conversation Nasıl Başlamalı?
1. `PROJECT_HANDOFF.md`, `AGENTS.md` ve güncel `Web Programlama – Dönem Projesi Gereksinim Belgesi.pdf` okunarak bağlam yüklenir.
2. Kod veya görsel güncellemesi yapılacaksa önce yerel Express (`3001`) ve Nuxt (`3000`) sunucularının güncel JSON verisiyle çalıştığı doğrulanır.
