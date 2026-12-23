<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import type { PaginatedResponse, Product, ProductSortOption } from '~/types'
import { useUiStore } from '~/stores/ui'
import { useCart } from '~/composables/useCart'
import { useFavorites } from '~/composables/useFavorites'
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import ProductGrid from '~/components/organisms/ProductGrid.vue'
import ListingFilterDrawer from '~/components/organisms/ListingFilterDrawer.vue'
import { emptyListingFilters, listingFilterQuery } from '~/utils/listingFilters'
import Breadcrumb from '~/components/molecules/Breadcrumb.vue'
import ListingToolbar from '~/components/molecules/ListingToolbar.vue'
import PaginationControls from '~/components/molecules/PaginationControls.vue'
import EmptyState from '~/components/molecules/EmptyState.vue'
import AppButton from '~/components/atoms/AppButton.vue'

definePageMeta({ layout: false })

const route = useRoute()
const apiBase = useRuntimeConfig().public.apiBaseUrl
const uiStore = useUiStore()
const { addToCart } = useCart()
const { favoriteIds, toggleFavorite } = useFavorites()

const creationsOnly = computed(() => route.query.kind === 'creation')
const title = computed(() => (creationsOnly.value ? 'Kreasyonlar' : 'Koleksiyonlar'))
const columns = ref<3 | 4>(3)
const filters = ref(emptyListingFilters())
const isFilterOpen = ref(false)
const sort = ref<ProductSortOption>('featured')
const page = ref(1)

watch(creationsOnly, () => {
  page.value = 1
})

const {
  data: productsRes,
  pending: productsLoading,
  error: productsError,
  refresh: refreshProducts
} = await useAsyncData(
  'collections-products',
  () =>
    $fetch<PaginatedResponse<Product>>(`${apiBase}/products`, {
      query: {
        collectionKind: creationsOnly.value ? 'creation' : 'all',
        sort: sort.value,
        page: page.value,
        ...listingFilterQuery(filters.value),
        limit: 12
      }
    }),
  { watch: [creationsOnly, sort, page, filters] }
)

const products = computed(() => productsRes.value?.data ?? [])
const meta = computed(() => productsRes.value?.meta ?? { page: 1, limit: 12, total: 0, totalPages: 1 })

function handleSortChange(event: Event): void {
  sort.value = (event.target as HTMLSelectElement).value as ProductSortOption
  page.value = 1
}

function handlePageChange(nextPage: number): void {
  page.value = nextPage
}

function applyFilters(next: ReturnType<typeof emptyListingFilters>): void {
  filters.value = next
  page.value = 1
}

useSeoMeta({
  title: () => `${title.value} | Atelier Botanica`,
  description: 'Atelier Botanica koku koleksiyonları ve kreasyonları.'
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
        @sort="handleSortChange"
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
          @change="handlePageChange"
        />
      </template>
    </div>

    <ListingFilterDrawer
      :is-open="isFilterOpen"
      :model-value="filters"
      @close="isFilterOpen = false"
      @update:model-value="applyFilters"
    />
  </DefaultPageShell>
</template>

<style scoped>
.catalog-page {
  padding-top: var(--space-5);
  padding-bottom: var(--space-12);
}
</style>
