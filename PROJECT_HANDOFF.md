# PROJECT_HANDOFF.md — Proje Devir ve Teknik Referans Belgesi

**Son Güncelleme:** 2026-12-24  
**Proje:** Web Programlama Dönem Projesi — **Atelier Botanica** (`atelier-rebul-clone`)  
**Referans Site:** https://www.atelierrebul.com.tr/  
**Gereksinim Kaynağı:** [proje_gereksinimleri.pdf](./proje_gereksinimleri.pdf)  
**Git:** `main` dalı, son kod commit'i `44b5118` (98. commit); bu doküman güncellemesiyle 99. Push yapılmadı.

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
| Sayfa | 34 (+ geliştirme önizlemesi `ui-preview.vue` ve `error.vue`) |
| Render modu | 12 SSR · 10 SSG · 12 CSR |
| Dinamik rota | 8 |
| Bileşen | 16 atom · 15 molecule · 56 organism · 4 layout |
| Pinia store / composable / middleware | 5 / 9 / 3 |
| Express ucu | 16 katalog + `/api/health` |
| Dışa aktarılan TypeScript tip/arayüz | 32 |
| Firestore koleksiyonu | 6 |
| Görsel dosyası | 223 (162'si ürün galerilerinde) |

Stack: Nuxt 3, Vue 3 (`<script setup lang="ts">`), TypeScript strict, Pinia, Express, Firebase Auth + Firestore, Vitest.

## 2. Doğrulama Sonuçları

| Kontrol | Sonuç (2026-12-24, kod commit'i `44b5118`) |
| :--- | :--- |
| `npm test` | 12 dosya, 78/78 geçti |
| `npm run test:rules` (Firestore Emulator) | 102/102 geçti (51 senaryo × güncel ve Paket 1 öncesi kurallar) |
| `npm run typecheck` | exit 0 |
| `npm run build` | exit 0 |
| `npm run generate` | exit 0, 22 çıktı prerender |
| Temiz dizinde `npm install` | Bu turda tekrarlanmadı (son doğrulama 2026-12-22) |

Lighthouse 13.9.1, yerel production build, `localhost`, her sayfa için tek ölçüm (2026-12-24, `d518ed1`; sonraki arayüz değişikliğinden sonra yinelenmedi):

| Sayfa | Mobil Perf | Mobil LCP | Masaüstü Perf | Erişilebilirlik (mobil) | Best Practices / SEO |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Ana sayfa | 76 | 5,2 sn | 97 | 94 | 100 / 100 |
| `/category/parfum` | 69 | 5,7 sn | 97 | 100 | 100 / 100 |
| `/product/prod-453` | 71 | 4,4 sn | 92 | 94 | 100 / 100 |

**Mobil performans hedefi (≥ 80) sağlanmıyor.**

## 3. Durum

### Tamamlanan
- Menü, mega menü, kategori, alt kategori ve koleksiyon sayfaları.
- Referans düzeninde ortak filtre paneli ve sıralama menüsü; her kategori ve koleksiyonda seçenek sayıları ve sıralama otomatik testle doğrulanıyor.
- Üye ve misafir ödeme simülasyonu, kayıt/giriş/şifre sıfırlama, favori/sepet ayrımı (Emulator'da tarayıcıyla denendi).
- Sepet çıkarma onayı, sepet hatırlatması, indirim penceresi, çerez şeridi, teslimat sayacı.
- Firestore güvenlik kuralı testleri, typecheck, build, generate.

### Kısmen Tamamlanan
- **Referansla görünüm eşliği:** hesap ve favori sayfaları (referansta giriş gerektirir) ile ödemenin adres sonrası adımları karşılaştırılmadı; ana sayfa, ürün ve arama sayfaları 2026-12-24'te yan yana karşılaştırıldı; bilgi sayfaları ve sepet bu turda yinelenmedi.
- **Mobil Lighthouse:** 69–76, hedef 80.
- **Canlı Firebase:** güncel `firestore.rules` yalnızca Emulator'da doğrulandı; canlıda yayınlanıp yayınlanmadığı bilinmiyor. Canlı manuel testler 2026-12-21/22 tarihlidir.
- **Görsel çeşitliliği:** 694 ürün 162 dosyayı paylaşıyor.
- **Örnek veri:** "Kullanım Alanı", "Doğası" ve "Hediye Tarzı" filtre değerleri koku ailesi ve fiyattan türetilir.

### Eksik
- Kısa rapor (en çok 2 sayfa).
- 3–5 dakikalık demo videosu (proje sahibi çekecek).
- GitHub'a yükleme (yalnızca proje sahibinin onayıyla).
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

## 7. Sıradaki İşler

1. Mobil Lighthouse'u 80'in üzerine çıkarmak (en büyük sorun LCP).
2. Referansla kalan görünüm karşılaştırmaları (hesap, favoriler, ödeme adımları).
3. Proje sahibi: `firestore.rules` karşılaştırıp yayınlamak, canlı kayıt/sipariş denemek.
4. Rapor, demo videosu, onayla GitHub push.
