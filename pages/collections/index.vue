<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import type { ApiResponse, Collection } from '~/types'
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import CollectionHero from '~/components/organisms/CollectionHero.vue'

definePageMeta({ layout: false })

const route = useRoute()
const apiBase = useRuntimeConfig().public.apiBaseUrl

const { data } = await useAsyncData('collections-index', () =>
  $fetch<ApiResponse<Collection[]>>(`${apiBase}/collections`)
)

const creationsOnly = computed(() => route.query.kind === 'creation')
const collections = computed(() =>
  (data.value?.data ?? []).filter((item) => !creationsOnly.value || item.kind === 'creation')
)
const title = computed(() => (creationsOnly.value ? 'Kreasyonlar' : 'Koleksiyonlar'))

useSeoMeta({
  title: () => `${title.value} | Atelier Botanica`,
  description: 'Atelier Botanica koku koleksiyonları ve kreasyonları.'
})
</script>

<template>
  <DefaultPageShell>
    <CollectionHero eyebrow="Atelier" :title="title" description="Her serinin kendi koku hikâyesi." />
    <ul class="container collection-index">
      <li v-for="item in collections" :key="item.slug" class="collection-index__item">
        <NuxtLink :to="`/collections/${item.slug}`">
          <h2 class="collection-index__name">{{ item.name }}</h2>
          <p class="collection-index__tagline">{{ item.tagline }}</p>
        </NuxtLink>
      </li>
    </ul>
  </DefaultPageShell>
</template>

<style scoped>
.collection-index {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: var(--space-4);
  padding-top: var(--space-8);
  padding-bottom: var(--space-12);
  list-style: none;
}

.collection-index__item {
  border: 1px solid var(--color-border);
  padding: var(--space-6);
  text-align: center;
}

.collection-index__name {
  font-size: var(--text-xl);
  margin-bottom: var(--space-3);
}

.collection-index__tagline {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}
</style>
