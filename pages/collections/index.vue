<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { PaginatedResponse, Product, ProductSortOption } from '~/types'
import { useUiStore } from '~/stores/ui'
import { useCart } from '~/composables/useCart'
import { useFavorites } from '~/composables/useFavorites'
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import ProductGrid from '~/components/organisms/ProductGrid.vue'
import FacetDrawer from '~/components/organisms/FacetDrawer.vue'
import { useListingQuery } from '~/composables/useListingQuery'
import Breadcrumb from '~/components/molecules/Breadcrumb.vue'
import ListingToolbar from '~/components/molecules/ListingToolbar.vue'
import PaginationControls from '~/components/molecules/PaginationControls.vue'
import EmptyState from '~/components/molecules/EmptyState.vue'
import AppButton from '~/components/atoms/AppButton.vue'

definePageMeta({ layout: false })

// Nuxt'ın useRoute'u (otomatik içe aktarılır) adresi sayfaya sabitler; ayrılan sayfa yeni adrese istek atmaz.
const route = useRoute()
const apiBase = useRuntimeConfig().public.apiBaseUrl
const uiStore = useUiStore()
const { addToCart } = useCart()
const { favoriteIds, toggleFavorite } = useFavorites()

const creationsOnly = computed(() => route.query.kind === 'creation')
const title = computed(() => (creationsOnly.value ? 'Kreasyonlar' : 'Koleksiyonlar'))
const columns = ref<3 | 4>(3)
const { selection, sort, page, apiQuery, queryKey, toggle, reset, setSort, setPage } = useListingQuery()
const isFilterOpen = ref(false)

const {
  data: productsRes,
  pending: productsLoading,
  error: productsError,
  refresh: refreshProducts
} = await useAsyncData(
  () => `collections-products-${creationsOnly.value}-${queryKey.value}`,
  () =>
    $fetch<PaginatedResponse<Product>>(`${apiBase}/products`, {
      query: { collectionKind: creationsOnly.value ? 'creation' : 'all', ...apiQuery.value }
    }),
  { watch: [creationsOnly, queryKey] }
)

const products = computed(() => productsRes.value?.data ?? [])
const meta = computed(() => productsRes.value?.meta ?? { page: 1, limit: 21, total: 0, totalPages: 1 })

useSeoMeta({
  title: () => `${title.value} | Atelier Botanica`,
  description: 'Atelier Botanica koku koleksiyonları ve kreasyonları.',
  ogTitle: () => `${title.value} | Atelier Botanica`,
  ogDescription: 'Atelier Botanica koku koleksiyonları ve kreasyonları.'
})
</script>

<template>
  <DefaultPageShell>
    <div class="container catalog-page">
      <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: title }]" />
      <h1 class="sr-only">{{ title }}</h1>

      <ListingToolbar
        :sort="sort"
        :columns="columns"
        show-filter
        @filter="isFilterOpen = true"
        @sort="setSort"
        @columns="columns = $event"
      />

      <div v-if="productsError" role="alert">
        <EmptyState title="Ürünler yüklenemedi" description="Sunucu ile bağlantı kurulamadı.">
          <template #action>
            <AppButton variant="outline" @click="refreshProducts()">Tekrar Dene</AppButton>
          </template>
        </EmptyState>
      </div>

      <EmptyState
        v-else-if="!productsLoading && products.length === 0"
        title="Bu koleksiyonda ürün bulunamadı"
        description="Diğer koleksiyonlarımızı keşfedebilirsiniz."
      />

      <template v-else>
        <ProductGrid
          :products="products"
          :loading="productsLoading"
          :columns="columns"
          :favorite-ids="favoriteIds"
          @add-to-cart="addToCart($event)"
          @quick-view="uiStore.openQuickView($event)"
          @toggle-favorite="toggleFavorite($event.id, $event.title)"
        />

        <PaginationControls
          v-if="meta.totalPages > 1"
          :page="meta.page"
          :total-pages="meta.totalPages"
          @change="setPage"
        />
      </template>
    </div>

    <FacetDrawer
      :is-open="isFilterOpen"
      :total="meta.total"
      :groups="meta.facets ?? []"
      :selection="selection"
      @close="isFilterOpen = false"
      @toggle="toggle"
      @reset="reset"
    />
  </DefaultPageShell>
</template>

<style scoped>
.catalog-page {
  padding-top: var(--space-5);
  padding-bottom: var(--space-12);
}
</style>
