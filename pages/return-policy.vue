<script setup lang="ts">
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import LegalContentSection, { type LegalSection } from '~/components/organisms/LegalContentSection.vue'
import Breadcrumb from '~/components/molecules/Breadcrumb.vue'

definePageMeta({
  layout: false
})

const title = 'İade ve Değişim Koşulları | Atelier Botanica'
const description = 'Cayma hakkı, ürün iade süreci ve değişim koşulları hakkında bilgilendirme.'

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
    heading: '1. 14 Gün İçinde Cayma Hakkı',
    body: 'Siparişinizi teslim aldığınız tarihten itibaren 14 gün içerisinde herhangi bir gerekçe göstermeksizin iade talebinde bulunabilirsiniz.'
  },
  {
    heading: '2. İade Kabul Şartları',
    body: 'Hijyen ve kozmetik mevzuatı gereği koruma bandı açılmamış, kullanılmamış ve orijinal ambalajı bozulmamış ürünlerin iadesi kabul edilmektedir.'
  },
  {
    heading: '3. Ücret İadesi Süreci',
    body: 'İade edilen ürün depo ekibimiz tarafından kontrol edildikten sonra 3–5 iş günü içerisinde ödeme yönteminize iade edilir.'
  }
]
</script>

<template>
  <DefaultPageShell>
    <div class="container static-page">
      <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'İade ve Değişim' }]" />
      <div class="static-page__content">
        <LegalContentSection
          title="İade ve Değişim Koşulları"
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
