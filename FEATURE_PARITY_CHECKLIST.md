# FEATURE_PARITY_CHECKLIST.md — Atelier Rebul Kapsam ve Eşdeğerlik Denetimi (Faz 5.5.1)

**Denetim Tarihi:** 2026-12-22  
**Hedef Site:** `https://www.atelierrebul.com.tr/`  
**Mevcut Uygulama:** Atelier Botanica (`c:\Users\Am0nR2\Desktop\Web tasarım`)  
**Referans Belgeler:** `proje_gereksinimleri.pdf`, `AGENTS.md`, `PROJECT_HANDOFF.md`

> [!NOTE]
> **Denetim Kısıtları ve Yöntem:** Hedef siteye otomatik API isteği (scraping) atılmamış, gerçek sipariş/ödeme adımı tetiklenmemiş ve yalnızca halka açık sayfalar ile misafir sepet/ödeme giriş ekranları tarayıcı üzerinden incelenmiştir. Üye girişi gerektiren hesap içi ekranlar (`hesap özeti`, `kayıtlı adresler`, `favorilerim`, `sipariş takibi`) hedef sitede oturum açılmadığı için **Doğrulanamadı** olarak işaretlenmiştir.

---

## 1. Teknik Gereksinimler Doğrulama Tablosu (Gerçek Kaynak Kodu Kanıtlı)

Aşağıdaki değerler dokümantasyondan kopyalanmamış, doğrudan proje kaynak dosyaları taranarak doğrulanmıştır:

| # | Teknik Gereksinim | PDF Asgari Değer | Gerçek Mevcut Değer | Durum | Kaynak Kodu Kanıtı |
| :-: | :--- | :---: | :---: | :---: | :--- |
| 1 | Sayfa (`pages/`) | 15 | **29 gerçek sayfa** (+ `ui-preview.vue` + `error.vue`) | ✅ Sağlandı | `pages/**/*.vue` (`sustainability`, `shipping`, `corporate` eklendi) |
| 2 | Template / Layout (`layouts/`) | 4 | **4** (`default`, `auth`, `checkout`, `account`) | ✅ Sağlandı | `layouts/{default,auth,checkout,account}.vue` |
| 3 | Atom bileşeni | 15 | **16** | ✅ Sağlandı | `components/atoms/*.vue` (16 dosya) |
| 4 | Molecule bileşeni | 12 | **14** (`MegaMenuPanel.vue` eklendi) | ✅ Sağlandı | `components/molecules/*.vue` (14 dosya) |
| 5 | Organism bileşeni | 8 | **47** (`FindInStoreModal.vue`, `GuestCheckoutForm.vue` eklendi) | ✅ Sağlandı | `components/organisms/*.vue` (47 dosya) |
| 6 | Pinia store | 5 | **5** | ✅ Sağlandı | `stores/{auth,cart,catalog,favorites,ui}.ts` |
| 7 | Composable | 6 | **8** | ✅ Sağlandı | `composables/use{Auth,Cart,Debounce,Favorites,FirestoreData,FormValidation,Products,Toast}.ts` |
| 8 | Route middleware | 3 | **3** | ✅ Sağlandı | `middleware/{auth,cart-not-empty,guest}.ts` |
| 9 | Dinamik / iç içe rota | 4 | **6** | ✅ Sağlandı | `pages/category/[slug].vue`, `product/[id].vue`, `collections/[slug].vue`, `brands/[slug].vue`, `order-confirmation/[id].vue`, `account/orders/[id].vue` |
| 10 | Express API uçları | 12 | **16 katalog ucu** (+ `/api/health`) | ✅ Sağlandı | `server-api/src/routes/catalogRoutes.ts` (`/api/categories/tree` dahil) |
| 11 | Katalog örnek veri alt sınırı (üst sınır değildir) | 100 ürün / 10 kat. / 8 marka | **355 ürün (742 varyant) / 33 kat. (5 ana + 28 alt) / 8 marka / 27 koleksiyon** (+ 5 kampanya, 4 banner, 12 mağaza) | **Kısmen tamamlandı** *(Kolonya 80° ve Parfüm doğrulandı; diğer 7 üst menü/alt kategori doğrulaması devredildi)* | `server-api/data/*.json` |
| 12 | Firebase koleksiyonu | 4 | **6** (`users`, `carts`, `orders`, `favorites`, `addresses`, `reviews`) | ✅ Sağlandı | `firestore.rules`, `firestore.indexes.json` |
| 13 | Render modu dağılımı | SSR 6 · SSG 4 · CSR 2 | **SSR 8 · SSG 6 · CSR 12** | ✅ Sağlandı | `nuxt.config.ts` (`routeRules`) |
| 14 | TypeScript tip / arayüz | 12 | **27 dışa aktarılan tip/arayüz** (23 interface + 4 type) | ✅ Sağlandı | `types/{api,catalog,order,product,user}.ts` |
| 15 | TypeScript `strict: true` ve sıfır `any` | `strict: true`, 0 `any` | `strict: true`, **0 açık `any` / `@ts-ignore`**, `typecheck` 0 hata | ✅ Sağlandı | `tsconfig.json`, `nuxt.config.ts`, `npm.cmd run typecheck` |
| 16 | `<script setup lang="ts">` | Tüm script blokları | Script içeren tüm `.vue` dosyalarında **%100** (`layouts/default.vue` ve `layouts/auth.vue` yalnızca `<template>` + `<style>`) | ✅ Sağlandı | `components/`, `layouts/`, `pages/`, `app.vue`, `error.vue` |
| 17 | Form doğrulaması | 4 form | **6 form** (`AuthForm`, `ForgotPasswordForm`, `ProfileForm`, `PaymentSimulationForm`, `ContactFormSection`, `AddressModal`) | ✅ Sağlandı | `components/organisms/*.vue` + `composables/useFormValidation.ts` |
| 18 | Responsive kırılım | 3 | **3** (Mobil `<768px`, Tablet `768–1023px`, Masaüstü `>=1024px`) | ✅ Sağlandı | `assets/css/tokens.css`, `assets/css/main.css` |
| 19 | Git commit geçmişi | 50 | **43 commit** (`main` dalı) | 🟡 Devam Ediyor | `git rev-list --count HEAD` → `43` (Faz 5.5–6 commitleriyle 50+ olacak) |
| 20 | `AI-LOG.md` kayıt sayısı | 10 | **11 gerçek kayıt** *(Başlıkta Kayıt 4'ten 6'ya atlanmış, toplam 11 kayıt var)* | ✅ Sağlandı | `AI-LOG.md` |
| 21 | Vitest birim/entegrasyon testleri | Bonus | **7 dosya, 50/50 test geçti** | ✅ Sağlandı | `tests/*.spec.ts` (`npm.cmd test`) |

---

## 2. Hedef Site (Atelier Rebul) – Proje Eşdeğerlik Karşılaştırması

Durum kodları:
- **Tamamlandı:** Hedef sitedeki karşılık mevcut projede işlevsel ve görsel olarak karşılanıyor.
- **Kısmen tamamlandı:** Temel yapı mevcut ancak kapsam, alt alan, veri veya etkileşim eksikliği var.
- **Eksik:** Hedef sitede mevcut olup projede henüz bulunmuyor.
- **Doğrulanamadı:** Hedef sitede oturum/yetki veya harici servis engeli nedeniyle doğrulanamadı.

### 2.1 Ana Sayfa

| # | Hedef Sitedeki İşlev / Kapsam | Mevcut Projedeki Karşılığı | İlgili Kaynak Dosyaları | Durum | Yapılması Gereken Geliştirmeler | Öncelik & Faz |
| :-: | :--- | :--- | :--- | :---: | :--- | :---: |
| A1 | **Hero Banner Carousel:** 6 slayt, nokta göstergeleri, ileri/geri okları (`%15 İndirimli Hediye Setleri`, `Collection Atelier` vb.) | `HeroCarousel` 1 özgün Yılbaşı SVG banner (`newyear-hero.svg`) + 3 özgün stüdyo banner görseli (`hero-1.jpg`..`hero-3.jpg`) ile güncellendi | `components/organisms/HeroCarousel.vue`, `server-api/data/banners.json`, `public/images/banners/newyear-hero.svg`, `pages/index.vue` | **Kısmen tamamlandı** | Ek özgün/lisanslı yılbaşı görselleri kota sonrası eklenebilir | Faz 6+ |
| A2 | **Editoryal Özellik Karuseli:** 4 slaytlı orta slider (`Apple Cinnamon Mum` vb. yaşam tarzı + ürün ikilisi) | `EditorialBannerSlider` 4 farklı slayt ve özgün görsellerle (`candle-2.jpg`, `perfume-2.jpg`, `diffuser-2.jpg`, `gift-set.jpg`) tamamlandı | `components/organisms/EditorialBannerSlider.vue`, `pages/index.vue` | **Tamamlandı** | Korunacak | Faz 6 (Tamamlandı) |
| A3 | **2 Sütunlu Editoryal Promo Kartları:** *Hediye Sanatı* & *Aynı Gün Teslimat* (İstanbul içi 12:00 öncesi sipariş aynı gün 21:00'a kadar) | `EditorialSplitSection` (2 blok mevcut, özgün banner görselleriyle) | `components/organisms/EditorialSplitSection.vue`, `pages/index.vue` | Tamamlandı | Korunacak (`proje_gereksinimleri.pdf` gereği referans görseller kopyalanmaz) | - |
| A4 | **Çok Satanlar / Yeni Gelenler / Sezon Hediyeleri Sekmeli Ürün Karuseli** | 3 sekmeli `ProductGrid` (`bestsellers`, `newest`, `gifts`) | `pages/index.vue`, `components/organisms/ProductGrid.vue` | Tamamlandı | Sekme etiketlerini ve ürün seçkisini hedef vitrinle eşleştirme | P2 · Faz 5.5.2 |
| A5 | **Parfum Artisanal Vitrini:** No.1–No.7 şişeler, doğrudan `100 ml` / `10 ml` linkleri ve `Seyahat Travel Case` | `ArtisanalShowcase` mevcut | `components/organisms/ArtisanalShowcase.vue`, `pages/index.vue` | Kısmen tamamlandı | No.1–No.7 ve 100 ml / 10 ml varyant kısayollarını gerçek katalog ürünlerine bağlama | P2 · Faz 5.5.2 |
| A6 | **4 Marka Bilgi Kartı:** Mağaza Bulucu, Hikayemiz, Sürdürülebilirlik, SSS | `BrandPillarsSection.vue` içinde 4 bilgi kartı konuya özel özgün `/images/pillars/*.svg` görselleriyle tamamlandı | `components/organisms/BrandPillarsSection.vue`, `pages/index.vue` | Tamamlandı | Korunacak | - |
| A7 | **Daraltılabilir SEO İçerik Bloğu:** `H1` + 6 `H2` alt başlık + `Devamını Göster` düğmesi | `SeoTextBlock` mevcut | `components/organisms/SeoTextBlock.vue` | Tamamlandı | İçerik kapsamını hedef sitedeki alt başlık yapısıyla zenginleştirme | P3 · Faz 5.5.3 |
| A8 | **Yüzen Widget'lar (Opsiyonel/Vitrinsel):** Sağ kenar `İmza Kokunu Bul` koku eşleştirme sekmesi, `%10 İndirim` karşılama popup'ı | Projede yok | - | Eksik | Eğitim kapsamı için hafif bir *İmza Kokunu Bul* hızlı yönlendirme veya kupon bilgi modalı değerlendirilebilir (chatbot harici servis olduğu için kapsam dışı) | P3 · Faz 5.5.3 |

---

### 2.2 Header, Footer ve Mega Menüler

| # | Hedef Sitedeki İşlev / Kapsam | Mevcut Projedeki Karşılığı | İlgili Kaynak Dosyaları | Durum | Yapılması Gereken Geliştirmeler | Öncelik & Faz |
| :-: | :--- | :--- | :--- | :---: | :--- | :---: |
| H1 | **Duyuru Barı:** `"İlk Siparişe Özel %10 İndirim! Kod: TANISMA10"` + tıklanabilir kopyalama butonu; sağda `TR \| EN` ve `Yardım` | Geri sayım barı var; kopyalanabilir kupon kodu ve `Yardım` bağlantısı yok | `components/organisms/AppHeader.vue` | Kısmen tamamlandı | Duyuru barına kopyalanabilir kupon kodu (`TANISMA10` vb.) ve `Yardım` bağlantısı ekleme (`TR \| EN` Faz 7 i18n kapsamındadır) | P1 · Faz 5.5.3 |
| H2 | **Header Üst Satır Düzeni:** Sol arama ikonu (drawer açar), ortada `DEPUIS 1895` logo, sağda Favoriler, Sepet (rozetli), Hesabım | Ortada logo, sağda arama/hesap/favori/sepet ikonları mevcut | `components/organisms/AppHeader.vue` | Tamamlandı | İkon sıralamasını ve arama çekmecesi tetikleyicisini hedef site düzenine yaklaştırma | P2 · Faz 5.5.3 |
| H3 | **9 Üst Menü Öğesi ve Hover Mega Menüler:** 9 başlığın 8'inde çok sütunlu mega menü (*Yılbaşı Özel*, *Hediyeler*, *Parfum Artisanal*, *Parfüm*, *Koleksiyonlar*, *Kolonya 80°*, *Ev Dekorasyonu*, *Banyo ve Vücut*) | Veri tabanlı `DESKTOP_NAV_ITEMS` (`utils/navigationData.ts`) ve yeniden kullanılabilir `MegaMenuPanel.vue` (molecule) ile **8 açılır mega menünün tamamı** 30 kategori & 26 koleksiyonla bağlandı; hover, `focusin`/`focusout`, `ArrowDown`, `Escape` ve yönlendirme kapanması tamamlandı | `utils/navigationData.ts`, `components/molecules/MegaMenuPanel.vue`, `components/organisms/AppHeader.vue` | **Tamamlandı** | Korunacak | Faz 5.5.3 (Tamamlandı) |
| H4 | **Footer Bülten & Marka & 4 Link Sütunu:** Newsletter (onay kutulu), 4 sütun (*Hakkımızda*, *Popüler Kategoriler*, *Müşteri Hizmetleri*, *Özel Sayfalar*), sosyal ikonlar, B Corp / Cruelty Free rozetleri | `AppFooter` mevcut: Newsletter + 4 sütun + rozetler + Visa/Mastercard | `components/organisms/AppFooter.vue` | Kısmen tamamlandı | Hedef sitedeki eksik müşteri hizmetleri bağlantılarını (*Teslimat ve Kargo*, *Kurumsal Satış*, *Çerez Politikası*) ve sosyal medya ikonlarını ekleme | P2 · Faz 5.5.3 |

---

### 2.3 Kategoriler ve Alt Kategoriler

| # | Hedef Sitedeki İşlev / Kapsam | Mevcut Projedeki Karşılığı | İlgili Kaynak Dosyaları | Durum | Yapılması Gereken Geliştirmeler | Öncelik & Faz |
| :-: | :--- | :--- | :--- | :---: | :--- | :---: |
| K1 | **Kapsamlı Kategori & Alt Kategori Ağacı:** Parfüm (Niş, Kadın, Erkek, Unisex, Seyahat), Kolonya (Klasik, İmza, Mendil), Ev Dekorasyonu (Çubuklu Oda Kokusu, Oda Spreyleri, Mumlar, Dev Mumlar, Ev Aksesuarları), Banyo & Vücut (Sıvı Sabun, Refill, Losyon, El Kremi, Duş Jeli, Saç Bakım, Saç & Vücut Misti), Hediye Setleri | `categories.json` **30 kategoriye (5 ana + 25 alt kategori)** çıkarıldı; `CategoryTreeNode`, `/api/categories/tree`, `subcategories`/`parentCategory` ve üst kategori ürün filtreleme eklendi (`product.categorySlug` ilişkileri korundu) | `server-api/data/categories.json`, `types/catalog.ts`, `server-api/src/services/catalogService.ts`, `server-api/src/routes/catalogRoutes.ts` | Kısmen tamamlandı | Kategori ağacı ve API altyapısı hazır; sonraki adımlarda yeni alt kategorilere örnek ürün dağıtımı ve mega menü/filtre UI entegrasyonu yapılacak | Faz 5.5.2 (Kısmen Tamamlandı) · Faz 5.5.3 |
| K2 | **Kategori Sayfası Üst SEO Açıklaması (`Devamını Göster`):** H1 + daraltılabilir kategori tanıtım metni | Basit başlık + açıklama var, daraltma yok | `pages/category/[slug].vue` | Kısmen tamamlandı | Kategori açıklamasına `Devamını Göster / Gizle` akordeonu ekleme | P2 · Faz 5.5.3 |

---

### 2.4 Ürün ve Koleksiyon Kapsamı

| # | Hedef Sitedeki İşlev / Kapsam | Mevcut Projedeki Karşılığı | İlgili Kaynak Dosyaları | Durum | Yapılması Gereken Geliştirmeler | Öncelik & Faz |
| :-: | :--- | :--- | :--- | :---: | :--- | :---: |
| U1 | **Ürün Kataloğu Genişliği:** Hedef sitede `tüm ürünler (353)` (`banyo & vücut 88` vb.) | `products.json` **355 benzersiz ürün ve 765 varyanta** çıkarıldı (`prod-001`..`prod-108` ve tüm varyant ID'leri korundu); 30 kategorinin ve 26 koleksiyonun tamamına dağıtıldı | `server-api/data/products.json`, `tests/catalog-data.spec.ts` | **Tamamlandı** | Faz 6'da ürün görselleri gerçek/çok açılı görsellerle güncellenecek | Faz 5.5.2 (Tamamlandı) |
| U2 | **Koleksiyonlar & Kreasyonlar:** İstanbul, Golden Hour, 1895, Pera, Bosphorus, Çırağan, Collection Atelier, J.C.R., Parfum Artisanal, Bereket, Japon Koleksiyonu, My Beautiful Garden, Leopard + Kreasyonlar (Yeşil Çay, Mandalina, Amber, Yasemin, Gül, Ice, Limon Otu & Bal vb.) | `collections.json` **26 koleksiyona** (`signature`, `collection`, `creation` türleri) çıkarıldı; `CollectionKind`, `GET /api/collections?kind=` ve dinamik `productCount` eklendi (mevcut 8 ID/slug ve ürün ilişkileri korundu) | `server-api/data/collections.json`, `types/catalog.ts`, `server-api/src/services/catalogService.ts`, `server-api/src/routes/catalogRoutes.ts` | Kısmen tamamlandı | Koleksiyon altyapısı ve API tamamlandı; yeni koleksiyonlara örnek ürün dağıtımı ve mega menü bağlantıları sonraki adımlarda eklenecek | Faz 5.5.2 (Altyapı Tamamlandı) · Faz 5.5.3 |
| U3 | **Markalar (PDF Gereksinimi):** PDF'te 8 marka zorunlu | `brands.json` içinde **8 örnek marka** + `/brands/[slug]` | `server-api/data/brands.json`, `pages/brands/[slug].vue` | Tamamlandı | Korunacak (PDF gereksinimi gereği) | - |

---

### 2.5 Ürün Varyantları, Detay Sayfası ve Galeriler

| # | Hedef Sitedeki İşlev / Kapsam | Mevcut Projedeki Karşılığı | İlgili Kaynak Dosyaları | Durum | Yapılması Gereken Geliştirmeler | Öncelik & Faz |
| :-: | :--- | :--- | :--- | :---: | :--- | :---: |
| V1 | **Çok Açılı Ürün Galerisi:** 50 ml'de 8 görsel, 125 ml'de 5 görsel, oklar ve küçük görsel sekmeleri | 264 üründeki çapraz kategori görsel uyumsuzluğu giderildi (`355/355` kategoriye uyumlu); ancak `image-generator` kota sınırı (`HTTP 429`) nedeniyle 355 ürün hâlâ **16 temel stüdyo fotoğrafı + 4 detay kırpması** paylaşmaktadır | `public/images/products/*.jpg`, `server-api/data/products.json`, `components/organisms/ProductDetailGallery.vue`, `tests/catalog-data.spec.ts` | **Kısmen tamamlandı** | Ürüne özel benzersiz özgün/lisanslı görsel sayısının artırılması (kota yenilendiğinde) | Faz 6+ |
| V2 | **Varyant Seçimi (Hacim / Konsantrasyon):** Küçük görselli varyant butonları (`125ML`, `50ML`, `12ML`, `Extrait`), anlık fiyat, SKU ve galeri değişimi | `VariantSelector` + `ProductDetailInfo` fiyat, SKU, stok rozeti (`Stokta Var` / `Stokta Yok`) ve galeri slayt senkronizasyonu (`activeSlideIndex`) eklendi | `components/molecules/VariantSelector.vue`, `components/organisms/ProductDetailInfo.vue`, `components/organisms/ProductDetailGallery.vue`, `pages/product/[id].vue` | **Tamamlandı** | Faz 6'da çok açılı gerçek ürün görselleriyle zenginleştirilecek | Faz 5.5.3 (Tamamlandı) |
| V3 | **Koku Piramidi & Kalıcılık / Yayılma Göstergeleri:** Üst/Kalp/Dip notalar + `Koku Karakteri`, `Uçuculuk`, `Kalıcılık Seviyesi` (nokta ölçeği) | `ScentNotesList` + `getScentPerformance` (`utils/productDetails.ts`) ile uygun kategorilerde 5 noktalı **Kalıcılık** ve **Yayılma** göstergeleri eklendi | `utils/productDetails.ts`, `components/organisms/ProductDetailInfo.vue` | **Tamamlandı** | Korunacak | Faz 5.5.3 (Tamamlandı) |
| V4 | **5 Ürün Detay Akordeonu:** `Açıklama`, `Ürün İçeriği`, `Kullanım`, `SSS`, `Yorumlar` + `Mağazada Bul` modalı | `ProductDetailInfo` içinde `Açıklama`, `Ürün İçeriği`, `Kullanım`, `Sıkça Sorulan Sorular` akordeonları, altta `ProductReviews` ve `/api/stores` verisini kullanan `FindInStoreModal.vue` (`Mağazada Bul`) eklendi | `utils/productDetails.ts`, `components/organisms/ProductDetailInfo.vue`, `components/organisms/FindInStoreModal.vue`, `pages/product/[id].vue` | **Tamamlandı** | Korunacak | Faz 5.5.3 (Tamamlandı) |
| V5 | **Benzer Ürünler & Koleksiyonun Diğer Ürünleri:** Detayda ilgili ürünler karuseli | `Benzer Ürünler` (`ProductGrid`) mevcut | `pages/product/[id].vue` | Tamamlandı | İsteğe bağlı `Koleksiyonun Diğer Ürünleri` bağlantısı eklenebilir | P3 · Faz 5.5.3 |

---

### 2.6 Arama, Filtreleme, Sıralama ve Sayfalama

| # | Hedef Sitedeki İşlev / Kapsam | Mevcut Projedeki Karşılığı | İlgili Kaynak Dosyaları | Durum | Yapılması Gereken Geliştirmeler | Öncelik & Faz |
| :-: | :--- | :--- | :--- | :---: | :--- | :---: |
| S1 | **Canlı Arama Çekmecesi:** Üst arama ikonuna tıklayınca açılan panel, hızlı kategori etiketleri, canlı öneriler, `Popüler Ürünler` & `Yeni Gelenler` sütunları | `SearchBar.vue` içine canlı öneri açılır listesi (`suggestions`, `selectSuggestion`), `useProducts.ts` uyumu ve `AppHeader.vue` debounced canlı öneri bağlantısı eklendi; `getSearchSuggestions` koleksiyon/kategori/nota eşleşmesiyle genişletildi | `components/molecules/SearchBar.vue`, `components/organisms/AppHeader.vue`, `composables/useProducts.ts`, `pages/search.vue`, `server-api/src/services/catalogService.ts` | **Tamamlandı** | Korunacak | Faz 5.5.3 (Tamamlandı) |
| S2 | **Filtreleme (Kategori & Arama):** Hedef sitede 12 akordeon faset (kategori sayılarıyla, koku karakteri, kalıcılık, koleksiyon, fiyat aralığı, cinsiyet, yayılma vb.) | `FilterSidebar.vue` ve `FilterDrawer.vue` içine **Kategori**, **Koleksiyon**, **Koku Ailesi**, **Fiyat Aralığı**, **Hacim** (`volume`) ve **Stok Durumu** (`inStock`) filtreleri eklendi; Express API + URL query senkronizasyonu tamamlandı | `utils/filterOptions.ts`, `components/organisms/FilterSidebar.vue`, `pages/category/[slug].vue`, `pages/search.vue`, `server-api/src/utils/queryParser.ts`, `server-api/src/services/catalogService.ts` | **Tamamlandı** | Korunacak | Faz 5.5.3 (Tamamlandı) |
| S3 | **Sıralama & Sayfalama:** `Varsayılan`, `Yeni Gelenler`, `Artan Fiyat`, `Azalan Fiyat`, `En Çok Değerlendirilen` + numaralı sayfalama | `PaginationControls` ve 5 sıralama seçeneği Express API + UI'da tam çalışıyor | `components/molecules/PaginationControls.vue`, `server-api/src/utils/queryParser.ts` | Tamamlandı | Korunacak | - |

---

### 2.7 Sepet ve Favoriler

| # | Hedef Sitedeki İşlev / Kapsam | Mevcut Projedeki Karşılığı | İlgili Kaynak Dosyaları | Durum | Yapılması Gereken Geliştirmeler | Öncelik & Faz |
| :-: | :--- | :--- | :--- | :---: | :--- | :---: |
| C1 | **Mini Sepet Çekmecesi (`MiniCartDrawer`):** Adet artırma/azaltma, silme, ücretsiz kargo barı (hedef: 3000 TL, proje: 1500 TL), sepette çapraz satış ürünleri | Adet/silme/ücretsiz kargo barı/Sepeti Görüntüle/Ödemeye Geç mevcut; sepette önerilen ürünler yok | `components/organisms/MiniCartDrawer.vue` | Tamamlandı | İsteğe bağlı ücretsiz kargo eşiğini (ör. 3000 TL) hedef siteyle hizalama ve önerilen ürünler ekleme | P2 · Faz 5.5.3 |
| C2 | **Sepet Sayfası & Hediye Paketi / Kupon:** `Hediye Paketi İstiyorum` (Hediye Baş Harfi + Hediye Notu), kupon kodu alanı, çapraz satış | `pages/cart.vue`, `stores/cart.ts`, `utils/cartExtras.ts` ve `CheckoutSummary.vue` üzerinde aktif/süresi dolmuş/geçersiz kupon kontrolü (`BOTANICA10`, `TANISMA10`, `ATELIER15`, `YILBASI2025`), hediye paketi (+49,90 TL) ve hediye notu eklendi; ödeme ve sipariş onayına aktarılıyor | `utils/cartExtras.ts`, `stores/cart.ts`, `composables/useCart.ts`, `pages/cart.vue`, `components/organisms/CheckoutSummary.vue` | **Tamamlandı** | Korunacak | Faz 5.5.3 (Tamamlandı) |
| C3 | **Favoriler:** Kalp ikonuyla ekleme/çıkarma, giriş yapmayan misafiri giriş modalına/sayfasına yönlendirme, `/account/favorites` listesi | Tam çalışıyor (Firestore + Auth) | `composables/useFavorites.ts`, `stores/favorites.ts`, `pages/account/favorites.vue` | Tamamlandı | Korunacak | - |

---

### 2.8 Üyelik ve Hesap İşlemleri

| # | Hedef Sitedeki İşlev / Kapsam | Mevcut Projedeki Karşılığı | İlgili Kaynak Dosyaları | Durum | Yapılması Gereken Geliştirmeler | Öncelik & Faz |
| :-: | :--- | :--- | :--- | :---: | :--- | :---: |
| M1 | **Giriş / Kayıt / Şifre Sıfırlama:** Kayıtta Ad, Soyad, E-posta, Telefon, Şifre, Doğum Tarihi, Cinsiyet, Üyelik/Açık Rıza onayları | `AuthForm` içinde Ad Soyad, E-posta, Şifre mevcut; telefon ve sözleşme onayı yok | `components/organisms/AuthForm.vue`, `pages/login.vue`, `pages/register.vue`, `pages/forgot-password.vue` | Kısmen tamamlandı | Kayıt formuna telefon alanı (opsiyonel/zorunlu) ve üyelik/aydınlatma onay kutusu ekleme | P2 · Faz 5.5.3 |
| M2 | **Hesabım Sayfaları (`/account/*`):** Profilim, Siparişlerim (Liste + Detay), Adreslerim, Favorilerim, Yorumlarım | 6 CSR sayfası + Firestore CRUD + yorum düzenleme/silme tam çalışıyor | `pages/account/**/*.vue`, `composables/useFirestoreData.ts` | Tamamlandı | *(Not: Hedef sitedeki üye paneli giriş gerektirdiği için birebir ekran karşılaştırması **Doğrulanamadı**)* | - |

---

### 2.9 Üye ve Misafir Ödeme Akışları

| # | Hedef Sitedeki İşlev / Kapsam | Mevcut Projedeki Karşılığı | İlgili Kaynak Dosyaları | Durum | Yapılması Gereken Geliştirmeler | Öncelik & Faz |
| :-: | :--- | :--- | :--- | :---: | :--- | :---: |
| P1 | **Misafir Olarak Ödeme (Guest Checkout):** `/orders/checkout/` ekranında `Giriş Yap` yanında `Misafir Olarak Ödeme` (E-posta + Telefon + KVKK onayı ile üye olmadan devam etme) | `GuestCheckoutForm.vue`, `pages/checkout.vue` ve `pages/order-confirmation/[id].vue` ile misafir olarak iletişim/adres/KVKK doğrulamalı 3 adımlı ödeme simülasyonu ve güvenli yerel `GuestOrder` modeli tamamlandı (Firestore kuralları gevşetilmedi) | `components/organisms/GuestCheckoutForm.vue`, `components/organisms/OrderConfirmationCard.vue`, `pages/checkout.vue`, `pages/order-confirmation/[id].vue`, `types/order.ts`, `utils/cartExtras.ts` | **Tamamlandı** | Korunacak | Faz 5.5.3 (Tamamlandı) |
| P2 | **Çok Adımlı Ödeme & Onay:** `1. Adres & Kargo` → `2. Ödeme Seçenekleri` → `3. Onay` | Üye (Firestore `orders`) ve misafir (`GuestOrder`) akışları tek ödeme & onay akışında indirim/hediye paketi/hediye notu desteğiyle birleştirildi | `pages/checkout.vue`, `pages/order-confirmation/[id].vue`, `components/organisms/OrderConfirmationCard.vue` | **Tamamlandı** | Korunacak | Faz 5.5.3 (Tamamlandı) |

---

### 2.10 Teslimat ve Adres Formları

| # | Hedef Sitedeki İşlev / Kapsam | Mevcut Projedeki Karşılığı | İlgili Kaynak Dosyaları | Durum | Yapılması Gereken Geliştirmeler | Öncelik & Faz |
| :-: | :--- | :--- | :--- | :---: | :--- | :---: |
| T1 | **Adres Formu Alanları:** `Adres Başlığı`, `Ad Soyad`, `Telefon Numarası`, `İl`, `İlçe`, `Posta Kodu` / `Açık Adres`, `Fatura Adresi` / `Bireysel-Kurumsal` | `AddressModal.vue` içine Türkçe doğrulamalı **Telefon Numarası** ve **Posta Kodu** alanları ile ekleme/düzenleme (`initialAddress`) desteği eklendi; `AddressBook.vue` ve `pages/account/addresses.vue` üzerinde ekleme/düzenleme/silme tamamlandı (eski adreslerle geriye dönük uyumlu) | `components/organisms/AddressModal.vue`, `components/organisms/AddressBook.vue`, `pages/account/addresses.vue`, `types/user.ts`, `firestore.rules` | **Tamamlandı** | Korunacak | Faz 5.5.3 (Tamamlandı) |
| T2 | **Kargo Seçenekleri:** Standart Teslimat (3000 TL üzeri ücretsiz), Aynı Gün Teslimat, Hızlı Teslimat | `Standart Kargo` (1500 TL üzeri ücretsiz) + `Hızlı Kargo` mevcut | `pages/checkout.vue`, `types/order.ts` | Tamamlandı | Teslimat açıklamalarını hedef sitedeki seçeneklerle (Standart / Aynı Gün / Hızlı) uyumlu hale getirme | P2 · Faz 5.5.3 |

---

### 2.11 Kampanyalar ve Yardımcı Sayfalar

| # | Hedef Sitedeki İşlev / Kapsam | Mevcut Projedeki Karşılığı | İlgili Kaynak Dosyaları | Durum | Yapılması Gereken Geliştirmeler | Öncelik & Faz |
| :-: | :--- | :--- | :--- | :---: | :--- | :---: |
| Y1 | **Kampanyalar / İndirimli Setler:** Hedef sitede `/kampanyalar/` 404 veriyor; aktif kampanyalar `/indirimli-hediye-setleri-2026/` ve `/yilbasi-ozel/` üzerinden sunuluyor | `/campaigns` SSR sayfası çalışıyor (4 kampanya) | `pages/campaigns.vue`, `server-api/data/campaigns.json` | Tamamlandı | Kampanya kartlarını indirimli ürün/koleksiyon rotalarına bağlama | P2 · Faz 5.5.2 |
| Y2 | **Mağaza Bulucu (`/address/stores/`):** Ülke/konum bazlı mağaza listesi ve arama | `/stores` SSR sayfası mevcut (6 mağaza) | `pages/stores.vue`, `components/organisms/StoreLocatorList.vue` | Tamamlandı | Şehir/ilçe filtreleme veya arama kutusu eklenebilir | P2 · Faz 5.5.3 |
| Y3 | **Statik / Bilgilendirme Sayfaları:** Hakkımızda (`/miras/`), SSS (`/sikca-sorulan-sorular/`), İletişim (`/bize-ulasin/`), KVKK/Gizlilik, İade ve Değişim, Teslimat ve Kargo | 6 SSG sayfası (`/about`, `/faq`, `/contact`, `/privacy-policy`, `/return-policy`, `/terms`) mevcut | `pages/{about,faq,contact,privacy-policy,return-policy,terms}.vue` | Tamamlandı | SSS ve İade metinlerine hedef sitedeki teslimat/kargo özetlerinin eklenmesi | P3 · Faz 5.5.3 |

---

### 2.12 Mobil, Tablet ve Masaüstü Davranışları

| # | Hedef Sitedeki İşlev / Kapsam | Mevcut Projedeki Karşılığı | İlgili Kaynak Dosyaları | Durum | Yapılması Gereken Geliştirmeler | Öncelik & Faz |
| :-: | :--- | :--- | :--- | :---: | :--- | :---: |
| R1 | **Mobil Menü Çekmecesi (375px):** Üstte `Giriş Yap \| Üye Ol`, 9 kategorinin alt menü oklarıyla (`>`) açılan iç ağacı | `MobileMenuDrawer.vue` masaüstündeki `DESKTOP_NAV_ITEMS` (`utils/navigationData.ts`) ile bağlandı; 8 alt menülü başlık için akordeon aç/kapa ve yönlendirme tamamlandı | `components/organisms/MobileMenuDrawer.vue`, `utils/navigationData.ts` | **Tamamlandı** | Korunacak | Faz 5.5.3 (Tamamlandı) |
| R2 | **Mobil Filtre Çekmecesi & 2 Sütun Grid:** 375px'te 2 sütun ürün gridi, `Filtrele` & `Sıralama` butonları | 2 sütun grid ve `FilterDrawer` içindeki tüm gelişmiş filtreler (Fiyat, Koleksiyon, Hacim, Stok, Koku Ailesi) çalışıyor | `components/organisms/FilterDrawer.vue`, `components/organisms/FilterSidebar.vue`, `components/organisms/ProductGrid.vue` | **Tamamlandı** | Korunacak | Faz 5.5.3 (Tamamlandı) |
| R3 | **Tablet (768px) & Masaüstü (1440px):** 3 ve 4 sütun grid, tam mega menü, sabit sol filtre paneli | Masaüstü (1440px), tablet (768px) ve mobil (375px) görünümleri canlı tarayıcıda doğrulandı | `assets/css/main.css`, `components/organisms/ProductGrid.vue` | **Tamamlandı** | Korunacak | Faz 5.5.3 (Tamamlandı) |

---

## 3. Önerilen Uygulama Sırası (Faz 5.5.2 → Faz 6)

1. **Faz 5.5.2 — Katalog ve Veri Kapsamı Genişletmesi:**
   - `categories.json` içine alt kategoriler (`refill`, `el-kremi`, `oda-spreyi`, `kolonyali-mendil`, `sac-vucut-misti`, `unisex-parfum`, `nis-parfum` vb.) ve kategori hiyerarşisi eklenmesi.
   - `collections.json` ve `products.json` kapsamının (yeni koleksiyonlar, kalıcılık/yayılma/içerik/kullanım alanları, daha zengin varyantlar ve ürün çeşitliliği) genişletilmesi.
2. **Faz 5.5.3 — UX, Mega Menü, Filtre, Adres ve Misafir Ödeme Eksiklerinin Giderilmesi:**
   - **P0:** `AddressModal.vue` telefon & posta kodu alanları; **Misafir Olarak Ödeme (Guest Checkout)** akışı; `AppHeader.vue` içindeki tüm üst menü öğeleri için hover mega menüler; `FilterSidebar.vue` / `FilterDrawer.vue` fiyat/koleksiyon/hacim filtreleri.
   - **P1:** `MobileMenuDrawer.vue` alt kategori akordeonu; `ProductDetailInfo.vue` akordeon sekmeleri (Açıklama / İçerik / Kullanım / SSS) + kalıcılık/yayılma göstergesi + `Mağazada Bul` modalı; `pages/cart.vue` kupon kodu & hediye paketi/notu.
   - **P2:** Duyuru barında kopyalanabilir kupon kodu, `EditorialBannerSlider` (4 slayt), `AppFooter` ek bağlantılar ve `SearchBar` popüler/hızlı kategori önerileri.
3. **Faz 5.5.4 — Kapanış Doğrulaması:**
   - `FEATURE_PARITY_CHECKLIST.md` durumlarının güncellenmesi, yeni Vitest testleri, `typecheck`, `build`, `generate`.
4. **Faz 6+ — Görsel Kalite, Final Testleri ve Teslim (Devredilen):**
   - **Atelier Botanica** marka adı korunarak referans site logosu/fotoğrafları kopyalanmadan özgün veya uygun lisanslı görsellerle 355 ürün tekrarının azaltılması ve geçici SVG’lerin (`newyear-hero.svg`, `pillars/*.svg`) fotoğraflarla değiştirilmesi (`HTTP 429` / `HTTP 503` nedeniyle devredildi).
   - Kalan 7 üst menü/alt kategori kapsam doğrulaması, Firebase Emulator güvenlik testi, Mobil Lighthouse (`>= 80`), kısa rapor ve demo videosu.


---

## Faz 6+ Ek Kapsam Tamamlama Özeti (22.12.2026)

- **Ana Sayfa Tanıtım Kartları & Koku Danışmanı:** `BrandPillarsSection.vue` (`Mağaza Bulucu`, `Hikayemiz`, `Sürdürülebilirlik`, `SSS`) ve `ScentFinderModal.vue` (`İmza Kokunu Bul` 3 adımlı etkileşimli test) ana sayfaya eklendi.
- **Yeni SSG Sayfaları:** `/sustainability` (`pages/sustainability.vue`), `/shipping` (`pages/shipping.vue`), `/corporate` (`pages/corporate.vue`) oluşturuldu, `nuxt.config.ts` prerender kurallarına ve `AppFooter.vue` bağlantılarına eklendi.
- **Mevcut Bilgi Sayfalarının Derinleştirilmesi:**
  - `/stores`: `stores.json` 12 mağazaya çıkarıldı; `StoreLocatorList.vue` içine canlı arama, toplam sayı ve yol tarifi eklendi.
  - `/about`: 2 editoryal bölüm ve 6 aşamalı `1895–2026` zaman çizelgesine genişletildi.
  - `/faq`: 3 sütunlu iletişim kutuları, canlı SSS arama filtresi ve 15 soru/cevap eklendi.
- **Katalog Görsel Çeşitliliği:** `hair-mist.jpg` ve `perfume-4.jpg` görselleri oluşturuldu ve `products.json` içindeki 39 ürüne atandı (ek görsel üretimi HTTP 429 kota sınırına takıldığı için 16 benzersiz ürün görseli + 4 banner görseliyle sınırlandı).
