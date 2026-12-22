<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { Collection, ApiResponse, PaginatedResponse, Product, ProductSortOption } from '~/types'
import { useUiStore } from '~/stores/ui'
import { useCart } from '~/composables/useCart'
import { useFavorites } from '~/composables/useFavorites'
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import CollectionHero from '~/components/organisms/CollectionHero.vue'
import ProductGrid from '~/components/organisms/ProductGrid.vue'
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
  () => `collection-products-${slug.value}-${sort.value}-${page.value}`,
  () =>
    $fetch<PaginatedResponse<Product>>(`${apiBase}/products`, {
      query: {
        collection: slug.value,
        sort: sort.value,
        page: page.value,
        limit: 12
      }
    }),
  { watch: [slug, sort, page] }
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
    <CollectionHero
      v-if="collection"
      :eyebrow="collection.scentProfile"
      :title="collection.name"
      :subtitle="collection.tagline"
      :description="collection.description"
      :image="collection.heroImage"
    />

    <div class="container collection-page">
      <div class="collection-page__bar">
        <Breadcrumb
          :items="[
            { label: 'Ana Sayfa', to: '/' },
            { label: collection?.name ?? 'Koleksiyon' }
          ]"
        />

        <label>
          <span class="sr-only">Sıralama</span>
          <select :value="sort" class="collection-page__sort" @change="handleSortChange">
            <option value="featured">Öne Çıkanlar</option>
            <option value="newest">En Yeniler</option>
            <option value="price_asc">Fiyat: Artan</option>
            <option value="price_desc">Fiyat: Azalan</option>
            <option value="rating_desc">En Çok Beğenilen</option>
          </select>
        </label>
      </div>

      <div v-if="productsError" role="alert">
        <EmptyState
          title="Koleksiyon ürünleri yüklenemedi"
          description="Sunucu ile bağlantı kurulamadı."
        >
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
          :columns="4"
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
  </DefaultPageShell>
</template>

<style scoped>
.collection-page {
  padding-top: var(--space-6);
  padding-bottom: var(--space-12);
}

.collection-page__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-bottom: var(--space-6);
  padding-bottom: var(--space-3);
  border-bottom: 1px solid var(--color-border);
}

.collection-page__sort {
  height: 38px;
  padding: 0 var(--space-3);
  border: 1px solid var(--color-border-strong);
  background-color: var(--color-bg-surface);
  color: var(--color-text-primary);
  font-size: var(--text-sm);
}
</style>
