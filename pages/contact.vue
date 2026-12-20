<script setup lang="ts">
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import CollectionHero from '~/components/organisms/CollectionHero.vue'
import ContactFormSection from '~/components/organisms/ContactFormSection.vue'
import Breadcrumb from '~/components/molecules/Breadcrumb.vue'

definePageMeta({
  layout: false
})

const title = 'İletişim | Atelier Botanica'
const description =
  'Atelier Botanica müşteri hizmetleri, iletişim formu ve destek kanalları.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
  ogImage: '/images/banners/hero-1.jpg'
})
</script>

<template>
  <DefaultPageShell>
    <CollectionHero
      eyebrow="Müşteri Hizmetleri"
      title="İletişim"
      description="Sorularınız ve önerileriniz için bize her zaman ulaşabilirsiniz."
    />

    <div class="container static-page">
      <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'İletişim' }]" />
      <div class="static-page__content">
        <ContactFormSection />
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
