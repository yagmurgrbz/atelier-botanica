<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type {
  ApiResponse,
  Category,
  PaginatedResponse,
  Product
} from '~/types'
import { useUiStore } from '~/stores/ui'
import { useCart } from '~/composables/useCart'
import { useFavorites } from '~/composables/useFavorites'
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import ListingToolbar from '~/components/molecules/ListingToolbar.vue'
import FacetDrawer from '~/components/organisms/FacetDrawer.vue'
import { useListingQuery } from '~/composables/useListingQuery'
import ProductGrid from '~/components/organisms/ProductGrid.vue'
import Breadcrumb from '~/components/molecules/Breadcrumb.vue'
import PaginationControls from '~/components/molecules/PaginationControls.vue'
import EmptyState from '~/components/molecules/EmptyState.vue'
import SeoTextBlock from '~/components/organisms/SeoTextBlock.vue'
import { listingSeoText } from '~/utils/listingSeoText'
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

const { selection, sort, page, apiQuery, queryKey, toggle, reset, setSort, setPage } = useListingQuery()
const isMobileFilterOpen = ref(false)
const columns = ref<3 | 4>(3)

watch(
  () => route.params.slug,
  (nextSlug) => {
    if (typeof nextSlug === 'string' && nextSlug.trim().length > 0) {
      slug.value = nextSlug
    }
  }
)

const { data: categoriesRes } = await useAsyncData('all-categories-nav', () =>
  $fetch<ApiResponse<Category[]>>(`${apiBase}/categories`)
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
  () => `category-products-${slug.value}-${queryKey.value}`,
  () =>
    $fetch<PaginatedResponse<Product>>(`${apiBase}/products`, {
      query: { category: slug.value, ...apiQuery.value }
    }),
  { watch: [slug, queryKey] }
)

const products = computed(() => productsRes.value?.data ?? [])
const meta = computed(() => productsRes.value?.meta ?? { page: 1, limit: 21, total: 0, totalPages: 1 })

// Kategori listesi bağlama göre daralır: alt kategoriler, yoksa kardeşler.
const categoryOptions = computed(() => {
  const all = categoriesRes.value?.data ?? []
  const current = all.find((c) => c.slug === slug.value)
  const children = all.filter((c) => c.parentSlug === slug.value)
  const list = children.length > 0 ? children : all.filter((c) => c.parentSlug === current?.parentSlug)
  return list.map((c) => ({ label: `${c.name} (${c.productCount})`, value: c.slug }))
})

function handleCategorySwitch(nextSlug: string): void {
  if (!nextSlug || nextSlug === slug.value) return
  isMobileFilterOpen.value = false
  router.push(`/category/${nextSlug}`)
}

const seoText = computed(() =>
  listingSeoText(category.value?.name ?? 'Ürün', category.value?.description)
)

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
    <div class="container catalog-page">
      <Breadcrumb
        :items="[
          { label: 'Ana Sayfa', to: '/' },
          { label: category?.name ?? 'Kategori' }
        ]"
      />
      <h1 class="sr-only">{{ category?.name }}</h1>

      <ListingToolbar
        :sort="sort"
        :columns="columns"
        show-filter
        @filter="isMobileFilterOpen = true"
        @sort="setSort"
        @columns="columns = $event"
      />

      <p class="sr-only" aria-live="polite">{{ meta.total }} ürün listeleniyor</p>
      <p v-if="category?.description" class="catalog-page__intro">{{ category.description }}</p>

      <div v-if="productsError" role="alert">
        <EmptyState title="Ürünler yüklenemedi" description="Katalog sunucusuna bağlanılırken bir hata oluştu.">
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
          <AppButton variant="dark" @click="reset">Filtreleri Temizle</AppButton>
        </template>
      </EmptyState>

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

    <SeoTextBlock :title="seoText.title" :body="seoText.body" />

    <FacetDrawer
      :is-open="isMobileFilterOpen"
      :total="meta.total"
      :groups="meta.facets ?? []"
      :selection="selection"
      :categories="categoryOptions"
      :selected-category="slug"
      :category-name="category?.name"
      @close="isMobileFilterOpen = false"
      @toggle="toggle"
      @category="handleCategorySwitch"
      @reset="reset"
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
