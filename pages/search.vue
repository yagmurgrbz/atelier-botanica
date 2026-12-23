<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { LocationQueryRaw } from 'vue-router'
import type {
  ApiResponse,
  Category,
  PaginatedResponse,
  Product
} from '~/types'
import { useUiStore } from '~/stores/ui'
import { useCart } from '~/composables/useCart'
import { useFavorites } from '~/composables/useFavorites'
import { useDebounce } from '~/composables/useDebounce'
import { useProducts } from '~/composables/useProducts'
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import FacetDrawer from '~/components/organisms/FacetDrawer.vue'
import { useListingQuery } from '~/composables/useListingQuery'
import ProductGrid from '~/components/organisms/ProductGrid.vue'
import SearchBar from '~/components/molecules/SearchBar.vue'
import Breadcrumb from '~/components/molecules/Breadcrumb.vue'
import PaginationControls from '~/components/molecules/PaginationControls.vue'
import EmptyState from '~/components/molecules/EmptyState.vue'
import AppButton from '~/components/atoms/AppButton.vue'
import ListingToolbar from '~/components/molecules/ListingToolbar.vue'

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
const { fetchSearchSuggestions } = useProducts()

function readString(val: unknown): string {
  return typeof val === 'string' ? val : ''
}

const searchInput = ref(readString(route.query.q))
const selectedCategory = ref(readString(route.query.category))
const { selection, sort, page, apiQuery, queryKey, toggle, reset, setSort, setPage } = useListingQuery()
const columns = ref<3 | 4>(3)
const isMobileFilterOpen = ref(false)
const suggestions = ref<string[]>([])

const debouncedInput = useDebounce(searchInput, 250)

watch(debouncedInput, async (next) => {
  if (next.trim().length < 2) {
    suggestions.value = []
    return
  }
  try {
    suggestions.value = await fetchSearchSuggestions(next)
  } catch {
    suggestions.value = []
  }
})

watch(
  () => route.query,
  (q) => {
    searchInput.value = readString(q.q)
    selectedCategory.value = readString(q.category)
  }
)

function syncQuery(): void {
  const nextQuery: LocationQueryRaw = { ...route.query, page: undefined }
  nextQuery.q = searchInput.value.trim() || undefined
  nextQuery.category = selectedCategory.value || undefined
  router.replace({ path: '/search', query: nextQuery })
}

const activeQueryTerm = computed(() => readString(route.query.q))

const { data: categoriesRes } = await useAsyncData('search-categories-nav', () =>
  $fetch<ApiResponse<Category[]>>(`${apiBase}/categories`)
)

const {
  data: searchRes,
  pending: searchLoading,
  error: searchError,
  refresh: refreshSearch
} = await useAsyncData(
  () => `search-results-${activeQueryTerm.value}-${selectedCategory.value}-${queryKey.value}`,
  () => {
    const endpoint = activeQueryTerm.value.trim() ? `${apiBase}/search` : `${apiBase}/products`
    return $fetch<PaginatedResponse<Product>>(endpoint, {
      query: {
        q: activeQueryTerm.value.trim() || undefined,
        category: selectedCategory.value || undefined,
        ...apiQuery.value
      }
    })
  },
  { watch: [activeQueryTerm, selectedCategory, queryKey] }
)

const products = computed(() => searchRes.value?.data ?? [])
const meta = computed(() => searchRes.value?.meta ?? { page: 1, limit: 12, total: 0, totalPages: 1 })

const categoryOptions = computed(() =>
  (categoriesRes.value?.data ?? []).map((c) => ({ label: c.name, value: c.slug }))
)
function handleSearchSubmit(queryText: string): void {
  searchInput.value = queryText
  suggestions.value = []
  syncQuery()
}

function handleCategoryChange(nextCategory: string): void {
  selectedCategory.value = nextCategory === selectedCategory.value ? '' : nextCategory
  syncQuery()
}

function handleResetFilters(): void {
  selectedCategory.value = ''
  router.replace({ path: '/search', query: searchInput.value.trim() ? { q: searchInput.value.trim() } : {} })
}

const seoTitle = computed(() =>
  activeQueryTerm.value
    ? `"${activeQueryTerm.value}" Arama Sonuçları | Atelier Botanica`
    : 'Ürün Arama | Atelier Botanica'
)
const seoDescription =
  'Atelier Botanica parfüm, kolonya, ev kokusu ve bakım ürünlerinde arama yapın.'

useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  ogTitle: seoTitle,
  ogDescription: seoDescription,
  ogType: 'website',
  ogImage: '/images/banners/hero-1.jpg'
})
</script>

<template>
  <DefaultPageShell>
    <div class="container search-page">
      <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Arama' }]" />

      <div class="search-page__head">
        <h1 class="search-page__title">
          {{ activeQueryTerm ? `"${activeQueryTerm}" için sonuçlar` : 'Tüm Ürünlerde Ara' }}
        </h1>
        <div class="search-page__bar">
          <SearchBar
            v-model="searchInput"
            :suggestions="suggestions"
            @submit="handleSearchSubmit"
            @select-suggestion="handleSearchSubmit"
          />
        </div>
      </div>

      <ListingToolbar
        :sort="sort"
        :columns="columns"
        show-filter
        @filter="isMobileFilterOpen = true"
        @sort="setSort"
        @columns="columns = $event"
      />
      <p class="search-page__count" aria-live="polite">{{ meta.total }} sonuç bulundu</p>

      <div class="search-page__layout">
        <div class="search-page__main">
          <div v-if="searchError" role="alert">
            <EmptyState
              title="Arama sonuçları yüklenemedi"
              description="Katalog sunucusu ile bağlantı kurulamadı."
            >
              <template #action>
                <AppButton variant="outline" @click="refreshSearch()">Tekrar Dene</AppButton>
              </template>
            </EmptyState>
          </div>

          <EmptyState
            v-else-if="!searchLoading && products.length === 0"
            title="Aramanızla eşleşen ürün bulunamadı"
            description="Farklı bir anahtar kelime deneyebilir veya filtreleri temizleyebilirsiniz."
          >
            <template #action>
              <AppButton variant="dark" @click="handleResetFilters">Filtreleri Temizle</AppButton>
            </template>
          </EmptyState>

          <template v-else>
            <ProductGrid
              :products="products"
              :loading="searchLoading"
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
      </div>
    </div>

    <FacetDrawer
      :is-open="isMobileFilterOpen"
      :total="meta.total"
      :groups="meta.facets ?? []"
      :selection="selection"
      :categories="categoryOptions"
      :selected-category="selectedCategory"
      :category-name="categoryOptions.find((c) => c.value === selectedCategory)?.label"
      @category="handleCategoryChange"
      @close="isMobileFilterOpen = false"
      @toggle="toggle"
      @reset="reset"
    />
  </DefaultPageShell>
</template>

<style scoped>
.search-page {
  padding-top: var(--space-6);
  padding-bottom: var(--space-12);
}

.search-page__head {
  margin-top: var(--space-4);
  margin-bottom: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.search-page__title {
  font-size: clamp(24px, 3vw, 34px);
  color: var(--color-text-primary);
}

.search-page__bar {
  max-width: 520px;
}

.search-page__count {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}

.search-page__layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-8);
}

</style>
