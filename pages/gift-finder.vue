<script setup lang="ts">
import { computed, ref } from 'vue'
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import CollectionHero from '~/components/organisms/CollectionHero.vue'

definePageMeta({ layout: false })

useSeoMeta({
  title: 'Hediye Bulucu | Atelier Botanica',
  description: 'Kime ve hangi bütçeyle hediye aradığınızı seçin, uygun ürünleri görün.',
  ogTitle: 'Hediye Bulucu | Atelier Botanica',
  ogDescription: 'Kime ve hangi bütçeyle hediye aradığınızı seçin, uygun ürünleri görün.'
})

const recipients = [
  { label: 'Kadınlar için', slug: 'kadinlar-icin-hediye' },
  { label: 'Erkekler için', slug: 'erkekler-icin-hediye' },
  { label: 'Arkadaşım için', slug: 'arkadasa-hediye' },
  { label: 'Özel bir gün için', slug: 'dogum-gunu-hediyeleri' },
  { label: 'Fark etmez', slug: 'hediye-setleri' }
]
const budgets = [
  { label: 'Tüm bütçeler', value: '' },
  { label: '0 - 4.000 TL', value: '0-4000' },
  { label: '4.000 - 6.000 TL', value: '4000-6000' },
  { label: '6.000 TL ve üzeri', value: '6000+' }
]

const recipient = ref('hediye-setleri')
const budget = ref('')
const target = computed(() => ({
  path: `/category/${recipient.value}`,
  query: budget.value ? { priceRange: budget.value } : {}
}))
</script>

<template>
  <DefaultPageShell>
    <CollectionHero eyebrow="Hediyeler" title="Hediye Bulucu" description="İki seçimle uygun hediyeleri listeleyin." />
    <div class="container gift-finder">
      <label class="gift-finder__field">
        <span>Kime?</span>
        <select v-model="recipient">
          <option v-for="item in recipients" :key="item.slug" :value="item.slug">{{ item.label }}</option>
        </select>
      </label>
      <label class="gift-finder__field">
        <span>Bütçe</span>
        <select v-model="budget">
          <option v-for="item in budgets" :key="item.value" :value="item.value">{{ item.label }}</option>
        </select>
      </label>
      <NuxtLink :to="target" class="gift-finder__cta">Hediyeleri Göster</NuxtLink>
    </div>
  </DefaultPageShell>
</template>

<style scoped>
.gift-finder {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  max-width: 420px;
  padding-top: var(--space-8);
  padding-bottom: var(--space-12);
}

.gift-finder__field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.gift-finder__field select {
  height: 44px;
  padding: 0 var(--space-3);
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
}

.gift-finder__cta {
  text-align: center;
  padding: var(--space-3);
  background-color: var(--color-text-primary);
  color: var(--color-bg-surface);
}
</style>
