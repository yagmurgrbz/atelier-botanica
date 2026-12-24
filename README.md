# Atelier Botanica — E-Ticaret Ön Yüz Klonu (Web Programlama Dönem Projesi)

Bu proje, Web Programlama dersi dönem projesi kapsamında **Atelier Rebul Türkiye** (`atelierrebul.com.tr`) e-ticaret sitesinin ön yüzünün **Atelier Botanica** marka adı korunarak **Nuxt 3**, **Vue 3**, **TypeScript (`strict: true`)**, **Pinia**, **Atomic Design**, **Express (yerel JSON API)** ve **Firebase (Auth + Firestore)** teknolojileriyle yeniden geliştirilmesidir.

> **Hedef Site Seçim Gerekçesi:** Atelier Rebul; parfüm, kolonya, ev kokuları ve banyo/vücut bakım kategorileri, hacim/koku notası varyantları, koleksiyon sayfaları, mega menüsü, mini sepet çekmecesi ve çok adımlı ödeme akışıyla 15+ sayfa asgari eşiğinin ötesinde tüm e-ticaret bileşenlerini doğal biçimde karşılayan zengin bir yapıya sahiptir.
>
> **Kapsam, Telif ve Güvenlik Notu:** Proje yalnızca eğitim amaçlıdır ve [proje_gereksinimleri.pdf](./proje_gereksinimleri.pdf) belgesini esas alır. Katalog kapsamı 100 ürün alt sınırıyla sınırlı tutulmamış (`694 ürün / 1081 varyant / 47 kategori / 31 koleksiyon / 34 sayfa / 12 mağaza`), hedef sitenin sayfa ve işlev kapsamı denetlenmiştir. Referans sitenin orijinal logo, ürün fotoğrafı ve metinleri doğrudan kopyalanmaz; **Atelier Botanica** marka adı korunarak özgün, yer tutucu veya uygun lisanslı görseller kullanılır. Hedef site API'lerine otomatik istek (scraping), gerçek ödeme entegrasyonu ve ticari kullanım kesinlikle yasaktır.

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
│   ├── atoms/        # 16 atom: store/API erişimi olmayan en küçük parçalar
│   ├── molecules/    # 15 molecule: yalnızca props/emit
│   └── organisms/    # 57 organism: header, footer, kartlar, çekmeceler, modallar, sayfa bölümleri
├── layouts/          # default, auth, checkout, account
├── pages/            # 34 sayfa + ui-preview.vue (geliştirme önizlemesi)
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
└── AGENTS.md, AI-LOG.md, PROJECT_HANDOFF.md, kontrol listeleri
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
| Koleksiyon dizini | `/collections` | SSR |
| Bilgi sayfaları | `/info/[slug]` | SSR |
| Blog listesi | `/blog` | SSR |
| Blog yazısı | `/blog/[slug]` | SSR |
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
| Hediye bulucu | `/gift-finder` | SSG |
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

Toplam: **12 SSR + 10 SSG + 12 CSR = 34 sayfa**. Ayrıca `error.vue` (404 ve genel hata).

---

## Test Kullanıcısı ve Örnek Sipariş

Depoda hazır şifre tutulmaz. Kendi Firebase projenizde:
1. `/register` sayfasından bir test hesabı açın.
2. Sepete ürün ekleyip `BOTANICA10` kuponunu uygulayın.
3. Ödeme adımlarını tamamlayın; örnek sipariş `/account/orders` altında görünür. Ödeme simülasyondur, kart bilgisi istenmez.

Kupon, hediye paketi ve sipariş notunun Firestore'a yazılabilmesi için depodaki güncel `firestore.rules` yayınlanmalıdır. Yayınlanmadıysa sipariş yine oluşur, ek bilgiler yalnızca o tarayıcıda saklanır.

---

## Doğrulama Sonuçları

| Kontrol | Sonuç (2026-12-24, kod commit'i `0c26810`) |
| :--- | :--- |
| `npm test` | 19 dosya, 108/108 geçti |
| `npm run test:rules` (Firestore Emulator) | 102/102 geçti (51 senaryo × güncel ve Paket 1 öncesi kurallar) |
| `npm run typecheck` | exit 0 |
| `npm run build` | exit 0 |
| `npm run generate` | exit 0, 22 çıktı prerender |
| Temiz dizinde `npm install` | Bu turda tekrarlanmadı (son doğrulama 2026-12-22) |

Lighthouse 13.9.1, yerel production build, `localhost`, 2026-12-24, `840f413` (sonraki arayüz değişikliklerinden sonra yinelenmedi). Mobil sütunları üç ölçümün ortancası, masaüstü tek ölçüm:

| Sayfa | Mobil Perf | Mobil LCP | Masaüstü Perf | Erişilebilirlik (mobil) | Best Practices / SEO |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Ana sayfa | 84 | 4,3 sn | 99 | 93 | 100 / 100 |
| `/category/parfum` | 94 | 2,9 sn | 99 | 100 | 100 / 100 |
| `/product/prod-453` | 81 | 3,3 sn | 93 | 94 | 100 / 100 |

**Mobil performans hedefi (≥ 80) bu üç sayfada sağlanıyor.** Diğer sayfalar ölçülmedi; yayındaki sunucuda sonuç değişebilir.

## Görsel Kaynakları ve Kullanım Koşulları

| Klasör (`public/images/`) | Adet | Kaynak |
| :--- | :---: | :--- |
| `products/` | 162 | Yapay zekâ üretimi stüdyo görselleri (bir kısmı Google Gemini ile proje sahibi tarafından) ve bunlardan alınan tam/yakın/detay kırpımları |
| `banners/`, `pillars/` | 4 + 4 | Yapay zekâ üretimi |
| `pages/` | 37 | Betikle üretilen özgün vektör çizimler (SVG) |
| `placeholders/` | 16 | Özgün SVG yer tutucular |

Kullanım koşulları:
- Referans sitenin logo, ürün fotoğrafı ve metinleri kopyalanmadı; marka **Atelier Botanica**'dır.
- Görseller yalnızca bu eğitim projesi içindir; ticari kullanım yoktur.
- Yapay zekâ görselleri üreten hizmetin kendi şartlarına tabidir; bu şartlar ayrıca hukuki olarak incelenmedi.
- Yazı tipleri (EB Garamond, Work Sans) Google Fonts üzerinden SIL Open Font License ile yüklenir.
- İstemler: `docs/gorsel-uretim-istemleri.md`, `docs/eksik-gorsel-istemleri.md`.

---

## Bilinen Eksikler

- **Referansla görünüm eşliği:** hesap ve favori sayfaları (referansta giriş gerektirir) ile ödemenin adres sonrası adımları karşılaştırılmadı; ana sayfa, ürün ve arama sayfaları 2026-12-24'te yan yana karşılaştırıldı; bilgi sayfaları ve sepet bu turda yinelenmedi.
- **Lighthouse:** ölçülen 3 sayfada mobil 81–94 (`840f413`); sonraki değişikliklerden sonra yinelenmedi, diğer sayfalar ölçülmedi.
- **Canlı Firebase:** proje sahibinin 2026-12-24 manuel testleri başarılı (aşağıdaki test turu bölümü); şifre sıfırlama e-postası denenmedi. Depodaki güncel `firestore.rules` dosyasının canlıda yayınlanan sürümle aynı olduğu doğrulanmadı.
- **Görsel çeşitliliği:** 694 ürün 162 dosyayı paylaşıyor.
- **Örnek veri:** "Kullanım Alanı", "Doğası" ve "Hediye Tarzı" filtre değerleri koku ailesi ve fiyattan türetilir.
- Kısa rapor (en çok 2 sayfa).
- 3–5 dakikalık demo videosu (proje sahibi çekecek).
- GitHub'a yükleme (yalnızca proje sahibinin onayıyla).
- Öğretim üyesiyle hedef site ve 8 marka yorumunun teyidi (teyit alındığına dair kayıt yok).

## Liste sayfaları (2026-12-24)

- Sayfada 21 ürün, numaralı sayfalama, altta tanıtım metni.
- Kategori üyeliği ürün verisinden gelir; hiçbir ürün gizlenmez. Mumlar, boy ve indirim sayfaları kuralla, dört hediye sayfası `server-api/data/listings.json` ile yalnızca ek ürün alır (`tests/listings.spec.ts`).
- Referansla adet: 7 sayfa aynı, 35 sayfa farklı; "Lüks Parfüm Hediye Setleri" 7/15. "Kişiye Özel Hediyeler" 8 ürün.
- Kontroller (`49d8e32`): 85/85, kural testleri 102/102, Emulator akışı 17/17, 375/768/1440 px.

## Oturum izolasyonu (2026-12-24)

- Kupon, hediye paketi ve hediye notu sahibinin oturumuna bağlıdır; çıkışta silinir, başka hesaba veya misafire geçmez. Misafirin girdikleri girişte sepetle taşınır.
- `tests/cart-session-isolation.spec.ts`; 90/90, Emulator tarayıcı senaryoları 9/9 (`4e3a269`).

## Oturum kaybında sepet (2026-12-24)

- Üye sepetinin yerel kopyası yalnızca oturum doğrulandıktan sonra sahibine gösterilir; misafire ve başka hesaba geçmez.
- `tests/cart-session-loss.spec.ts`; 95/95, Emulator senaryoları 11/11 (`038a85d`).
- `tests/user-data-isolation.spec.ts` (10 test): favoriler, geciken profil yanıtı ve sipariş kaydı; açık hesap sayfaları oturum bitince yeniden kurulur (`2335634`).
- Favorilerdeki aynı hata `2335634` ile düzeltildi.

## Kapsamlı test turu (2026-12-24, `0c26810`)

**Proje sahibinin manuel testleri (gerçek Firebase; sahibin bildirimi, ayrıca doğrulanmadı):** kayıt, giriş, profil, adres, favoriler, misafir alışverişi, üye siparişleri, kart ve havale simülasyonu, yorumlar ve iki kullanıcı arasında veri izolasyonu başarılı; adres kaydında belirgin gecikme yok. **Şifre sıfırlama e-postası testi tamamlanmadı.**

**Otomatik testler (yerel; tarayıcı testleri Firebase Emulator ile):**

| Kontrol | Sonuç |
| :--- | :--- |
| Sayfa taraması (375, 390, 768, 1024, 1440 px) | 140 adres; yatay taşma, kırık görsel ve hydration uyarısı yok. Tek 404, hiçbir yerden bağlantı verilmeyen `/brands` |
| Menü, mega menü, banner, filtre, galeri, sepet etkileşimleri | 91/91 |
| Ödeme ve hesap sayfaları | 90 görünüm, sorun yok |
| Alışveriş ve üyelik akışı | 17/17 |
| Oturum kaybında sepet ve favoriler | 12/12 |
| Kupon ve hediye paketi | 9/9 |
| Açık sekmede hesap değişimi | 6/8 geçti; **değerlendirmelerim** ve **yorum taslağı** senaryoları doğrulanamadı (zaman aşımı). İkisi `2335634` üzerinde geçmişti |
| `npm test` | 19 dosya, 108/108 |
| `npm run test:rules` | 102/102 |
| `npm run typecheck` | exit 0 |
| `npm run generate` | exit 0 |

**Düzeltilen hatalar:** bütün 404 sayfaları tarayıcıda boş hata ekranı veriyordu (HTML sıkıştırma); bozuk `/category/ev-dekorasyonu` bağlantısı; "sepete eklendi" bildirimi mini sepetteki "Ödemeye Geç" düğmesini kapatıyordu; yüzen sekmeler banner okunu ve birbirini kapatıyordu; "Kaydet"e çift tıklama iki adres oluşturuyordu; yavaş yüklenen listede yeni adres iki kez görünüyordu.

**Bilinen sınırlama (değiştirilmedi):** Emulator'da sepet kaydı sunucuya 40–50 sn geç ulaşabiliyor; kayıt ulaşmadan sayfa yenilenirse son sepet değişikliği kaybolur. Gerçek Firebase'de bu senaryo ölçülmedi.
