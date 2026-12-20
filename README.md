# Atelier Rebul E-Ticaret Ön Yüz Klonu (Web Programlama Dönem Projesi)

Bu proje, Web Programlama dersi dönem projesi kapsamında **Atelier Rebul Türkiye** (`atelierrebul.com.tr`) e-ticaret sitesinin ön yüzünün **Nuxt 3**, **Vue 3**, **TypeScript (`strict: true`)**, **Pinia**, **Atomic Design**, **Express (yerel JSON API)** ve **Firebase (Auth + Firestore)** teknolojileriyle yeniden geliştirilmesidir.

> **Hedef Site Seçim Gerekçesi:** Atelier Rebul; parfüm, kolonya, ev kokuları ve banyo/vücut bakım kategorileri, hacim/koku notası varyantları, koleksiyon sayfaları, mega menüsü, mini sepet çekmecesi ve çok adımlı ödeme akışıyla 15+ sayfa ve tüm zorunlu e-ticaret bileşenlerini doğal biçimde karşılayan zengin bir yapıya sahiptir.
>
> **Etik Notu:** Proje yalnızca eğitim amaçlıdır. Hedef siteden logo, ürün fotoğrafı, metin kopyalama veya API scraping yapılmaz.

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

### 4. Doğrulama ve Build Komutları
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

## Klasör Yapısı (Faz 3 Sonu)

```text
.
├── assets/css/         # tokens.css, main.css (doğrulanmış tasarım sistemi)
├── components/
│   ├── atoms/          # 16 Atom bileşeni (store/API erişimi yok)
│   ├── molecules/      # 13 Molecule bileşeni (yalnızca props/emit)
│   └── organisms/      # 18 Organism bileşeni (Header, Footer, ProductCard, Drawers, Modals vb.)
├── layouts/            # 4 Sayfa iskeleti (default, auth, checkout, account)
├── pages/              # index.vue (SSR), ui-preview.vue (geliştirme önizleme)
├── public/images/      # Üretilmiş fotorealistik ürün/banner görselleri ve SVG yer tutucular
├── scripts/            # ensure-port.mjs (3000/3001 port kilidi)
├── stores/             # Pinia store'ları (Faz 4)
├── composables/        # Composition API mantığı (Faz 4)
├── middleware/         # Route middleware'leri (Faz 5)
├── types/              # Merkezi TypeScript arayüzleri (20 tip/arayüz, strict)
├── utils/              # Yardımcı saf fonksiyonlar
├── plugins/            # Nuxt eklentileri (Faz 5: firebase.client.ts)
├── server-api/         # Express + yerel JSON API (15 katalog ucu + /api/health)
├── tests/              # Vitest birim ve Supertest entegrasyon testleri (22 test)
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

*Faz 3 sonunda `pages/index.vue` (`ssr: true`) ve geliştirme önizleme sayfası `pages/ui-preview.vue` aktiftir. Tüm 26 sayfalık SSR / SSG / CSR tablosu için [PROJE_YOL_HARITASI.md](./PROJE_YOL_HARITASI.md) dosyasına bakınız.*
