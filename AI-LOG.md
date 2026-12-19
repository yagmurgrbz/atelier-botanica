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
