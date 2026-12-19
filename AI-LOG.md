# AI-LOG.md — Yapay Zeka Kullanım Günlüğü

Bu dosya, dönem projesi boyunca yapay zeka kodlama ajanlarının nasıl kullanıldığını, verilen önemli istemleri, üretilen çıktıların değerlendirmesini ve elle yapılan doğrulama/düzeltmeleri şeffaf biçimde kaydeder. (Hedef: en az 10 anlamlı kayıt)

---

### Kayıt 1 — 2026-12-19 | Faz 0: Gereksinim Analizi, Envanter ve Yol Haritası
- **Kullanılan Araç:** Antigravity (Gemini)
- **İstem Özeti:** `proje_gereksinimleri.pdf` belgesinin incelenmesi; Atomic Design Chapter 2 ve `atelierrebul.com.tr` referans alınarak sayfa/modal/drawer envanteri, 26 sayfalık rota/render modu tablosu, CSS design token planı, bileşen/endpoint isim listeleri ve `REQUIREMENTS_CHECKLIST.md` dosyasının oluşturulması.
- **Çıktı Değerlendirmesi:** PDF'teki tüm sayısal ve mimari kısıtlar eksiksiz çıkarıldı. Atelier Rebul'ün tek markalı yapısı ile PDF'teki 8 marka gereksinimi arasındaki çelişki yakalanarak `Brand` ve `Collection` modellerinin ayrılması ve öğretim üyesiyle netleştirilmesi kararlaştırıldı.
- **Doğrulama / Düzeltme:** Hedef siteye scraping yapılmadı; ilk renk/font/spacing değerlerinin kesin olmadığı, tasarım fazında tarayıcı üzerinden doğrulanacağı kuralı eklendi.

### Kayıt 2 — 2026-12-19 | Faz 1: Nuxt 3 İskeleti, Strict TypeScript, AGENTS.md ve Tip Tanımları
- **Kullanılan Araç:** Antigravity (Gemini)
- **İstem Özeti:** Nuxt 3 (`3.16.2`), Vue 3, Pinia, TypeScript (`strict: true`), Vitest kurulumu; Atomic Design klasör yapısının, `AGENTS.md` kurallarının, `.env.example` şablonunun ve `types/` altında 14 merkezi TypeScript arayüzünün oluşturulması.
- **Çıktı Değerlendirmesi:** PowerShell ortamında `npm.ps1` ExecutionPolicy engeli tespit edildi; komutlar `npm.cmd` ile çalıştırılarak `npm install`, `nuxi typecheck`, Vitest smoke testi, `nuxt build` ve `nuxt generate` doğrulandı.
- **Doğrulama / Düzeltme:** `tsconfig.json` içinde `strict: true`, `noImplicitAny: true` ve `noUncheckedIndexedAccess: true` ayarlandı; tüm `types/*.ts` dosyalarında sıfır `any` kullanımı doğrulandı.

### Kayıt 3 — 2026-12-19 | Faz 2: Express Katalog API, Özgün JSON Verileri ve Supertest Testleri
- **Kullanılan Araç:** Antigravity (Gemini)
- **İstem Özeti:** `server-api/` altında TypeScript strict Express sunucusu (`routes`, `services`, `middleware`, `utils`, `data`), 108 ürün / 12 kategori / 8 kurgusal marka / 8 koleksiyon / 4 kampanya / 4 banner / 6 mağaza içeren özgün JSON verileri, Türkçe karakter duyarsız arama, parametre doğrulama ve Supertest entegrasyon testlerinin yazılması.
- **Çıktı Değerlendirmesi:** Merkezi `types/` klasörü hem Nuxt hem Express arasında paylaşıldı. `Brand` ve `Collection` modelleri ayrı tutuldu. `app.ts` ve `index.ts` ayrılarak Supertest testlerinin sunucu portu bağlamadan çalışması sağlandı.
- **Doğrulama / Düzeltme:** `npm run typecheck` (Nuxt + Express `tsc --noEmit`), Vitest (3 dosya, 12 test), kaynak kodda sıfır açık `any` taraması, `npm run api` (`localhost:3001`), `npm run dev`, `nuxt build` ve `nuxt generate` çalıştırılarak doğrulandı.

### Kayıt 4 — 2026-12-20 | Faz 3: Atelier Rebul Tarayıcı İncelemesi ve Design Token Doğrulaması
- **Kullanılan Araç:** Antigravity (Gemini + Browser Subagent)
- **İstem Özeti:** `https://www.atelierrebul.com.tr/` adresinin masaüstü (1440px), tablet (768px) ve mobil (375px) görünümlerinin tarayıcı üzerinden incelenerek renk, font, spacing, container ve kart oranlarının doğrulanması.
- **Çıktı Değerlendirmesi:** Faz 0'daki tahmini değerlerin bazıları gerçek sitede farklı çıktı: ana sayfa zemininin `#ffffff`, ürün görsel zemininin `#f4f2ef`, fontların `EB Garamond` + `Work Sans`, ürün kartı oranının `1:1` kare, buton köşelerinin `border-radius: 0` ve container genişliğinin `1350px` olduğu doğrudan gözlemlendi.
- **Doğrulama / Düzeltme:** `assets/css/tokens.css` ve `PROJE_YOL_HARITASI.md` gerçek tarayıcı bulgularına göre güncellendi. Telifli hiçbir görsel/logo/metin kopyalanmadı; `public/images/placeholders/` altında özgün SVG yer tutucular üretildi.

### Kayıt 5 — 2026-12-20 | Faz 3: Atomic Design UI Kütüphanesi (4 Layout, 16 Atom, 13 Molecule, 14 Organism)
- **Kullanılan Araç:** Antigravity (Gemini)
- **İstem Özeti:** Katman bağımlılık kurallarına uygun 4 layout, 16 atom, 13 molecule, 14 organism bileşeninin geliştirilmesi, `pages/index.vue` üzerinde canlı önizleme kurulması ve `localhost:3000` üzerinden test edilmesi.
- **Çıktı Değerlendirmesi:** `localhost:3000` tarayıcı kontrolünde tablet nav sarması, mobilde hero oklarının alt başlıkla çakışması ve mobil logo sarması tespit edilerek CSS ile düzeltildi. Ayrıca önceden açık olan dev sunucusunun sonradan eklenen `public/images/placeholders/` SVG dosyalarını 404 döndürdüğü gözlemlendi.
- **Doğrulama / Düzeltme:** `@vue/test-utils` ile Atom/Molecule birim testleri ve katman bağımlılık denetimi eklendi (22/22 test geçti). `typecheck`, `nuxt build` ve `nuxt generate` doğrulandı.
