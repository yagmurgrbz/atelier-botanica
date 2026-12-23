<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { Collection, ApiResponse, PaginatedResponse, Product, ProductSortOption } from '~/types'
import { useUiStore } from '~/stores/ui'
import { useCart } from '~/composables/useCart'
import { useFavorites } from '~/composables/useFavorites'
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import ListingToolbar from '~/components/molecules/ListingToolbar.vue'
import ProductGrid from '~/components/organisms/ProductGrid.vue'
import ListingFilterDrawer from '~/components/organisms/ListingFilterDrawer.vue'
import { emptyListingFilters, listingFilterQuery } from '~/utils/listingFilters'
import Breadcrumb from '~/components/molecules/Breadcrumb.vue'
import PaginationControls from '~/components/molecules/PaginationControls.vue'
import EmptyState from '~/components/molecules/EmptyState.vue'
import AppButton from '~/components/atoms/AppButton.vue'

definePageMeta({
  layout: false
})

const route = useRoute()
const router = useRouter()
const config = useRuntimeConfig()
const apiBase = config.public.apiBaseUrl

const uiStore = useUiStore()
const { addToCart } = useCart()
const { favoriteIds, toggleFavorite } = useFavorites()

const slug = ref(String(route.params.slug ?? ''))

watch(
  () => route.params.slug,
  (nextSlug) => {
    if (typeof nextSlug === 'string' && nextSlug.trim().length > 0) {
      slug.value = nextSlug
      filters.value = emptyListingFilters()
    }
  }
)

const validSorts: ProductSortOption[] = [
  'featured',
  'newest',
  'price_asc',
  'price_desc',
  'rating_desc'
]

function readPage(val: unknown): number {
  const num = Number(val)
  return Number.isInteger(num) && num >= 1 ? num : 1
}

function readSort(val: unknown): ProductSortOption {
  return typeof val === 'string' && validSorts.includes(val as ProductSortOption)
    ? (val as ProductSortOption)
    : 'featured'
}

const columns = ref<3 | 4>(3)
const filters = ref(emptyListingFilters())
// Bağlantıyla gelen boy filtresi (ör. seyahat boyları: ?volume=10).
if (typeof route.query.volume === 'string' && /^\d+$/.test(route.query.volume)) {
  filters.value.volume = route.query.volume
}
const isFilterOpen = ref(false)
const sort = ref<ProductSortOption>(readSort(route.query.sort))
const page = ref(readPage(route.query.page))

watch(
  () => route.query,
  (q) => {
    sort.value = readSort(q.sort)
    page.value = readPage(q.page)
  }
)

function syncQuery(): void {
  const nextQuery: Record<string, string> = {}
  if (sort.value !== 'featured') nextQuery.sort = sort.value
  if (page.value > 1) nextQuery.page = String(page.value)
  if (filters.value.volume) nextQuery.volume = filters.value.volume
  router.replace({ path: `/collections/${slug.value}`, query: nextQuery })
}

const { data: collectionRes, error: collectionError } = await useAsyncData(
  () => `collection-detail-${slug.value}`,
  () =>
    $fetch<ApiResponse<{ collection: Collection; products: Product[] }>>(
      `${apiBase}/collections/${encodeURIComponent(slug.value)}`
    ),
  { watch: [slug] }
)

if (collectionError.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Koleksiyon bulunamadı',
    fatal: true
  })
}

const collection = computed(() => collectionRes.value?.data.collection ?? null)

const {
  data: productsRes,
  pending: productsLoading,
  error: productsError,
  refresh: refreshProducts
} = await useAsyncData(
  () => `collection-products-${slug.value}-${sort.value}-${page.value}-${Object.values(filters.value).join('-')}`,
  () =>
    $fetch<PaginatedResponse<Product>>(`${apiBase}/products`, {
      query: {
        collection: slug.value,
        sort: sort.value,
        page: page.value,
        ...listingFilterQuery(filters.value),
        limit: 12
      }
    }),
  { watch: [slug, sort, page, filters] }
)

const products = computed(() => productsRes.value?.data ?? [])
const meta = computed(() => productsRes.value?.meta ?? { page: 1, limit: 12, total: 0, totalPages: 1 })

function handleSortChange(event: Event): void {
  const target = event.target as HTMLSelectElement
  sort.value = readSort(target.value)
  page.value = 1
  syncQuery()
}

function handlePageChange(nextPage: number): void {
  page.value = nextPage
  syncQuery()
}

const seoTitle = computed(() =>
  collection.value ? `${collection.value.name} | Atelier Botanica` : 'Koleksiyon | Atelier Botanica'
)
const seoDescription = computed(
  () => collection.value?.description ?? 'Atelier Botanica özel koku koleksiyonları.'
)

function applyFilters(next: ReturnType<typeof emptyListingFilters>): void {
  filters.value = next
  page.value = 1
}

useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  ogTitle: seoTitle,
  ogDescription: seoDescription,
  ogType: 'website',
  ogImage: () => collection.value?.heroImage ?? '/images/banners/hero-2.jpg'
})
</script>

<template>
  <DefaultPageShell>
    <div class="container catalog-page">
      <Breadcrumb
        :items="[
          { label: 'Ana Sayfa', to: '/' },
          { label: 'Koleksiyonlar', to: '/collections' },
          { label: collection?.name ?? 'Koleksiyon' }
        ]"
      />
      <h1 class="sr-only">{{ collection?.name }}</h1>

      <ListingToolbar
        :sort="sort"
        :columns="columns"
        show-filter
        @filter="isFilterOpen = true"
        @sort="handleSortChange"
        @columns="columns = $event"
      />

      <p v-if="collection?.description" class="catalog-page__intro">{{ collection.description }}</p>

      <div v-if="productsError" role="alert">
        <EmptyState title="Koleksiyon ürünleri yüklenemedi" description="Sunucu ile bağlantı kurulamadı.">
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

.catalog-page__intro {
  margin: 0 0 var(--space-8);
  font-size: var(--text-base);
  line-height: 1.6;
}
</style>
