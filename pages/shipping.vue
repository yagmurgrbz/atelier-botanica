<script setup lang="ts">
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import LegalContentSection from '~/components/organisms/LegalContentSection.vue'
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
    <div class="container shipping-page">
      <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Teslimat ve Kargo' }]" />
      <LegalContentSection
        title="Teslimat ve Kargo"
        updated-at="24 Aralık 2026"
        :sections="tiers.map((tier) => ({ heading: tier.name, body: `${tier.carrier}. ${tier.fee}. ${tier.details}` }))"
      />
    </div>
  </DefaultPageShell>
</template>

<style scoped>
.shipping-page {
  padding-top: var(--space-6);
  padding-bottom: var(--space-12);
}
</style>
