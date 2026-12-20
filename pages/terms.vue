<script setup lang="ts">
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import LegalContentSection, { type LegalSection } from '~/components/organisms/LegalContentSection.vue'
import Breadcrumb from '~/components/molecules/Breadcrumb.vue'

definePageMeta({
  layout: false
})

const title = 'Kullanım Koşulları | Atelier Botanica'
const description = 'Atelier Botanica web sitesi kullanım koşulları ve yasal bilgilendirme.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
  ogImage: '/images/banners/hero-1.jpg'
})

const sections: LegalSection[] = [
  {
    heading: '1. Genel Hükümler',
    body: 'Bu platform Web Programlama dersi kapsamında geliştirilmiş eğitim amaçlı bir e-ticaret ön yüz uygulamasıdır; gerçek ticari satış yapılmamaktadır.'
  },
  {
    heading: '2. Fikri Mülkiyet',
    body: 'Uygulamada yer alan tüm ürün verileri, marka isimleri ve görseller eğitim amacıyla özgün olarak oluşturulmuştur.'
  },
  {
    heading: '3. Ödeme ve Sipariş Simülasyonu',
    body: 'Sepet ve ödeme adımlarında girilen kart veya adres bilgileri gerçek bir ödeme kuruluşuna iletilmez; yalnızca akış simülasyonu için kullanılır.'
  }
]
</script>

<template>
  <DefaultPageShell>
    <div class="container static-page">
      <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Kullanım Koşulları' }]" />
      <div class="static-page__content">
        <LegalContentSection
          title="Kullanım Koşulları"
          updated-at="20 Aralık 2026"
          :sections="sections"
        />
      </div>
    </div>
  </DefaultPageShell>
</template>

<style scoped>
.static-page {
  padding-top: var(--space-6);
  padding-bottom: var(--space-12);
}

.static-page__content {
  margin-top: var(--space-6);
}
</style>
