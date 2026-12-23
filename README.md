# Atelier Botanica — E-Ticaret Ön Yüz Klonu (Web Programlama Dönem Projesi)

Bu proje, Web Programlama dersi dönem projesi kapsamında **Atelier Rebul Türkiye** (`atelierrebul.com.tr`) e-ticaret sitesinin ön yüzünün **Atelier Botanica** marka adı korunarak **Nuxt 3**, **Vue 3**, **TypeScript (`strict: true`)**, **Pinia**, **Atomic Design**, **Express (yerel JSON API)** ve **Firebase (Auth + Firestore)** teknolojileriyle yeniden geliştirilmesidir.

> **Hedef Site Seçim Gerekçesi:** Atelier Rebul; parfüm, kolonya, ev kokuları ve banyo/vücut bakım kategorileri, hacim/koku notası varyantları, koleksiyon sayfaları, mega menüsü, mini sepet çekmecesi ve çok adımlı ödeme akışıyla 15+ sayfa asgari eşiğinin ötesinde tüm e-ticaret bileşenlerini doğal biçimde karşılayan zengin bir yapıya sahiptir.
>
> **Kapsam, Telif ve Güvenlik Notu:** Proje yalnızca eğitim amaçlıdır ve [proje_gereksinimleri.pdf](./proje_gereksinimleri.pdf) belgesini esas alır. Katalog kapsamı 100 ürün alt sınırıyla sınırlı tutulmamış (`694 ürün / 1081 varyant / 47 kategori / 31 koleksiyon / 12 mağaza`), hedef sitenin sayfa ve işlev kapsamı denetlenmiştir. Referans sitenin orijinal logo, ürün fotoğrafı ve metinleri doğrudan kopyalanmaz; **Atelier Botanica** marka adı korunarak özgün, yer tutucu veya uygun lisanslı görseller kullanılır. Hedef site API'lerine otomatik istek (scraping), gerçek ödeme entegrasyonu ve ticari kullanım kesinlikle yasaktır.

---

## Kurulum ve Çalıştırma (Yerel Bilgisayar)

### Ön Koşullar
- **Node.js** `>= 20` (v24 ile test edilmiştir)
- **npm** `>= 10`

### 1. Bağımlılıkları Yükleme
```bash
npm install
```
*(Windows PowerShell'de `npm.ps1` ExecutionPolicy uyarısı alırsanız `npm.cmd install` kullanın veya `cmd` / Git Bash üzerinden çalıştırın.)*

### 2. Ortam Değişkenleri
```bash
cp .env.example .env
```
*(Faz 1 aşamasında `.env` olmadan da varsayılan `localhost:3001/api` ayarı ile açılır.)*

### 3. Express Katalog API ve Geliştirme Sunucusunu Başlatma
İki ayrı terminalde API ve Nuxt ön yüzünü çalıştırabilirsiniz. Port çakışmasını önlemek için **Nuxt frontend yalnızca `3000`**, **Express API yalnızca `3001`** portuna sabitlenmiştir (`scripts/ensure-port.mjs` port doluysa otomatik port değiştirmeyi engeller):

```bash
# Terminal 1 — Yerel Express Katalog API (Sabit Port: 3001)
npm run api

# Terminal 2 — Nuxt 3 Ön Yüz (Sabit Port: 3000)
npm run dev
```
*(PowerShell'de script engeli alırsanız `npm.cmd run api` ve `npm.cmd run dev` kullanın. Eğer `[PORT HATASI] 3000 portu ... kullanılıyor` uyarısı alırsanız `netstat -ano | findstr ":3000"` ile portu kullanan süreci kontrol edin.)*

Tarayıcıda görüntüleme ve test adresleri:
- **Nuxt Uygulaması:** `http://localhost:3000`
- **API Sağlık Kontrolü:** `http://localhost:3001/api/health`
- **Ürünler (Filtre/Sıralama/Sayfalama):** `http://localhost:3001/api/products?category=parfum&sort=price_asc&page=1&limit=10`
- **Türkçe Arama:** `http://localhost:3001/api/search?q=istanbul`
- **Kategoriler / Markalar / Koleksiyonlar / Mağazalar:** `/api/categories`, `/api/brands`, `/api/collections`, `/api/campaigns`, `/api/banners`, `/api/stores`

### 4. Firebase & Firestore İndeks Gereksinimleri
Proje `firestore.rules` ve [firestore.indexes.json](./firestore.indexes.json) dosyalarını içerir. Firebase Console → **Firestore Database → Indexes** altında aşağıdaki 3 birleşik indeks `Enabled` olmalıdır:
1. **`orders`:** `userId` (`Ascending`) + `createdAt` (`Descending`)
2. **`reviews`:** `productId` (`Ascending`) + `createdAt` (`Descending`)
3. **`reviews`:** `userId` (`Ascending`) + `createdAt` (`Descending`)

### 5. Doğrulama ve Build Komutları
```bash
# TypeScript tip kontrolü
npm run typecheck

# Vitest birim testleri
npm test

# Firestore güvenlik kuralı testleri (yerel Emulator; Java 21+ gerekir,
# ilk çalıştırmada firebase-tools indirilir; gerçek projeye bağlanmaz)
npm run test:rules

# SSR üretim derlemesi (.output/server)
npm run build

# Statik HTML üretimi (.output/public)
npm run generate
```

---

## Klasör Yapısı

```text
.
├── components/
│   ├── atoms/        # store/API erişimi olmayan en küçük parçalar
│   ├── molecules/    # yalnızca props/emit
│   └── organisms/    # header, footer, kartlar, çekmeceler, modallar, sayfa bölümleri
├── layouts/          # default, auth, checkout, account
├── pages/            # 29 sayfa + ui-preview.vue (geliştirme önizlemesi)
├── stores/           # ui, catalog, cart, favorites, auth
├── composables/      # useAuth, useCart, useProducts, useFavorites, ...
├── middleware/       # auth, guest, cart-not-empty
├── types/            # merkezi TypeScript tipleri
├── utils/            # saf yardımcı fonksiyonlar
├── plugins/          # firebase.client.ts
├── server-api/       # Express + data/*.json
├── tests/            # Vitest birim ve Supertest entegrasyon testleri
├── public/images/    # görsel varlıklar
├── firestore.rules, firestore.indexes.json
└── AGENTS.md, AI-LOG.md
```

---

## Sayfalar ve Render Modları

Modlar `nuxt.config.ts` içindeki `routeRules` ile tanımlanır. SEO gerektiren ve sık değişen katalog sayfaları **SSR**, nadiren değişen bilgi sayfaları **SSG (prerender)**, kullanıcıya özel sayfalar **CSR** (`ssr: false`) çalışır.

| Sayfa | Rota | Mod |
| :--- | :--- | :---: |
| Ana sayfa | `/` | SSR |
| Kategori listeleme | `/category/[slug]` | SSR |
| Ürün detayı | `/product/[id]` | SSR |
| Arama sonuçları | `/search` | SSR |
| Koleksiyon | `/collections/[slug]` | SSR |
| Marka | `/brands/[slug]` | SSR |
| Kampanyalar | `/campaigns` | SSR |
| Mağaza bulucu | `/stores` | SSR |
| Hikayemiz | `/about` | SSG |
| Sürdürülebilirlik | `/sustainability` | SSG |
| Teslimat ve kargo | `/shipping` | SSG |
| Kurumsal satış | `/corporate` | SSG |
| Sıkça sorulan sorular | `/faq` | SSG |
| İletişim | `/contact` | SSG |
| Gizlilik politikası | `/privacy-policy` | SSG |
| İade ve değişim | `/return-policy` | SSG |
| Kullanım koşulları | `/terms` | SSG |
| Sepet | `/cart` | CSR |
| Ödeme | `/checkout` | CSR |
| Sipariş onayı | `/order-confirmation/[id]` | CSR |
| Giriş | `/login` | CSR |
| Kayıt | `/register` | CSR |
| Şifre sıfırlama | `/forgot-password` | CSR |
| Profilim | `/account` | CSR |
| Siparişlerim | `/account/orders` | CSR |
| Sipariş detayı | `/account/orders/[id]` | CSR |
| Adreslerim | `/account/addresses` | CSR |
| Favorilerim | `/account/favorites` | CSR |
| Yorumlarım | `/account/reviews` | CSR |

Toplam: **8 SSR + 9 SSG + 12 CSR = 29 sayfa**. Ayrıca `error.vue` (404 ve genel hata).

---

## Test Kullanıcısı ve Örnek Sipariş

Depoda hazır şifre tutulmaz. Kendi Firebase projenizde:
1. `/register` sayfasından bir test hesabı açın.
2. Sepete ürün ekleyip `BOTANICA10` kuponunu uygulayın.
3. Ödeme adımlarını tamamlayın; örnek sipariş `/account/orders` altında görünür. Ödeme simülasyondur, kart bilgisi istenmez.

Kupon, hediye paketi ve sipariş notunun Firestore'a yazılabilmesi için depodaki güncel `firestore.rules` yayınlanmalıdır. Yayınlanmadıysa sipariş yine oluşur, ek bilgiler yalnızca o tarayıcıda saklanır.

---

## Bilinen Eksikler

- Katalog ve menü kapsamı referans siteyle henüz tam eşleşmiyor.
- Ürünler az sayıda görseli paylaşıyor; bazı bannerlar geçici çizim.
- Mobil Lighthouse performansı son ölçümde 75 (hedef 80).
- Firebase Emulator güvenlik testleri çalıştırılmadı.
- Demo videosu ve kısa rapor hazırlanmadı.
