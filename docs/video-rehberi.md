# Video Anlatım Rehberi (7 dakika 30 saniye)

Satır numaraları 2026-12-24'te kaynak koddan okundu (son uygulama kodu commit'i `dd70281`; o commit'in kaydırdığı satırlar güncellendi). Kod değişirse satırlar kayar. VS Code'da `Ctrl+P` ile dosyayı açın, `Ctrl+G` ile satıra gidin.

**Okuma biçimi:** her bölümde **Aç** (kod), **Yap** (tarayıcı) ve **Söyle** (kelime kelime metin) vardır. Konuşma metni yaklaşık 4–5 dakika sürer; kalan süre dosya açma ve tarayıcıda gezinme içindir. Bir kez süre tutarak prova yapın. Metni ezberlemek gerekmez; kendi cümlelerinizle söylemeden önce anladığınızdan emin olun.

## Kayıttan önce (videoda görünmez)

1. İki terminal: `npm.cmd run api` ve `npm.cmd run dev`.
2. Tarayıcıda **demo hesabıyla giriş yapın**. Hesapta adres, favoriler, sipariş, indirim kuponlu alışveriş ve ürün değerlendirmesi hazır (2026-12-24, sizin doğrulamanız). Şifre ekranda görünmesin; adres ve telefon gerçek kişisel bilginiz olmasın.
3. Sepeti boşaltın. Sekmeler sırasıyla: `localhost:3000`, `atelierrebul.com.tr`, `localhost:3001/api/products?category=parfum&limit=2`.
4. VS Code'da aşağıdaki dosyaları sırayla açın, yazı boyutunu büyütün. **`.env` dosyasını açmayın.**
5. Terminalde `npm.cmd test` komutunu bir kez çalıştırıp çıktıyı açık bırakın.
6. Bildirimleri kapatın, ekran kaydında mikrofonu deneyin.

## Zaman çizelgesi

| Süre | Bölüm | Ekran |
| :--- | :--- | :--- |
| 0:00 – 0:30 | Tanıtım ve hedef siteyle karşılaştırma | Tarayıcı |
| 0:30 – 1:30 | Arayüz turu | Tarayıcı |
| 1:30 – 3:00 | Atomic Design: bileşen ve kullanıldığı yer | Kod ↔ tarayıcı |
| 3:00 – 4:20 | Beş Pinia store ve arayüz karşılıkları | Kod ↔ tarayıcı |
| 4:20 – 5:10 | Express API ve TypeScript | Kod ↔ tarayıcı |
| 5:10 – 5:55 | SSR, SSG, CSR | Kod ↔ sayfa kaynağı |
| 5:55 – 6:45 | Firebase ve güvenlik | Tarayıcı ↔ kod |
| 6:45 – 7:30 | Test, Git, yapay zekâ günlüğü, kapanış | Terminal ↔ kod |

## 0:00 – 0:30 · Tanıtım

**Yap:** İki pencereyi yan yana koyun: solda Atelier Rebul, sağda projeniz. İkisinde de ana sayfayı bir ekran aşağı kaydırın, menüleri gösterin.

**Söyle:** "Merhaba. Dönem projem Atelier Botanica. Hedef site Atelier Rebul; parfüm, kolonya ve ev kokusu satan bir e-ticaret sitesi. Solda hedef site, sağda benim projem. Menü yapısı, ürün kartları ve alışveriş akışı benzer; marka adı, görseller ve ürün açıklamaları ise özgün; birçok ürün ve koleksiyon adı hedef siteyle ortak. Nuxt 3, TypeScript, Pinia, Express ve Firebase kullandım."

## 0:30 – 1:30 · Arayüz turu

**Yap:** Menüde "Parfüm" üzerine gelin (mega menü) → kategoriye girin → "Filtrele"den bir seçenek seçin, adres çubuğunu gösterin → bir ürün açın → galeri ve boy seçimi → "Sepete Ekle" → mini sepette adedi artırın → çekmeceyi kapatın → tarayıcıyı telefon genişliğine daraltıp menüyü açın, sonra geri büyütün.

**Söyle:** "Mega menüden kategoriye giriyorum. Filtre seçtiğimde adres çubuğu değişiyor; yani bu bağlantıyı paylaşabilirim ve geri tuşu çalışır. Ürün sayfasında galeri, boy seçenekleri ve koku notaları var. Sepete eklediğimde mini sepet açılıyor, adet değiştikçe toplam ve ücretsiz kargo çubuğu güncelleniyor. Dar ekranda menü çekmeceye dönüşüyor. Şimdi bunların kodda nerede olduğunu göstereceğim."

## 1:30 – 3:00 · Atomic Design

**Aç:** Sol panelde `components/atoms`, `molecules`, `organisms`, `layouts`, `pages` klasörlerini gösterin.

**Söyle:** "Atomic Design kullandım. Atom en küçük parça, molecule atomlardan oluşuyor, organism bağımsız bir bölüm, template sayfanın iskeleti, page ise veriyi getiriyor."

**Aç:** `components/atoms/AppPrice.vue:5` ve `components/atoms/AppButton.vue:2`

**Söyle:** "Atomlarım mesela fiyat ve buton. Store ya da API bilmiyorlar; sadece aldıkları değeri gösteriyorlar. Fiyat atomu hem ürün kartında hem mini sepette kullanılıyor."

**Aç:** `components/molecules/CartItemRow.vue:40`, ardından `components/molecules/QuantitySelector.vue:15`

**Söyle:** "Molecule örneklerim sepet satırı ve adet seçici. Sepet satırı görsel, ikon ve fiyat atomlarından oluşuyor. Adet seçiciyi içine almıyor; burada bir slot bırakıyor."

**Aç:** `components/organisms/MiniCartDrawer.vue:85` · aynı kullanım: `components/organisms/CartList.vue:35`

**Söyle:** "O slotu organism dolduruyor. Aynı sepet satırını iki yerde kullandım: mini sepet ve sepet sayfası."

**Yap:** Mini sepeti açın, bir satırı gösterin → `/cart` sayfasına gidip aynı satırı gösterin.

**Aç:** `components/organisms/ProductDetailInfo.vue:154`, `components/organisms/ProductDetailInfo.vue:201`; aynı seçici: `components/organisms/QuickViewModal.vue:76`

**Yap:** Bir kategoride ürün kartından "hızlı bakış"ı açın, boy seçiciyi gösterin.

**Söyle:** "Boy seçici de hem ürün sayfasında hem hızlı bakış penceresinde. Bir yerde düzelttiğimde ikisi birden düzeliyor."

**Aç:** `pages/category/[slug].vue:131` (Breadcrumb), `pages/category/[slug].vue:139` (ListingToolbar), `pages/category/[slug].vue:180` (PaginationControls) → `components/organisms/GuestCheckoutForm.vue:109` (FormField)

**Yap:** Kategori sayfasında yol izini, filtre/sıralama çubuğunu ve sayfa numaralarını gösterin.

**Söyle:** "Molecule'leri sayfalarda doğrudan da kullandım: yol izi, listeleme çubuğu ve sayfalama. Form alanı molecule'ü ise giriş, adres ve ödeme formlarında ortak."

**Aç:** `components/organisms/ProductGrid.vue:44` → `pages/category/[slug].vue:170` → `components/organisms/DefaultPageShell.vue:37` → `layouts/` klasörü (default, auth, checkout, account)

**Söyle:** "Ürün kartı organism'i ızgaranın içinde, ızgara da kategori sayfasında. Sayfalar, header ve footer'ı bağlayan sayfa kabuğunu kullanıyor; kabuk da default template'ini açıyor. Şifre sıfırlama, ödeme ve hesap için ayrı template'lerim var."

**Aç:** `pages/forgot-password.vue:7` (auth), `pages/checkout.vue:204` (checkout), `components/organisms/AccountPageShell.vue:43` (account)

## 3:00 – 4:20 · Pinia store'ları

**Aç:** `stores/` klasörü.

**Söyle:** "Beş store'um var: sepet, favoriler, oturum, arayüz ve katalog."

**Sepet** — **Aç:** `stores/cart.ts:53`, `stores/cart.ts:263`, `composables/useCart.ts:25`
**Yap:** Ürün ekleyin; header'daki sayıyı ve mini sepeti gösterin. Sayfayı yenileyin, sepet duruyor.
**Söyle:** "Sepet store'u ürünleri, adetleri, kuponu ve toplamı tutuyor. Header'daki sayı, mini sepet, sepet sayfası ve ödeme özeti aynı veriyi okuyor. Üye girişinde bu sepet buluttaki sepetle birleşiyor."

**Favoriler** — **Aç:** `stores/favorites.ts:172`
**Yap:** Bir karttaki kalbe basın; header'daki sayı → `/account/favorites`.
**Söyle:** "Favori store'u ürün kimliklerini tutuyor; kalp ikonu, header rozeti ve favorilerim sayfası buradan besleniyor."

**Arayüz** — **Aç:** `stores/ui.ts:24`, `stores/ui.ts:72`, `components/organisms/GlobalOverlays.vue:69`
**Yap:** Sepete ekleyince çıkan bildirimi ve çekmeceyi gösterin.
**Söyle:** "Arayüz store'u hangi çekmecenin ya da pencerenin açık olduğunu ve bildirimleri yönetiyor. Bunlar tek bir yerde, GlobalOverlays'te çiziliyor."

**Oturum** — **Aç:** `stores/auth.ts:16`, `middleware/auth.ts:7`
**Yap:** Gizli pencerede `/account` yazın; girişe yönlendiğini gösterin.
**Söyle:** "Oturum store'u kullanıcıyı tutuyor. Hesap sayfalarındaki rota koruması, Firebase oturumu hazır olana kadar bekliyor; giriş yoksa giriş sayfasına yönlendiriyor."

**Katalog** — **Aç:** `stores/catalog.ts:13`, `stores/catalog.ts:47`, `pages/category/[slug].vue:56`
**Yap:** Ana sayfayı yenileyin, F12 → Network → filtre `categories`. Menüden iki kategori arasında gezinin: yalnızca `categories/<slug>` ayrıntı istekleri görünür, sonunda slug olmayan liste isteği (`/api/categories`) en fazla bir kez görünür (kategori sayfası doğrudan açıldıysa sunucuda çekildiği için hiç görünmez).
**Söyle:** "Katalog store'u kategori, marka, mağaza, kampanya ve banner listelerini tutuyor. Her listeyi bir kez istiyor. Ürünler filtreye göre değiştiği için onları sayfada çekiyorum."

## 4:20 – 5:10 · API ve TypeScript

**Aç:** `server-api/src/routes/catalogRoutes.ts:30`, `server-api/src/utils/queryParser.ts:77`, `server-api/src/services/catalogService.ts:113`

**Yap:** API sekmesini gösterin; adres çubuğuna sırayla `localhost:3001/api/products?page=-1` (400 hatası) ve `localhost:3001/api/products/yok-boyle` (404) yazın.

**Söyle:** "Katalog için Express sunucusunu kendim kurdum; hazır mock sunucu kullanmadım. Route isteği alıyor, parser parametreleri doğruluyor, servis JSON verisinden filtreleyip sayfalıyor. Hatalı parametrede 400, olmayan üründe 404 dönüyor."

**Aç:** `types/product.ts:17`, `types/api.ts:21`, `nuxt.config.ts:45`

**Söyle:** "Tipler tek klasörde ve hem sunucu hem arayüz aynı Product tipini kullanıyor. TypeScript strict modda; any kullanmadım."

## 5:10 – 5:55 · SSR, SSG, CSR

**Aç:** `nuxt.config.ts:62`

**Yap:** `localhost:3000/product/prod-453` → sağ tık "Sayfa kaynağını görüntüle" → `Ctrl+F` ile ürün adını bulun. Sonra `/cart` kaynağında ürün içeriğinin olmadığını gösterin.

**Söyle:** "Render modunu sayfa bazında seçtim. Ürün ve kategori sayfaları SSR: ürün adı sunucudan gelen HTML'de var, arama motoru görebiliyor. Hakkımızda ve SSS gibi nadiren değişen on sayfa SSG: derleme sırasında üretiliyor. Sepet, ödeme ve hesap sayfaları CSR: kişiye özel oldukları için tarayıcıda çiziliyor."

## 5:55 – 6:45 · Firebase

**Yap:** Demo hesabıyla: Hesabım → Adreslerim → Favorilerim → Değerlendirmelerim → sepete ürün ekleyip `BOTANICA10` kuponunu uygulayın → ödeme adımları (adres, kargo, ödeme simülasyonu) → sipariş onayı → Siparişlerim. Süre yetmezse yeni sipariş vermeyin, hazır siparişi açın.

**Söyle:** "Üyelik Firebase Authentication ile. Adres, favori, sepet, sipariş ve yorumlar Firestore'da. Ödeme simülasyon; gerçek kart bilgisi alınmıyor."

**Aç:** `plugins/firebase.client.ts:76`, `composables/useAuth.ts:97`, `composables/useFirestoreData.ts:103`, `firestore.rules:232`

**Söyle:** "Firebase yalnızca istemcide çalışıyor; dosya adındaki client bunu sağlıyor. Güvenlik kurallarında herkes sadece kendi adresine, sepetine ve siparişine erişebiliyor; yorumlar ise herkese açık okunuyor. Sipariş oluşturulduktan sonra değiştirilemiyor ve silinemiyor."

## 6:45 – 7:30 · Test, Git, yapay zekâ ve kapanış

**Yap:** Test çıktısını gösterin. Terminalde:

```powershell
git rev-list --count HEAD
```

```powershell
git log --oneline -12
```

**Aç:** `tests/` klasörü ve `tests/catalog-store.spec.ts:14`; sonra `AI-LOG.md`.

**Söyle:** "Yüz on iki birim ve entegrasyon testim geçiyor; güvenlik kuralları Emulator'da yüz iki senaryoyla denendi. Git geçmişinde yüz otuzdan fazla commit var. Projede yapay zekâ ajanlarını yoğun kullandım: önce Antigravity, sonra Claude Code. İstemleri ve düzeltmeleri AI-LOG dosyasına kaydettim; çıktıları testlerle ve elle deneyerek kontrol ettim. Eksik kalanlar da raporda yazılı: görünüm birebir değil, ödeme simülasyon ve bazı erişilebilirlik uyarıları duruyor. İzlediğiniz için teşekkürler."

## Molecule kullanım haritası (15 bileşen)

Hoca başka bir molecule sorarsa buradan açın; her satırda ilk kullanım yerleri yazılıdır.

| Molecule | Kullanıldığı yer |
| :--- | :--- |
| `Breadcrumb` | `pages/category/[slug].vue:131`, `pages/product/[id].vue:227`, `pages/search.vue:122` ve bilgi sayfaları |
| `CartItemRow` | `components/organisms/CartList.vue:35`, `components/organisms/MiniCartDrawer.vue:85` |
| `EmptyState` | `components/organisms/ProductGrid.vue:37`, `pages/account/favorites.vue:61` ve diğer boş durumlar |
| `FilterChip` | `components/organisms/FilterSidebar.vue:66` |
| `FormField` | `components/organisms/AddressModal.vue:152`, `components/organisms/GuestCheckoutForm.vue:109`, `pages/corporate.vue:92` |
| `ListingToolbar` | `pages/category/[slug].vue:139`, `pages/collections/[slug].vue:118`, `pages/search.vue:128` |
| `MegaMenuPanel` | `components/organisms/AppHeader.vue:247` |
| `NewsletterForm` | `components/organisms/AppFooter.vue:73` |
| `PaginationControls` | `pages/category/[slug].vue:180`, `pages/brands/[slug].vue:206`, `pages/search.vue:172` |
| `ProductPrice` | `components/organisms/ProductDetailInfo.vue:179`, `components/organisms/QuickViewModal.vue:68` |
| `QuantitySelector` | `components/organisms/CartList.vue:42`, `components/organisms/MiniCartDrawer.vue:92`, `components/organisms/ProductDetailInfo.vue:201` |
| `RatingSummary` | `components/organisms/ProductReviews.vue:48`, `components/organisms/QuickViewModal.vue:66` |
| `ScentNotesList` | `components/organisms/ProductDetailInfo.vue:250`, `components/organisms/QuickViewModal.vue:82` |
| `SearchBar` | `components/organisms/AppHeader.vue:230` |
| `VariantSelector` | `components/organisms/ProductDetailInfo.vue:154`, `components/organisms/QuickViewModal.vue:76` |

**Template'ler:** `default` (`components/organisms/DefaultPageShell.vue:37`, sayfaların çoğu), `auth` (`pages/forgot-password.vue:7`), `checkout` (`pages/checkout.vue:204`, `pages/order-confirmation/[id].vue:67`), `account` (`components/organisms/AccountPageShell.vue:43` ve hesap sayfaları).

## Olası sorular ve cevaplar

| Soru | Cevap (ilgili dosya) |
| :--- | :--- |
| Molecule ile organism farkı ne? | Molecule store bilmez, yalnızca props/emit ile çalışır; organism store veya composable kullanabilen bağımsız bölümdür. `CartItemRow` ↔ `MiniCartDrawer`. |
| Neden composable ve store ayrı? | Store durumu tutar; composable işlemi bildirim ve çekmeceyle birleştirir. `useCart.ts` → `cart.ts`. |
| SSR'de veri iki kez çekilir mi? | Hayır. `useAsyncData` sonucu HTML ile istemciye taşınır; katalog listeleri Pinia durumuyla gelir. |
| Hydration uyuşmazlığı nedir, nasıl önlediniz? | Sunucu HTML'i ile istemcinin ilk çizimi farklı olursa oluşur. Sepet ve oturum gibi istemci verisi sayfa hazır olduktan sonra okunur. |
| Misafir sepeti girişte ne olur? | Buluttaki sepetle ürün ve boy bazında birleşir, adet en çok 99 olur: `utils/cartMerge.ts:9`. |
| Firebase anahtarı görünüyor, sorun değil mi? | Web yapılandırması herkese açık tanımlayıcıdır; erişimi Authentication ve `firestore.rules` sınırlar. Servis hesabı anahtarı projede yoktur. |
| Başkasının siparişini okuyabilir miyim? | Hayır; kural, belgedeki `userId` ile giriş yapan kimliği karşılaştırır: `firestore.rules:232`. |
| Fiyatı tarayıcıdan değiştiren olursa? | Kurallar verinin biçimini denetler ama fiyatı katalogla karşılaştıran bir sunucu yoktur. Gerçek satışta sunucu tarafı doğrulama gerekir. |
| 8 marka gerçek mi? | Hayır, örnek markalardır; referans tek markalıdır, gereksinim 8 marka istediği için eklendi. |
| Yapay zekâ hangi kısmı yaptı? | Kodun büyük bölümünü istemlerime göre üretti. Kararları, gerçek Firebase denemelerini ve görsellerin bir kısmını ben yaptım. |
| Raporda 131 commit yazıyor, terminalde farklı? | Rapordaki sayı raporun güncellendiği andaki sayıdır; sonraki commit'ler bir sayfa geçişi uyarısı düzeltmesi ve belge güncellemeleridir. |
| Neden Nuxt 3? | Gereksinim Nuxt 3 istiyor; SSR, SSG ve dosya tabanlı rota hazır geliyor. |

## Kayıttan sonra

- Süreyi denetleyin (7:30). Uzunsa arayüz turunu kısaltın; kodda kullanım yerlerini atlamayın.
- Videoda `.env`, şifre veya kişisel e-posta görünmediğinden emin olun.
- Dosya adı: `Proje_Tanitim.mp4`.
