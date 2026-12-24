<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import type { Collection, ApiResponse, PaginatedResponse, Product, ProductSortOption } from '~/types'
import { useUiStore } from '~/stores/ui'
import { useCart } from '~/composables/useCart'
import { useFavorites } from '~/composables/useFavorites'
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import ListingToolbar from '~/components/molecules/ListingToolbar.vue'
import ProductGrid from '~/components/organisms/ProductGrid.vue'
import FacetDrawer from '~/components/organisms/FacetDrawer.vue'
import { useListingQuery } from '~/composables/useListingQuery'
import Breadcrumb from '~/components/molecules/Breadcrumb.vue'
import PaginationControls from '~/components/molecules/PaginationControls.vue'
import EmptyState from '~/components/molecules/EmptyState.vue'
import SeoTextBlock from '~/components/organisms/SeoTextBlock.vue'
import { listingSeoText } from '~/utils/listingSeoText'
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

const columns = ref<3 | 4>(3)
const isFilterOpen = ref(false)
const { selection, sort, page, apiQuery, queryKey, toggle, reset, setSort, setPage } = useListingQuery()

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
  () => `collection-products-${slug.value}-${queryKey.value}`,
  () =>
    $fetch<PaginatedResponse<Product>>(`${apiBase}/products`, {
      query: { ...apiQuery.value, collection: slug.value }
    }),
  { watch: [slug, queryKey] }
)

const products = computed(() => productsRes.value?.data ?? [])
const meta = computed(() => productsRes.value?.meta ?? { page: 1, limit: 21, total: 0, totalPages: 1 })

const seoText = computed(() =>
  listingSeoText(collection.value?.name ?? 'Ürün', collection.value?.description)
)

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
        @sort="setSort"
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
          @change="setPage"
        />
      </template>
    </div>

    <SeoTextBlock :title="seoText.title" :body="seoText.body" />

    <FacetDrawer
      :is-open="isFilterOpen"
      :total="meta.total"
      :groups="meta.facets ?? []"
      :selection="selection"
      :hidden-keys="['collection']"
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

.catalog-page__intro {
  margin: 0 0 var(--space-8);
  font-size: var(--text-base);
  line-height: 1.6;
}
</style>
