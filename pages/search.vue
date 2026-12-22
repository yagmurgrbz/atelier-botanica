<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type {
  ApiResponse,
  Category,
  Collection,
  PaginatedResponse,
  Product,
  ProductSortOption
} from '~/types'
import { parsePriceRange, SCENT_FAMILY_OPTIONS } from '~/utils/filterOptions'
import { useUiStore } from '~/stores/ui'
import { useCart } from '~/composables/useCart'
import { useFavorites } from '~/composables/useFavorites'
import { useDebounce } from '~/composables/useDebounce'
import { useProducts } from '~/composables/useProducts'
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import FilterSidebar from '~/components/organisms/FilterSidebar.vue'
import FilterDrawer from '~/components/organisms/FilterDrawer.vue'
import ProductGrid from '~/components/organisms/ProductGrid.vue'
import SearchBar from '~/components/molecules/SearchBar.vue'
import Breadcrumb from '~/components/molecules/Breadcrumb.vue'
import PaginationControls from '~/components/molecules/PaginationControls.vue'
import EmptyState from '~/components/molecules/EmptyState.vue'
import AppButton from '~/components/atoms/AppButton.vue'
import AppIcon from '~/components/atoms/AppIcon.vue'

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

const validSorts: ProductSortOption[] = [
  'featured',
  'newest',
  'price_asc',
  'price_desc',
  'rating_desc'
]

function readString(val: unknown): string {
  return typeof val === 'string' ? val : ''
}

function readPage(val: unknown): number {
  const num = Number(val)
  return Number.isInteger(num) && num >= 1 ? num : 1
}

function readSort(val: unknown): ProductSortOption {
  return typeof val === 'string' && validSorts.includes(val as ProductSortOption)
    ? (val as ProductSortOption)
    : 'featured'
}

const searchInput = ref(readString(route.query.q))
const selectedCategory = ref(readString(route.query.category))
const selectedScentFamily = ref(readString(route.query.scentFamily))
const selectedCollection = ref(readQueryString(route.query.collection))
const selectedPriceRange = ref(readQueryString(route.query.priceRange))
const selectedVolume = ref(readQueryString(route.query.volume))
const inStockOnly = ref(route.query.inStock === 'true')
const sort = ref<ProductSortOption>(readSort(route.query.sort))
const page = ref(readPage(route.query.page))
const isMobileFilterOpen = ref(false)
const suggestions = ref<string[]>([])

function readQueryString(val: unknown): string {
  return readString(val)
}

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
    selectedScentFamily.value = readString(q.scentFamily)
    selectedCollection.value = readString(q.collection)
    selectedPriceRange.value = readString(q.priceRange)
    selectedVolume.value = readString(q.volume)
    inStockOnly.value = q.inStock === 'true'
    sort.value = readSort(q.sort)
    page.value = readPage(q.page)
  }
)

function syncQuery(): void {
  const nextQuery: Record<string, string> = {}
  if (searchInput.value.trim()) nextQuery.q = searchInput.value.trim()
  if (selectedCategory.value) nextQuery.category = selectedCategory.value
  if (selectedScentFamily.value) nextQuery.scentFamily = selectedScentFamily.value
  if (selectedCollection.value) nextQuery.collection = selectedCollection.value
  if (selectedPriceRange.value) nextQuery.priceRange = selectedPriceRange.value
  if (selectedVolume.value) nextQuery.volume = selectedVolume.value
  if (inStockOnly.value) nextQuery.inStock = 'true'
  if (sort.value !== 'featured') nextQuery.sort = sort.value
  if (page.value > 1) nextQuery.page = String(page.value)

  router.replace({ path: '/search', query: nextQuery })
}

const activeQueryTerm = computed(() => readString(route.query.q))

const { data: categoriesRes } = await useAsyncData('search-categories-nav', () =>
  $fetch<ApiResponse<Category[]>>(`${apiBase}/categories`)
)

const { data: collectionsRes } = await useAsyncData('search-collections-nav', () =>
  $fetch<ApiResponse<Collection[]>>(`${apiBase}/collections`)
)

const {
  data: searchRes,
  pending: searchLoading,
  error: searchError,
  refresh: refreshSearch
} = await useAsyncData(
  () =>
    `search-results-${activeQueryTerm.value}-${selectedCategory.value}-${selectedScentFamily.value}-${selectedCollection.value}-${selectedPriceRange.value}-${selectedVolume.value}-${inStockOnly.value}-${sort.value}-${page.value}`,
  () => {
    const { minPrice, maxPrice } = parsePriceRange(selectedPriceRange.value)
    const endpoint = activeQueryTerm.value.trim() ? `${apiBase}/search` : `${apiBase}/products`
    return $fetch<PaginatedResponse<Product>>(endpoint, {
      query: {
        q: activeQueryTerm.value.trim() || undefined,
        category: selectedCategory.value || undefined,
        scentFamily: selectedScentFamily.value || undefined,
        collection: selectedCollection.value || undefined,
        minPrice,
        maxPrice,
        volume: selectedVolume.value ? Number(selectedVolume.value) : undefined,
        inStock: inStockOnly.value ? 'true' : undefined,
        sort: sort.value,
        page: page.value,
        limit: 12
      }
    })
  },
  {
    watch: [
      activeQueryTerm,
      selectedCategory,
      selectedScentFamily,
      selectedCollection,
      selectedPriceRange,
      selectedVolume,
      inStockOnly,
      sort,
      page
    ]
  }
)

const products = computed(() => searchRes.value?.data ?? [])
const meta = computed(() => searchRes.value?.meta ?? { page: 1, limit: 12, total: 0, totalPages: 1 })

const categoryOptions = computed(() =>
  (categoriesRes.value?.data ?? []).map((c) => ({ label: c.name, value: c.slug }))
)
const collectionOptions = computed(() =>
  (collectionsRes.value?.data ?? []).map((c) => ({ label: c.name, value: c.slug }))
)
const scentFamilyOptions = SCENT_FAMILY_OPTIONS

function handleSearchSubmit(queryText: string): void {
  searchInput.value = queryText
  page.value = 1
  suggestions.value = []
  syncQuery()
}

function handleCategoryChange(nextCategory: string): void {
  selectedCategory.value = nextCategory
  page.value = 1
  syncQuery()
}

function handleScentChange(nextScent: string): void {
  selectedScentFamily.value = nextScent
  page.value = 1
  syncQuery()
}

function handleCollectionChange(nextCol: string): void {
  selectedCollection.value = nextCol
  page.value = 1
  syncQuery()
}

function handlePriceRangeChange(nextRange: string): void {
  selectedPriceRange.value = nextRange
  page.value = 1
  syncQuery()
}

function handleVolumeChange(nextVol: string): void {
  selectedVolume.value = nextVol
  page.value = 1
  syncQuery()
}

function handleInStockChange(nextStock: boolean): void {
  inStockOnly.value = nextStock
  page.value = 1
  syncQuery()
}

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

function handleResetFilters(): void {
  selectedCategory.value = ''
  selectedScentFamily.value = ''
  selectedCollection.value = ''
  selectedPriceRange.value = ''
  selectedVolume.value = ''
  inStockOnly.value = false
  sort.value = 'featured'
  page.value = 1
  syncQuery()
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

      <div class="search-page__toolbar">
        <p class="search-page__count">{{ meta.total }} sonuç bulundu</p>

        <div class="search-page__controls">
          <AppButton
            variant="outline"
            size="sm"
            class="search-page__mobile-filter-btn"
            @click="isMobileFilterOpen = true"
          >
            <AppIcon name="menu" :size="16" />
            <span>Filtrele</span>
          </AppButton>

          <label>
            <span class="sr-only">Sıralama</span>
            <select :value="sort" class="search-page__sort" @change="handleSortChange">
              <option value="featured">Öne Çıkanlar</option>
              <option value="newest">En Yeniler</option>
              <option value="price_asc">Fiyat: Artan</option>
              <option value="price_desc">Fiyat: Azalan</option>
              <option value="rating_desc">En Çok Beğenilen</option>
            </select>
          </label>
        </div>
      </div>

      <div class="search-page__layout">
        <div class="search-page__sidebar">
          <FilterSidebar
            :categories="categoryOptions"
            :collections="collectionOptions"
            :scent-families="scentFamilyOptions"
            :selected-category="selectedCategory"
            :selected-collection="selectedCollection"
            :selected-scent-family="selectedScentFamily"
            :selected-price-range="selectedPriceRange"
            :selected-volume="selectedVolume"
            :in-stock-only="inStockOnly"
            @update:selected-category="handleCategoryChange"
            @update:selected-collection="handleCollectionChange"
            @update:selected-scent-family="handleScentChange"
            @update:selected-price-range="handlePriceRangeChange"
            @update:selected-volume="handleVolumeChange"
            @update:in-stock-only="handleInStockChange"
            @reset="handleResetFilters"
          />
        </div>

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
              :columns="3"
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
      </div>
    </div>

    <FilterDrawer :is-open="isMobileFilterOpen" @close="isMobileFilterOpen = false">
      <FilterSidebar
        :categories="categoryOptions"
        :collections="collectionOptions"
        :scent-families="scentFamilyOptions"
        :selected-category="selectedCategory"
        :selected-collection="selectedCollection"
        :selected-scent-family="selectedScentFamily"
        :selected-price-range="selectedPriceRange"
        :selected-volume="selectedVolume"
        :in-stock-only="inStockOnly"
        @update:selected-category="handleCategoryChange"
        @update:selected-collection="handleCollectionChange"
        @update:selected-scent-family="handleScentChange"
        @update:selected-price-range="handlePriceRangeChange"
        @update:selected-volume="handleVolumeChange"
        @update:in-stock-only="handleInStockChange"
        @reset="handleResetFilters"
      />
    </FilterDrawer>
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

.search-page__toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-bottom: var(--space-6);
  padding-bottom: var(--space-3);
  border-bottom: 1px solid var(--color-border);
}

.search-page__count {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}

.search-page__controls {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.search-page__sort {
  height: 38px;
  padding: 0 var(--space-3);
  border: 1px solid var(--color-border-strong);
  background-color: var(--color-bg-surface);
  color: var(--color-text-primary);
  font-size: var(--text-sm);
}

.search-page__layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-8);
}

.search-page__sidebar {
  display: none;
}

@media (min-width: 1024px) {
  .search-page__mobile-filter-btn {
    display: none;
  }

  .search-page__layout {
    grid-template-columns: 260px 1fr;
  }

  .search-page__sidebar {
    display: block;
  }
}
</style>
