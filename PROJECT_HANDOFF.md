# PROJECT_HANDOFF.md — Proje Devir ve Teknik Referans Belgesi

**Son Güncelleme:** 2026-12-25  
**Proje:** Web Programlama Dönem Projesi — **Atelier Botanica** (`atelier-rebul-clone`)  
**Referans Site:** https://www.atelierrebul.com.tr/  
**Gereksinim Kaynağı:** [proje_gereksinimleri.pdf](./proje_gereksinimleri.pdf)  
**Git:** `main` dalı, son kod commit'i `1180651` (137. commit); sonraki commit'ler yalnızca belge ve rapor. GitHub deposu **Public** olarak yayımlandı: https://github.com/yagmurgrbz/atelier-botanica (bu belge commit'iyle `main` dalında 139 commit, 2026-12-25).

> [!IMPORTANT]
> - **Atelier Botanica** adı korunur; referansın logo, fotoğraf ve metinleri kopyalanmaz.
> - **Yasaklar:** API scraping, gerçek ödeme/kargo/kart verisi, Firestore kurallarını gevşetme veya onaysız yayınlama, mevcut `prod-*` ve varyant kimliklerini bozma, testleri silme/gevşetme, onaysız push/deploy.
> - Sabit portlar: Nuxt `3000`, Express `3001`. `build`/`generate` `.nuxt-build`, `dev` `.nuxt` kullanır.
> - **API sunucusu kodu izlemez:** `npm run api` ile açılmış sunucu, `server-api` değişince yeniden başlatılmalıdır (ya da `npm run api:dev`).

---

## 1. Güncel Sayılar

| Kalem | Sayı |
| :--- | :--- |
| Ürün / varyant | 694 / 1081 |
| Kategori | 47 (5 ana + 42 alt) |
| Koleksiyon | 31 (8 signature, 12 collection, 11 kreasyon) |
| Marka / mağaza / kampanya / banner | 8 / 12 / 5 / 4 |
| Sayfa | 34 (+ `error.vue`; `ui-preview.vue` yalnızca geliştirme sunucusunda) |
| Render modu | 12 SSR · 10 SSG · 12 CSR |
| Dinamik rota | 8 |
| Bileşen | 16 atom · 15 molecule · 57 organism · 4 layout |
| Pinia store / composable / middleware | 5 / 9 / 3 |
| Express ucu | 16 katalog + `/api/health` |
| Dışa aktarılan TypeScript tip/arayüz | 32 |
| Firestore koleksiyonu | 6 |
| Görsel dosyası | 385 (162'si ürün galerilerinde, 162'si bunların 400 piksellik kopyası) |

Stack: Nuxt 3, Vue 3 (`<script setup lang="ts">`), TypeScript strict, Pinia, Express, Firebase Auth + Firestore, Vitest.

## 2. Doğrulama Sonuçları

| Kontrol | Sonuç (2026-12-24/25; commit satırda yazar) |
| :--- | :--- |
| `npm test` | 20 dosya, 112/112 geçti (`1180651`) |
| `npm run test:rules` (Firestore Emulator) | 102/102 geçti (51 senaryo × güncel ve Paket 1 öncesi kurallar; `0c26810`) |
| `npm run typecheck` | exit 0 (`1180651`) |
| `npm run build` | exit 0 (`1180651`) |
| `npm run generate` | exit 0, 22 çıktı prerender (`1180651`) |
| Temiz `git clone` + `npm ci` (Windows 11, Node 24.21.0, `1180651`, 2026-12-25) | 864 paket, exit 0; `npm test` 112/112, typecheck, build, generate exit 0 (`.env` olmadan; bu klonda sunucular açılmadı). macOS/Linux denenmedi |

Lighthouse 13.9.1, yerel production build (`node .output/server/index.mjs`), `localhost`, 2026-12-24, `fa7a425` (sonrasında `4f4b4c9` ve `5dc5edb` uygulama kodunu değiştirdi; yeniden ölçülmedi). Ana sayfa, kategori ve ürün mobil puanları üç ölçümün ortancasıdır (parantez içi aralık); diğer ölçümler tektir. Sepet boş, giriş sayfası oturumsuz ölçüldü.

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

## 3. Durum

### Tamamlanan
- Menü, mega menü, kategori, alt kategori ve koleksiyon sayfaları.
- Referans düzeninde ortak filtre paneli ve sıralama menüsü; her kategori ve koleksiyonda seçenek sayıları ve sıralama otomatik testle doğrulanıyor.
- Üye ve misafir ödeme simülasyonu, kayıt/giriş, favori/sepet ayrımı (Emulator'da tarayıcıyla denendi). Şifre sıfırlama formu var; e-postanın ulaştığı doğrulanmadı.
- Sepet çıkarma onayı, sepet hatırlatması, indirim penceresi, çerez şeridi, teslimat sayacı.
- Firestore güvenlik kuralı testleri, typecheck, build, generate.

### Kısmen Tamamlanan
- **Referansla görünüm eşliği:** hesap ve favori sayfaları (referansta giriş gerektirir) ile ödemenin adres sonrası adımları karşılaştırılmadı; ana sayfa, ürün ve arama sayfaları 2026-12-24'te yan yana karşılaştırıldı; bilgi sayfaları ve sepet bu turda yinelenmedi.
- **Lighthouse:** 11 sayfada mobil 89–100 (`fa7a425`); diğer sayfalar ölçülmedi. Renk kontrastı, küçük dokunma hedefleri ve `/about` CLS 0,126 açık.
- **Canlı Firebase:** proje sahibinin 2026-12-24 manuel testleri başarılı (aşağıdaki test turu bölümü); şifre sıfırlama e-postası denenmedi. Proje sahibinin bildirimine göre canlıdaki kurallar güncel ve üç indeks `Enabled` (2026-12-24; ayrıca denetlenmedi).
- **Görsel çeşitliliği:** 694 ürün 162 dosyayı paylaşıyor.
- **Örnek veri:** "Kullanım Alanı", "Doğası" ve "Hediye Tarzı" filtre değerleri koku ailesi ve fiyattan türetilir.

### Eksik
- Öğretim üyesiyle hedef site ve 8 marka yorumunun teyidi (teyit alındığına dair kayıt yok).

## 4. Son Çözülen Hatalar

- Filtrede kalıcılık etiketleri ürün sayfasıyla uyuşmuyordu (5 = "Çok Yüksek" yazıyordu).
- Tanımsız `--color-bg-muted` yüzünden seçili olmayan sekmeler gri görünmüyordu.
- Koyu düğmenin üzerine gelince yeşil renk çıkıyordu.
- Ödeme adım etiketleri dar ekranda taşıyordu; mobilde indirim sekmesi içeriği kapatıyordu.

## 5. Tekrar Yaşanmaması Gereken Kritik Hatalar

1. `AppImage.vue`: `onMounted` içindeki `img.complete` kontrolü korunmalı (SSR sonrası görünmez görsel).
2. `plugins/firebase.client.ts`: `app:mounted` beklenmemeli (`/account` kilitlenmesi); `syncWithFirestore` sonrası `markAuthReady`.
3. İstemciye özel ikon/rozetler `isClientMounted` / `<ClientOnly>` ile korunmalı; sepet/favori önbelleği `uid` ile ayrık.
4. `[id].vue` / `[slug].vue`: rota çıkışında `route.params` korumaları kaldırılmamalı.
5. Favoriler rotası `/account/favorites`; demo ve Firebase yorumları `id` ile tekilleştirilir.

## 6. Komutlar (PowerShell)

```powershell
npm.cmd run api        # Express API, http://localhost:3001/api
npm.cmd run dev        # Nuxt, http://localhost:3000
npm.cmd test
npm.cmd run test:rules # Java 21+ gerekir
npm.cmd run typecheck
npm.cmd run build
npm.cmd run generate
```

## 7. Sıradaki İşler (proje sahibi)

1. Demo hesabı bilgisi teslim paketine `TEST-HESABI.txt` olarak eklenir (Git dışında).
2. Video çekildi (`Proje_Tanitim.mp4`, 8:53); öğretim üyesinin istediği 7:30’dan 1 dk 23 sn uzundur.
3. Rapor hazırlandı (2 sayfa). Öğrenci bilgili nihai kopya yalnızca teslim paketindedir; depodaki adsız `docs/rapor/Atelier_Botanica_Proje_Raporu.pdf` şablondur.
4. GitHub yüklemesi tamamlandı (Public); teslim paketi aşağıdaki yapıdadır.
5. Şifre sıfırlama e-postasını denemek.

## Teslim Yapısı (öğretim üyesinin 22 Aralık açıklaması)

```text
Isim_Soyisim_Numara/          <- bu klasörün kendisi ZIP yapılıp UBS'ye yüklenir
├── Atelier-Botanica.zip      <- node_modules hariç proje
├── Proje_Tanitim.mp4         <- 8 dk 53 sn (istenen: 7 dk 30 sn)
└── GitHub.txt                <- depo adresi
```

- Dış ZIP'ten çıkan klasörün adı `Isim_Soyisim_Numara` olmalıdır.
- Kaynak ZIP'e girmeyecekler: `node_modules`, `.nuxt`, `.nuxt-build`, `.output`, `dist`, `.data`, `*.log` ve gizli bilgiler (`.env`).
- `.git` klasörü dahil edilmelidir: bir birim testi `git ls-files` kullanır ve commit geçmişi görünür.
- **Proje sahibi onayladı (2026-12-24):** öğretim üyesi kendi Firebase projesini açmasın diye kaynak ZIP'e yalnızca `NUXT_PUBLIC_*`, `API_PORT` ve `CORS_ORIGIN` satırlarını içeren `.env` konur (Git'e eklenmez). Web yapılandırması tarayıcıya zaten gönderilen herkese açık tanımlayıcılardır; erişimi Auth ve `firestore.rules` sınırlar. Servis hesabı anahtarı konmaz. Aynı ZIP'e, yalnızca bu teslim için açılan test hesabının bilgileri (`TEST-HESABI.txt`, Git dışında) eklenir.
- Git geçmişi tarandı (2026-12-24, `c377914`): gizli anahtar yok. Depo değişirse teslimden önce yeniden taranır.

### Denetim sonrası düzeltmeler (`4f4b4c9`)

- `catalog` store altı sayfanın veri akışına bağlandı; sayfa geçişi (`app.pageTransition`) eklendi; üç molecule düzeltildi; `ui-preview` üretim dışı bırakıldı.
- Kullanılmayan üç bileşen bilerek korundu: `AccountNavSidebar` (menüyü `layouts/account.vue` çiziyor), `StoryTimeline` (hikâye sayfası `LandingBlocks` kullanıyor), `AppRadio` (formlar yerel radyo düğmesi kullanıyor).
- Tamamlandı: Proje sahibi teslim için demo hesabı açtı; adres, favoriler, siparişler, indirim kuponu ve ürün değerlendirmesi başarıyla tamamlandı (kullanıcı tarafından doğrulandı, 2026-12-24; ayrıca denetlenmedi). Şifre belgelerde ve Git'te tutulmaz.
- Çözüldü (`1180651`): Windows Akıllı Uygulama Denetimi `oxc-transform`/`oxc-minify` yerel dosyalarını engelleyince `npm run dev` açılmıyordu. Aynı sürümün WASM paketleri yedek olarak eklendi. Komutlar `ExperimentalWarning: WASI is an experimental feature` yazar; `oxc` sürümü değişirse paketler de eşitlenmeli. `oxc-parser` ve `esbuild.exe` imzasızdır, şu an engellenmiyor.
- Çözüldü (`dd70281`): sayfa geçişinde `<Transition> renders non-element root node` uyarısı. `layout: false` sayfalarda `NuxtLayout` sayfanın kökü olmamalı; `DefaultPageShell`, `AccountPageShell`, `checkout.vue` ve sipariş onayı onu tek bir `div` içinde tutar.
- Çözüldü (`5dc5edb`): ayrılan sayfanın yeni slug ile attığı istekler (404/400). Yedi dosya `useRoute`'u Nuxt'tan alıyor; `vue-router`'dan içe aktarmaya geri dönülmemeli.
- Not: gizli (arka plandaki) tarayıcı panelinde sayfa geçişi yavaşlatılır ve ölçümde boş başlık görülebilir; görünür panelde sorun yok.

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
