<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import type { PaginatedResponse, Product } from '~/types'
import { useCart } from '~/composables/useCart'
import { useFavorites } from '~/composables/useFavorites'
import { useUiStore } from '~/stores/ui'
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import InfoArticle from '~/components/organisms/InfoArticle.vue'
import LandingBlocks from '~/components/organisms/LandingBlocks.vue'
import ProductCarousel from '~/components/organisms/ProductCarousel.vue'
import { findInfoPage } from '~/utils/infoPages'
import { LANDING_PAGES } from '~/utils/landingPages'

definePageMeta({ layout: false })

const route = useRoute()
const apiBase = useRuntimeConfig().public.apiBaseUrl
const uiStore = useUiStore()
const { addToCart } = useCart()
const { favoriteIds, toggleFavorite } = useFavorites()

const slug = String(route.params.slug ?? '')
const page = computed(() => findInfoPage(slug))
const landing = LANDING_PAGES[slug]

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Sayfa bulunamadı', fatal: true })
}

const { data: productsRes } = await useAsyncData(`landing-products-${slug}`, async () =>
  landing?.collection
    ? await $fetch<PaginatedResponse<Product>>(`${apiBase}/products`, {
        query: { collection: landing.collection, limit: 48 }
      })
    : null
)
const products = computed(() => productsRes.value?.data ?? [])

useSeoMeta({
  title: () => `${page.value?.title ?? 'Sayfa'} | Atelier Botanica`,
  description: () => page.value?.description ?? '',
  ogTitle: () => `${page.value?.title ?? 'Sayfa'} | Atelier Botanica`,
  ogDescription: () => page.value?.description ?? ''
})
</script>

<template>
  <DefaultPageShell>
    <template v-if="page && landing">
      <LandingBlocks
        :title="page.title"
        :blocks="landing.blocks"
        :tone="landing.tone"
        :products="products"
        :favorite-ids="favoriteIds"
        @add-to-cart="addToCart($event)"
        @quick-view="uiStore.openQuickView($event)"
        @toggle-favorite="toggleFavorite($event.id, $event.title)"
      />
      <div v-if="products.length" class="container">
        <ProductCarousel
          title="Koleksiyon Ürünleri"
          :products="products"
          :favorite-ids="favoriteIds"
          @add-to-cart="addToCart($event)"
          @quick-view="uiStore.openQuickView($event)"
          @toggle-favorite="toggleFavorite($event.id, $event.title)"
        />
      </div>
    </template>
    <InfoArticle v-else-if="page" :page="page" />
  </DefaultPageShell>
</template>
