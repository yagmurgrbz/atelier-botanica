<script setup lang="ts">
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import LegalContentSection, { type LegalSection } from '~/components/organisms/LegalContentSection.vue'
import Breadcrumb from '~/components/molecules/Breadcrumb.vue'

definePageMeta({
  layout: false
})

const title = 'Gizlilik Politikası | Atelier Botanica'
const description = 'Kişisel verilerin korunması, çerez kullanımı ve gizlilik ilkelerimiz.'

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
    heading: '1. Veri Sorumlusu ve Kapsam',
    body: 'Bu eğitim projesi kapsamında toplanan form ve oturum bilgileri yalnızca uygulama içi kullanıcı deneyimini simüle etmek amacıyla işlenir.'
  },
  {
    heading: '2. Toplanan Veriler',
    body: 'Kayıt, adres ve sipariş simülasyonu sırasında girilen bilgiler tarayıcı yerel depolama alanı veya Firebase Authentication/Firestore üzerinde saklanır.'
  },
  {
    heading: '3. Çerez ve Yerel Depolama Kullanımı',
    body: 'Misafir sepeti ve favori seçimleriniz oturum sürekliliği sağlamak amacıyla tarayıcınızın localStorage alanında tutulur.'
  }
]
</script>

<template>
  <DefaultPageShell>
    <div class="container static-page">
      <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Gizlilik Politikası' }]" />
      <div class="static-page__content">
        <LegalContentSection
          title="Gizlilik Politikası"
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
