<script setup lang="ts">
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import CollectionHero from '~/components/organisms/CollectionHero.vue'
import Breadcrumb from '~/components/molecules/Breadcrumb.vue'

definePageMeta({
  layout: false
})

const title = 'Teslimat ve Kargo | Atelier Botanica'
const description =
  'Standart teslimat, aynı gün teslimat ve 2 saat içinde hızlı teslimat koşulları, ücretler ve takip bilgileri.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
  ogImage: '/images/banners/hero-3.jpg'
})

const tiers = [
  {
    name: 'Standart Teslimat',
    carrier: 'Yurtiçi Kargo · 1–3 İş Günü',
    fee: '1.500 TL üzeri ücretsiz (Altı: 89,90 TL)',
    details:
      'Türkiye genelinde tüm siparişleriniz 1–3 iş günü içinde kargoya verilir. Siparişlerim ekranından ve SMS bildirimleriyle kargo takibi yapabilirsiniz.'
  },
  {
    name: 'Aynı Gün Teslimat',
    carrier: 'Özel Kurye · Aynı Gün 21:00’a Kadar',
    fee: '1.500 TL üzeri ücretsiz (Altı: 89,90 TL)',
    details:
      'Hafta içi saat 12:00’ye kadar verilen İstanbul, Ankara, İzmir, Bursa, Bodrum ve Antalya içi seçili bölge siparişleri aynı gün 21:00’a kadar teslim edilir.'
  },
  {
    name: '2 Saat İçinde Hızlı Teslimat',
    carrier: 'Ekspres Kurye · En Yakın Mağazadan',
    fee: '149,90 TL',
    details:
      'İstanbul içi seçili semtlerde her gün 21:00’a kadar en yakın dağıtım noktamızdan 2 saat içinde hızlı teslimat sağlanır.'
  }
]
</script>

<template>
  <DefaultPageShell>
    <CollectionHero
      eyebrow="Müşteri Hizmetleri"
      title="Teslimat ve Kargo"
      description="Siparişlerinizi en hızlı ve güvenli şekilde ulaştırmak için sunduğumuz teslimat seçenekleri."
      image="/images/banners/hero-3.jpg"
    />

    <div class="container shipping-page">
      <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Teslimat ve Kargo' }]" />

      <div class="shipping-page__grid">
        <article v-for="tier in tiers" :key="tier.name" class="shipping-card">
          <p class="shipping-card__carrier">{{ tier.carrier }}</p>
          <h2 class="shipping-card__title">{{ tier.name }}</h2>
          <p class="shipping-card__fee">{{ tier.fee }}</p>
          <p class="shipping-card__desc">{{ tier.details }}</p>
        </article>
      </div>
    </div>
  </DefaultPageShell>
</template>

<style scoped>
.shipping-page {
  padding-top: var(--space-6);
  padding-bottom: var(--space-12);
}

.shipping-page__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);
  margin-top: var(--space-8);
}

@media (min-width: 768px) {
  .shipping-page__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.shipping-card {
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
  padding: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.shipping-card__carrier {
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--color-accent-gold);
  margin: 0;
}

.shipping-card__title {
  font-size: var(--text-xl);
}

.shipping-card__fee {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-accent-primary);
  margin: 0;
}

.shipping-card__desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.7;
  margin: 0;
}
</style>
