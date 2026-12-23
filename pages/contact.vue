<script setup lang="ts">
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import AppIcon from '~/components/atoms/AppIcon.vue'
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
    <div class="container contact-page">
      <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Bize Ulaşın' }]" />
      <h1 class="sr-only">Bize Ulaşın</h1>
      <div class="contact-page__grid">
        <img src="/images/products/gift-perfume.jpg" alt="" class="contact-page__image" />
        <div>
          <ul class="support-row">
            <li>
              <AppIcon name="map-pin" :size="30" />
              <p>Müşteri Hizmetleri</p>
              <p><strong>0850 000 18 95</strong></p>
            </li>
            <li>
              <AppIcon name="user" :size="30" />
              <p>Whatsapp Danışma Hattı</p>
              <p><strong>0530 000 18 95</strong></p>
            </li>
            <li>
              <AppIcon name="bag" :size="30" />
              <p>Bize Yazın</p>
              <p><strong>destek@atelierbotanica.example</strong></p>
            </li>
          </ul>
          <ContactFormSection />
        </div>
      </div>
    </div>
  </DefaultPageShell>
</template>

<style scoped>
.contact-page {
  padding-top: var(--space-6);
  padding-bottom: var(--space-12);
}

.contact-page__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-8);
  margin-top: var(--space-5);
}

.contact-page__image {
  width: 100%;
  height: 100%;
  max-height: 420px;
  object-fit: cover;
}

@media (min-width: 1024px) {
  .contact-page__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .contact-page__image {
    max-height: none;
  }
}

.support-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: var(--space-4);
  margin: var(--space-8) 0;
  padding: 0 0 var(--space-6);
  border-bottom: 1px solid var(--color-border);
  list-style: none;
  text-align: center;
  font-size: var(--text-sm);
  overflow-wrap: anywhere;
}

.support-row p {
  margin: var(--space-2) 0 0;
}

.support-row {
  margin-top: 0;
}
</style>
