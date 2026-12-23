# Atelier Botanica — E-Ticaret Ön Yüz Klonu (Web Programlama Dönem Projesi)

Bu proje, Web Programlama dersi dönem projesi kapsamında **Atelier Rebul Türkiye** (`atelierrebul.com.tr`) e-ticaret sitesinin ön yüzünün **Atelier Botanica** marka adı korunarak **Nuxt 3**, **Vue 3**, **TypeScript (`strict: true`)**, **Pinia**, **Atomic Design**, **Express (yerel JSON API)** ve **Firebase (Auth + Firestore)** teknolojileriyle yeniden geliştirilmesidir.

> **Hedef Site Seçim Gerekçesi:** Atelier Rebul; parfüm, kolonya, ev kokuları ve banyo/vücut bakım kategorileri, hacim/koku notası varyantları, koleksiyon sayfaları, mega menüsü, mini sepet çekmecesi ve çok adımlı ödeme akışıyla 15+ sayfa asgari eşiğinin ötesinde tüm e-ticaret bileşenlerini doğal biçimde karşılayan zengin bir yapıya sahiptir.
>
> **Kapsam, Telif ve Güvenlik Notu:** Proje yalnızca eğitim amaçlıdır ve [proje_gereksinimleri.pdf](./proje_gereksinimleri.pdf) belgesini esas alır. Katalog kapsamı 100 ürün alt sınırıyla sınırlı tutulmamış (`355 ürün / 742 varyant / 33 kategori / 27 koleksiyon / 12 mağaza`), hedef sitenin sayfa ve işlev kapsamı denetlenmiştir. Referans sitenin orijinal logo, ürün fotoğrafı ve metinleri doğrudan kopyalanmaz; **Atelier Botanica** marka adı korunarak özgün, yer tutucu veya uygun lisanslı görseller kullanılır. Hedef site API'lerine otomatik istek (scraping), gerçek ödeme entegrasyonu ve ticari kullanım kesinlikle yasaktır.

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

# SSR üretim derlemesi (.output/server)
npm run build

# Statik HTML üretimi (.output/public)
npm run generate
```

---

## Klasör Yapısı (Faz 4 Sonu)

```text
.
├── assets/css/         # tokens.css, main.css (doğrulanmış tasarım sistemi)
├── components/
│   ├── atoms/          # 16 Atom bileşeni (store/API erişimi yok)
│   ├── molecules/      # 13 Molecule bileşeni (yalnızca props/emit)
│   └── organisms/      # 31 Organism bileşeni (Header, Footer, ProductCard, Drawers, Modals, Sayfa Bölümleri)
├── layouts/            # 4 Sayfa iskeleti (default, auth, checkout, account)
├── pages/              # 14 aktif kullanıcı sayfası (8 SSR + 6 SSG) + ui-preview.vue (dev)
├── public/images/      # Üretilmiş fotorealistik ürün/banner görselleri ve SVG yer tutucular
├── scripts/            # ensure-port.mjs (3000/3001 port kilidi)
├── stores/             # 5 Pinia store (ui, catalog, cart, favorites, auth)
├── composables/        # 7 Composable (useProducts, useCart, useFavorites, useAuth, useDebounce, useFormValidation, useToast)
├── middleware/         # Route middleware'leri (Faz 5)
├── types/              # Merkezi TypeScript arayüzleri (20 tip/arayüz, strict)
├── utils/              # Yardımcı saf fonksiyonlar (focusTrap.ts vb.)
├── plugins/            # Nuxt eklentileri (Faz 5: firebase.client.ts)
├── server-api/         # Express + yerel JSON API (15 katalog ucu + /api/health)
├── tests/              # Vitest birim ve Supertest entegrasyon testleri (28 test)
├── error.vue           # Özel 404 / hata ekranı
├── AGENTS.md           # Ajan ve mimari kuralları
├── AI-LOG.md           # Yapay zeka kullanım günlüğü
├── PROJECT_HANDOFF.md  # Conversation geçiş / devir belgesi
├── PROJE_YOL_HARITASI.md
├── REQUIREMENTS_CHECKLIST.md
├── nuxt.config.ts
└── tsconfig.json
```

---

## Sayfa – Render Modu Tablosu

*Faz 5 kapanışı ile birlikte **8 SSR**, **6 SSG** ve **12 CSR** sayfasının tamamı (`/cart`, `/checkout`, `/order-confirmation/[id]`, `/login`, `/register`, `/forgot-password`, `/account/*`) oluşturulup doğrulanmıştır (`pages/ui-preview.vue` geliştirme önizleme sayfasıdır).*
