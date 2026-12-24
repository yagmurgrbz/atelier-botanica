# Gereksinim Kontrol Listesi

**Kaynak:** [proje_gereksinimleri.pdf](./proje_gereksinimleri.pdf) · **Son Güncelleme:** 2026-12-24 · **Son kod commit'i:** `72d68d8` (121. commit)

Durum kodları: `✅ Doğrulandı` · `🟡 Kısmen` · `⬜ Bekliyor` · `⚠️ Netleştirilecek`

## 1. Asgari Sayısal Gereksinimler

| # | Gereksinim | Asgari | Mevcut | Durum |
| :-: | :--- | :---: | :---: | :---: |
| 1 | Sayfa | 15 | 34 | ✅ |
| 2 | Layout | 4 | 4 | ✅ |
| 3 | Atom | 15 | 16 | ✅ |
| 4 | Molecule | 12 | 15 | ✅ |
| 5 | Organism | 8 | 57 | ✅ |
| 6 | Pinia store | 5 | 5 | ✅ |
| 7 | Composable | 6 | 9 | ✅ |
| 8 | Route middleware | 3 | 3 | ✅ |
| 9 | Dinamik rota | 4 | 8 | ✅ |
| 10 | Express ucu | 12 | 16 (+ health) | ✅ |
| 11 | Firestore koleksiyonu | 4 | 6 | ✅ (Emulator) |
| 12 | SSR / SSG / CSR | 6 / 4 / 2 | 12 / 10 / 12 | ✅ |
| 13 | TypeScript tip/arayüz | 12 | 32 | ✅ |
| 14 | Responsive kırılım | 3 | 3 | ✅ |
| 15 | Form doğrulaması | 4 form | 6+ form | ✅ |
| 16 | Git commit | 50 | 120 (bu güncellemeyle) | ✅ |
| 17 | Ürün / kategori / marka | 100 / 10 / 8 | 694 / 47 / 8 | ✅ |

## 2. Mimari, Teknoloji ve Veri Kuralları

| # | Kural | Durum | Kanıt |
| :-: | :--- | :---: | :--- |
| 18 | Hedef site için öğretim üyesi onayı | ⚠️ | Kayıtlı teyit yok |
| 19 | 8 marka / koleksiyon ayrımı yorumu | ⚠️ | `Brand` ve `Collection` ayrı modeller; teyit yok |
| 20 | Yalnızca `<script setup lang="ts">` | ✅ | Kaynak taraması (2026-12-24) |
| 21 | TypeScript strict, `any` ve `@ts-ignore` yok | ✅ | Tarama 0 eşleşme; typecheck exit 0 |
| 22 | Atomic Design bağımlılık yönü | ✅ | `tests/atoms-molecules.spec.ts` |
| 23 | Express (json-server yok), filtre/sıralama/sayfalama | ✅ | `tests/api.spec.ts`, `tests/facets.spec.ts` |
| 24 | Tipli yanıt, hata kodları, CORS, query doğrulama | ✅ | `tests/api.spec.ts` |
| 25 | Misafir sepeti + girişte Firestore birleştirme | ✅ | `tests/cart-merge-auth-rules.spec.ts` |
| 26 | Auth hazır olma ve middleware | ✅ | Emulator ile tarayıcıda giriş/yenileme akışları |
| 27 | Firestore güvenlik kuralları | 🟡 | Emulator 102/102; canlıda güncel kuralların yayınlandığı doğrulanmadı |
| 28 | Gizli anahtarlar repoda yok | ✅ | `.gitignore` `.env*`; yalnızca `.env.example` izleniyor |
| 29 | SEO meta + loading/error/empty | 🟡 | Lighthouse SEO 100 (3 sayfa); 34 sayfa tek tek yeniden denetlenmedi |
| 30 | `build` / `generate` hatasız | ✅ | 2026-12-24 |
| 31 | Sıfır hidrasyon hatası | 🟡 | Son toplu tarayıcı denetimi 2026-12-23; sonraki sayfalar toplu denetlenmedi |
| 32 | Telifli içerik ve scraping yok | ✅ | README "Görsel Kaynakları" |

## 3. Dokümantasyon ve Teslim

| # | Gereksinim | Durum | Not |
| :-: | :--- | :---: | :--- |
| 33 | `AGENTS.md` | ✅ | 8. bölümde doküman güncelliği kuralı |
| 34 | `AI-LOG.md` (≥10 kayıt) | ✅ | 40'tan fazla kayıt |
| 35 | `README.md` | ✅ | 2026-12-24 |
| 36 | Temiz `npm install` | ✅ | 2026-12-24, `72d68d8`, Windows 11: clone, install, test 108/108, build, generate, çalıştırma |
| 37 | Kapsam denetimi | 🟡 | `FEATURE_PARITY_CHECKLIST.md` |
| 38 | Demo videosu | ⬜ | |
| 39 | Kısa rapor | ⬜ | |

## 4. Bonus

| Kalem | Durum | Sonuç |
| :--- | :---: | :--- |
| Vitest | ✅ | 108/108 + kural testleri 102/102 |
| Lighthouse ≥ 80 | ✅ | 11 sayfada mobil 89–100, masaüstü 94–100 |
| Erişilebilirlik | 🟡 | Lighthouse 93–100 (11 sayfa); renk kontrastı ve dokunma hedefi açık; elle tam denetim yok |
| i18n, karanlık tema, deploy | ⬜ | Yapılmadı |

## 5. Ölçüm Ayrıntıları

| Kontrol | Sonuç (2026-12-24, kod commit'i `0c26810`) |
| :--- | :--- |
| `npm test` | 19 dosya, 108/108 geçti |
| `npm run test:rules` (Firestore Emulator) | 102/102 geçti (51 senaryo × güncel ve Paket 1 öncesi kurallar) |
| `npm run typecheck` | exit 0 |
| `npm run build` | exit 0 |
| `npm run generate` | exit 0, 22 çıktı prerender |
| Temiz `git clone` + `npm install` (Windows 11, Node 24.21.0, `72d68d8`) | 851 paket, exit 0; `npm test` 108/108, typecheck, build, generate exit 0; API ve Nuxt `.env` olmadan açıldı. macOS/Linux denenmedi |

Lighthouse 13.9.1, yerel production build (`node .output/server/index.mjs`), `localhost`, 2026-12-24, `fa7a425` (sonraki commit'ler uygulama kodunu değiştirmedi). Ana sayfa, kategori ve ürün mobil puanları üç ölçümün ortancasıdır (parantez içi aralık); diğer ölçümler tektir. Sepet boş, giriş sayfası oturumsuz ölçüldü.

| Sayfa | Mobil Perf | Mobil LCP | Masaüstü Perf | Erişilebilirlik (mobil / masaüstü) | Best Practices / SEO |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `/` | 91 (85–93) | 3,1 sn | 100 | 93 / 94 | 100 / 100 |
| `/category/parfum` | 94 (94–99) | 3,1 sn | 100 | 100 / 96 | 100 / 100 |
| `/product/prod-453` | 92 (89–92) | 2,0 sn | 94 | 94 / 94 | 100 / 100 |
| `/search?q=parfum` | 95 | 2,9 sn | 100 | 100 / 96 | 100 / 100 |
| `/collections/istanbul` | 99 | 1,7 sn | 100 | 100 / 96 | 100 / 100 |
| `/brands/atelier-botanica` | 100 | 1,5 sn | 100 | 97 / 97 | 100 / 100 |
| `/campaigns` | 89 | 3,7 sn | 100 | 96 / 96 | 100 / 100 |
| `/stores` | 94 | 3,1 sn | 100 | 100 / 100 | 100 / 100 |
| `/about` | 92 | 2,7 sn | 100 | 96 / 97 | 100 / 100 |
| `/cart` | 97 | 2,1 sn | 100 | 100 / 100 | 100 / 100 |
| `/login` | 97 | 2,1 sn | 100 | 100 / 100 | 100 / 100 |

**Mobil performans hedefi (≥ 80) ölçülen 11 sayfanın tamamında sağlanıyor (89–100); performans için kod değiştirilmedi.** Kalan sayfalar ölçülmedi; yayındaki sunucuda ve başka bilgisayarda sonuç değişebilir. 100'ün altındaki erişilebilirlik puanlarının nedeni renk kontrastı ve (ana sayfa, ürün) küçük dokunma hedefleridir. `/about` mobilde yerleşim kayması (CLS) 0,126'dır (boyutu belirtilmemiş alıntı görseli). Bu ikisi tasarımı etkileyeceği için değiştirilmedi.

## 6. Görsel Kaynakları ve Kullanım Koşulları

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
