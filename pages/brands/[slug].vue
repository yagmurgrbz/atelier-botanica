<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import type { ApiResponse, Brand, PaginatedResponse, Product, ProductSortOption } from '~/types'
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

// Nuxt'ın useRoute'u (otomatik içe aktarılır) adresi sayfaya sabitler; ayrılan sayfa yeni adrese istek atmaz.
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
  router.replace({ path: `/brands/${slug.value}`, query: nextQuery })
}

const { data: brandRes, error: brandError } = await useAsyncData(
  () => `brand-detail-${slug.value}`,
  () =>
    $fetch<ApiResponse<{ brand: Brand; products: Product[] }>>(
      `${apiBase}/brands/${encodeURIComponent(slug.value)}`
    ),
  { watch: [slug] }
)

if (brandError.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Marka bulunamadı',
    fatal: true
  })
}

const brand = computed(() => brandRes.value?.data.brand ?? null)

const {
  data: productsRes,
  pending: productsLoading,
  error: productsError,
  refresh: refreshProducts
} = await useAsyncData(
  () => `brand-products-${slug.value}-${sort.value}-${page.value}`,
  () =>
    $fetch<PaginatedResponse<Product>>(`${apiBase}/products`, {
      query: {
        brand: slug.value,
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
  brand.value ? `${brand.value.name} | Atelier Botanica` : 'Marka | Atelier Botanica'
)
const seoDescription = computed(
  () => brand.value?.description ?? 'Atelier Botanica parfüm evleri ve alt serileri.'
)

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
    <CollectionHero
      v-if="brand"
      :eyebrow="brand.originCountry"
      :title="brand.name"
      :description="brand.description"
    />

    <div class="container brand-page">
      <div class="brand-page__bar">
        <Breadcrumb
          :items="[
            { label: 'Ana Sayfa', to: '/' },
            { label: brand?.name ?? 'Marka' }
          ]"
        />

        <label>
          <span class="sr-only">Sıralama</span>
          <select :value="sort" class="brand-page__sort" @change="handleSortChange">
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
          title="Marka ürünleri yüklenemedi"
          description="Sunucu ile bağlantı kurulamadı."
        >
          <template #action>
            <AppButton variant="outline" @click="refreshProducts()">Tekrar Dene</AppButton>
          </template>
        </EmptyState>
      </div>

      <EmptyState
        v-else-if="!productsLoading && products.length === 0"
        title="Bu markaya ait ürün bulunamadı"
        description="Diğer marka ve koleksiyonlarımızı inceleyebilirsiniz."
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
.brand-page {
  padding-top: var(--space-6);
  padding-bottom: var(--space-12);
}

.brand-page__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-bottom: var(--space-6);
  padding-bottom: var(--space-3);
  border-bottom: 1px solid var(--color-border);
}

.brand-page__sort {
  height: 38px;
  padding: 0 var(--space-3);
  border: 1px solid var(--color-border-strong);
  background-color: var(--color-bg-surface);
  color: var(--color-text-primary);
  font-size: var(--text-sm);
}
</style>
