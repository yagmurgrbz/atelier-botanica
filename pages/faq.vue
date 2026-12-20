<script setup lang="ts">
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import CollectionHero from '~/components/organisms/CollectionHero.vue'
import FaqAccordion, { type FaqItem } from '~/components/organisms/FaqAccordion.vue'
import Breadcrumb from '~/components/molecules/Breadcrumb.vue'

definePageMeta({
  layout: false
})

const title = 'Sıkça Sorulan Sorular | Atelier Botanica'
const description =
  'Sipariş, kargo, ücretsiz teslimat, iade koşulları ve ürün kullanımı hakkında sıkça sorulan sorular.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
  ogImage: '/images/banners/hero-1.jpg'
})

const faqItems: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Siparişim ne zaman kargoya verilir?',
    answer:
      'Hafta içi saat 15:00’e kadar verilen siparişler aynı iş günü, sonraki siparişler ise ertesi iş günü kargoya teslim edilir.'
  },
  {
    id: 'faq-2',
    question: 'Ücretsiz kargo alt limiti nedir?',
    answer:
      '1.500 TL ve üzeri tüm siparişlerinizde kargo ücretsizdir. 1.500 TL altındaki siparişlerde standart kargo ücreti 89,90 TL olarak uygulanır.'
  },
  {
    id: 'faq-3',
    question: 'Ürün iadesi veya değişimi nasıl yapılır?',
    answer:
      'Teslimat tarihinden itibaren 14 gün içinde ambalajı açılmamış ve kullanılmamış ürünleri faturanız ile birlikte ücretsiz iade edebilirsiniz.'
  },
  {
    id: 'faq-4',
    question: 'Hediye paketi ve hediye notu ekleyebilir miyim?',
    answer:
      'Evet, ödeme adımında hediye paketi seçeneğini işaretleyebilir ve alıcıya özel notunuzu iletebilirsiniz.'
  },
  {
    id: 'faq-5',
    question: 'Refill (yedek şişe) ürünleri nasıl kullanılır?',
    answer:
      'Çubuklu oda kokusu ve kolonya refill şişelerimiz, mevcut cam şişenizi yeniden doldurmanız için pratik dökme başlığı ile sunulmaktadır.'
  }
]
</script>

<template>
  <DefaultPageShell>
    <CollectionHero
      eyebrow="Yardım Merkezi"
      title="Sıkça Sorulan Sorular"
      description="Sipariş, teslimat, iade ve ürün bakımı hakkında merak edilenler."
    />

    <div class="container static-page">
      <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'SSS' }]" />
      <div class="static-page__content">
        <FaqAccordion :items="faqItems" />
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
