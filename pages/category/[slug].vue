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
import {
  CONCENTRATION_OPTIONS,
  GENDER_OPTIONS,
  LONGEVITY_OPTIONS,
  parsePriceRange,
  SCENT_FAMILY_OPTIONS
} from '~/utils/filterOptions'
import { useUiStore } from '~/stores/ui'
import { useCart } from '~/composables/useCart'
import { useFavorites } from '~/composables/useFavorites'
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import CollectionHero from '~/components/organisms/CollectionHero.vue'
import FilterSidebar from '~/components/organisms/FilterSidebar.vue'
import FilterDrawer from '~/components/organisms/FilterDrawer.vue'
import ProductGrid from '~/components/organisms/ProductGrid.vue'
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

const slug = ref(String(route.params.slug ?? ''))

const validSorts: ProductSortOption[] = [
  'featured',
  'newest',
  'price_asc',
  'price_desc',
  'rating_desc'
]

function readQueryString(val: unknown): string {
  return typeof val === 'string' ? val : ''
}

function readPageNumber(val: unknown): number {
  const num = Number(val)
  return Number.isInteger(num) && num >= 1 ? num : 1
}

function readSortOption(val: unknown): ProductSortOption {
  return typeof val === 'string' && validSorts.includes(val as ProductSortOption)
    ? (val as ProductSortOption)
    : 'featured'
}

const selectedCategory = ref(slug.value)
const selectedScentFamily = ref(readQueryString(route.query.scentFamily))
const selectedCollection = ref(readQueryString(route.query.collection))
const selectedPriceRange = ref(readQueryString(route.query.priceRange))
const selectedVolume = ref(readQueryString(route.query.volume))
const inStockOnly = ref(route.query.inStock === 'true')
const extraKeys = ['gender', 'concentration', 'longevity', 'isNew'] as const
function readExtraFilters(): Record<string, string> {
  return Object.fromEntries(extraKeys.map((key) => [key, readQueryString(route.query[key])]))
}
const extraFilters = ref<Record<string, string>>(readExtraFilters())
const extraFilterKey = computed(() => extraKeys.map((key) => extraFilters.value[key]).join('-'))
const sort = ref<ProductSortOption>(readSortOption(route.query.sort))
const page = ref(readPageNumber(route.query.page))
const isMobileFilterOpen = ref(false)

watch(
  () => route.params.slug,
  (nextSlug) => {
    if (typeof nextSlug === 'string' && nextSlug.trim().length > 0) {
      slug.value = nextSlug
      selectedCategory.value = nextSlug
    }
  }
)

watch(
  () => route.query,
  (q) => {
    selectedScentFamily.value = readQueryString(q.scentFamily)
    selectedCollection.value = readQueryString(q.collection)
    selectedPriceRange.value = readQueryString(q.priceRange)
    selectedVolume.value = readQueryString(q.volume)
    inStockOnly.value = q.inStock === 'true'
    extraFilters.value = readExtraFilters()
    sort.value = readSortOption(q.sort)
    page.value = readPageNumber(q.page)
  }
)

function syncQuery(): void {
  const nextQuery: Record<string, string> = {}
  if (selectedScentFamily.value) nextQuery.scentFamily = selectedScentFamily.value
  if (selectedCollection.value) nextQuery.collection = selectedCollection.value
  if (selectedPriceRange.value) nextQuery.priceRange = selectedPriceRange.value
  if (selectedVolume.value) nextQuery.volume = selectedVolume.value
  if (inStockOnly.value) nextQuery.inStock = 'true'
  for (const key of extraKeys) {
    const value = extraFilters.value[key]
    if (value) nextQuery[key] = value
  }
  if (sort.value !== 'featured') nextQuery.sort = sort.value
  if (page.value > 1) nextQuery.page = String(page.value)

  router.replace({
    path: `/category/${selectedCategory.value || slug.value}`,
    query: nextQuery
  })
}

const { data: categoriesRes } = await useAsyncData('all-categories-nav', () =>
  $fetch<ApiResponse<Category[]>>(`${apiBase}/categories`)
)

const { data: collectionsRes } = await useAsyncData('all-collections-filter', () =>
  $fetch<ApiResponse<Collection[]>>(`${apiBase}/collections`)
)

const { data: categoryRes, error: categoryError } = await useAsyncData(
  () => `category-detail-${slug.value}`,
  () =>
    $fetch<ApiResponse<{ category: Category; products: Product[] }>>(
      `${apiBase}/categories/${encodeURIComponent(slug.value)}`
    ),
  { watch: [slug] }
)

if (categoryError.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Kategori bulunamadı',
    fatal: true
  })
}

const category = computed(() => categoryRes.value?.data.category ?? null)

const {
  data: productsRes,
  pending: productsLoading,
  error: productsError,
  refresh: refreshProducts
} = await useAsyncData(
  () =>
    `category-products-${slug.value}-${selectedScentFamily.value}-${selectedCollection.value}-${selectedPriceRange.value}-${selectedVolume.value}-${inStockOnly.value}-${extraFilterKey.value}-${sort.value}-${page.value}`,
  () => {
    const { minPrice, maxPrice } = parsePriceRange(selectedPriceRange.value)
    return $fetch<PaginatedResponse<Product>>(`${apiBase}/products`, {
      query: {
        category: slug.value,
        scentFamily: selectedScentFamily.value || undefined,
        collection: selectedCollection.value || undefined,
        minPrice,
        maxPrice,
        volume: selectedVolume.value ? Number(selectedVolume.value) : undefined,
        inStock: inStockOnly.value ? 'true' : undefined,
        ...Object.fromEntries(Object.entries(extraFilters.value).filter(([, value]) => value)),
        sort: sort.value,
        page: page.value,
        limit: 12
      }
    })
  },
  {
    watch: [
      slug,
      selectedScentFamily,
      selectedCollection,
      selectedPriceRange,
      selectedVolume,
      inStockOnly,
      extraFilterKey,
      sort,
      page
    ]
  }
)

const products = computed(() => productsRes.value?.data ?? [])
const meta = computed(() => productsRes.value?.meta ?? { page: 1, limit: 12, total: 0, totalPages: 1 })

// Kategori listesi bağlama göre daralır: alt kategoriler, yoksa kardeşler.
const categoryOptions = computed(() => {
  const all = categoriesRes.value?.data ?? []
  const current = all.find((c) => c.slug === slug.value)
  const children = all.filter((c) => c.parentSlug === slug.value)
  const list = children.length > 0 ? children : all.filter((c) => c.parentSlug === current?.parentSlug)
  return list.map((c) => ({ label: `${c.name} (${c.productCount})`, value: c.slug }))
})
const extraGroups = computed(() =>
  [
    { key: 'gender', title: 'Cinsiyet', options: GENDER_OPTIONS },
    { key: 'concentration', title: 'Koku Konsantresi', options: CONCENTRATION_OPTIONS },
    { key: 'longevity', title: 'Kalıcılık', options: LONGEVITY_OPTIONS },
    { key: 'isNew', title: 'Yeni', options: [{ label: 'Yeni Ürünler', value: 'true' }] }
  ].map((group) => ({ ...group, selected: extraFilters.value[group.key] ?? '' }))
)
const collectionOptions = computed(() =>
  (collectionsRes.value?.data ?? []).map((c) => ({ label: c.name, value: c.slug }))
)
const scentFamilyOptions = SCENT_FAMILY_OPTIONS

function handleCategorySwitch(nextSlug: string): void {
  if (!nextSlug || nextSlug === slug.value) return
  router.push(`/category/${nextSlug}`)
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

function handleExtraChange(key: string, value: string): void {
  extraFilters.value = { ...extraFilters.value, [key]: value }
  page.value = 1
  syncQuery()
}

function handleSortChange(event: Event): void {
  const target = event.target as HTMLSelectElement
  sort.value = readSortOption(target.value)
  page.value = 1
  syncQuery()
}

function handlePageChange(nextPage: number): void {
  page.value = nextPage
  syncQuery()
}

function handleResetFilters(): void {
  selectedScentFamily.value = ''
  selectedCollection.value = ''
  selectedPriceRange.value = ''
  selectedVolume.value = ''
  inStockOnly.value = false
  extraFilters.value = {}
  sort.value = 'featured'
  page.value = 1
  syncQuery()
}

const seoTitle = computed(() =>
  category.value ? `${category.value.name} | Atelier Botanica` : 'Kategori | Atelier Botanica'
)
const seoDescription = computed(
  () =>
    category.value?.description ??
    'Atelier Botanica özel koku ve bakım kategorilerini keşfedin.'
)

useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  ogTitle: seoTitle,
  ogDescription: seoDescription,
  ogType: 'website',
  ogImage: () => category.value?.image ?? '/images/banners/hero-1.jpg'
})
</script>

<template>
  <DefaultPageShell>
    <CollectionHero
      v-if="category"
      eyebrow="Kategori"
      :title="category.name"
      :description="category.description"
    />

    <div class="container catalog-page">
      <Breadcrumb
        :items="[
          { label: 'Ana Sayfa', to: '/' },
          { label: category?.name ?? 'Kategori' }
        ]"
      />

      <div class="catalog-page__toolbar">
        <p class="catalog-page__count">{{ meta.total }} ürün listeleniyor</p>

        <div class="catalog-page__controls">
          <AppButton
            variant="outline"
            size="sm"
            class="catalog-page__mobile-filter-btn"
            @click="isMobileFilterOpen = true"
          >
            <AppIcon name="menu" :size="16" />
            <span>Filtrele</span>
          </AppButton>

          <label class="catalog-page__sort-label">
            <span class="sr-only">Sıralama</span>
            <select :value="sort" class="catalog-page__sort" @change="handleSortChange">
              <option value="featured">Öne Çıkanlar</option>
              <option value="newest">En Yeniler</option>
              <option value="price_asc">Fiyat: Artan</option>
              <option value="price_desc">Fiyat: Azalan</option>
              <option value="rating_desc">En Çok Beğenilen</option>
            </select>
          </label>
        </div>
      </div>

      <div class="catalog-page__layout">
        <div class="catalog-page__sidebar">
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
            :extra-groups="extraGroups"
            @update:selected-category="handleCategorySwitch"
            @update:selected-collection="handleCollectionChange"
            @update:selected-scent-family="handleScentChange"
            @update:selected-price-range="handlePriceRangeChange"
            @update:selected-volume="handleVolumeChange"
            @update:in-stock-only="handleInStockChange"
            @update:extra="handleExtraChange"
            @reset="handleResetFilters"
          />
        </div>

        <div class="catalog-page__main">
          <div v-if="productsError" role="alert">
            <EmptyState
              title="Ürünler yüklenemedi"
              description="Katalog sunucusuna bağlanılırken bir hata oluştu."
            >
              <template #action>
                <AppButton variant="outline" @click="refreshProducts()">Tekrar Dene</AppButton>
              </template>
            </EmptyState>
          </div>

          <EmptyState
            v-else-if="!productsLoading && products.length === 0"
            title="Filtrelere uygun ürün bulunamadı"
            description="Seçili filtreleri temizleyerek tüm ürünleri görüntüleyebilirsiniz."
          >
            <template #action>
              <AppButton variant="dark" @click="handleResetFilters">Filtreleri Temizle</AppButton>
            </template>
          </EmptyState>

          <template v-else>
            <ProductGrid
              :products="products"
              :loading="productsLoading"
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
        :extra-groups="extraGroups"
        @update:selected-category="handleCategorySwitch"
        @update:selected-collection="handleCollectionChange"
        @update:selected-scent-family="handleScentChange"
        @update:selected-price-range="handlePriceRangeChange"
        @update:selected-volume="handleVolumeChange"
        @update:in-stock-only="handleInStockChange"
        @update:extra="handleExtraChange"
        @reset="handleResetFilters"
      />
    </FilterDrawer>
  </DefaultPageShell>
</template>

<style scoped>
.catalog-page {
  padding-top: var(--space-6);
  padding-bottom: var(--space-12);
}

.catalog-page__toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin: var(--space-4) 0 var(--space-6);
  padding-bottom: var(--space-3);
  border-bottom: 1px solid var(--color-border);
}

.catalog-page__count {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}

.catalog-page__controls {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.catalog-page__sort {
  height: 36px;
  line-height: 1.2;
  padding: 0 var(--space-3);
  border: 1px solid var(--color-border-strong);
  background-color: var(--color-bg-surface);
  color: var(--color-text-primary);
  font-size: var(--text-sm);
}

.catalog-page__layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-8);
}

.catalog-page__sidebar {
  display: none;
}

@media (min-width: 1024px) {
  .catalog-page__mobile-filter-btn {
    display: none;
  }

  .catalog-page__layout {
    grid-template-columns: 260px 1fr;
  }

  .catalog-page__sidebar {
    display: block;
  }
}
</style>
