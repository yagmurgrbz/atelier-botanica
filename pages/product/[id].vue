<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import type { ApiResponse, Product, Review, StoreLocation, Brand, Category } from '~/types'
import { useUiStore } from '~/stores/ui'
import { useCart } from '~/composables/useCart'
import { useFavorites } from '~/composables/useFavorites'
import { useAuth } from '~/composables/useAuth'
import { useFirestoreData } from '~/composables/useFirestoreData'
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import ProductDetailGallery from '~/components/organisms/ProductDetailGallery.vue'
import ProductDetailInfo from '~/components/organisms/ProductDetailInfo.vue'
import FindInStoreModal from '~/components/organisms/FindInStoreModal.vue'
import ProductReviews from '~/components/organisms/ProductReviews.vue'
import ProductCarousel from '~/components/organisms/ProductCarousel.vue'
import Breadcrumb from '~/components/molecules/Breadcrumb.vue'
import type { PaginatedResponse } from '~/types'
import AppSkeleton from '~/components/atoms/AppSkeleton.vue'
import EmptyState from '~/components/molecules/EmptyState.vue'
import AppButton from '~/components/atoms/AppButton.vue'

definePageMeta({
  layout: false
})

const route = useRoute()
const config = useRuntimeConfig()
const apiBase = config.public.apiBaseUrl

const uiStore = useUiStore()
const { addToCart } = useCart()
const { favoriteIds, isFavorite, toggleFavorite } = useFavorites()
const { isAuthenticated } = useAuth()
const { fetchProductReviews, addReview } = useFirestoreData()
const cloudReviews = ref<Review[]>([])
const reviewsLoading = ref(false)
const reviewsError = ref<string | null>(null)
const isStoreModalOpen = ref(false)
const storeModalVariantLabel = ref('')

const productIdOrSlug = ref(String(route.params.id ?? ''))

watch(
  () => route.params.id,
  (nextId) => {
    if (typeof nextId === 'string' && nextId.trim().length > 0) {
      productIdOrSlug.value = nextId
    }
  }
)

const {
  data: productRes,
  pending: productLoading,
  error: productError
} = await useAsyncData(
  () => `product-detail-${productIdOrSlug.value}`,
  () =>
    $fetch<ApiResponse<Product>>(
      `${apiBase}/products/${encodeURIComponent(productIdOrSlug.value)}`
    ),
  { watch: [productIdOrSlug] }
)

if (productError.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Ürün bulunamadı',
    fatal: true
  })
}

const product = computed(() => productRes.value?.data ?? null)

const {
  data: relatedRes,
  pending: relatedLoading,
  error: relatedError,
  refresh: refreshRelated
} = await useAsyncData(
  () => `product-related-${productIdOrSlug.value}`,
  () =>
    $fetch<ApiResponse<Product[]>>(
      `${apiBase}/products/${encodeURIComponent(productIdOrSlug.value)}/related`
    ),
  { watch: [productIdOrSlug] }
)

const relatedProducts = computed(() => relatedRes.value?.data ?? [])

// Aynı koleksiyonun diğer ürünleri "Beraber Alınanlar" şeridini besler.
const { data: togetherRes } = await useAsyncData(
  () => `product-together-${productIdOrSlug.value}`,
  () =>
    $fetch<PaginatedResponse<Product>>(`${apiBase}/products`, {
      query: { collection: product.value?.collectionSlug || undefined, limit: 11 }
    }),
  { watch: [productIdOrSlug] }
)
const boughtTogether = computed(() =>
  (togetherRes.value?.data ?? []).filter((item) => item.id !== product.value?.id).slice(0, 10)
)

const { data: storesRes } = await useAsyncData('pdp-stores-list', () =>
  $fetch<ApiResponse<StoreLocation[]>>(`${apiBase}/stores`)
)
const stores = computed(() => storesRes.value?.data ?? [])

function handleOpenFindInStore(variantLabel: string): void {
  storeModalVariantLabel.value = variantLabel
  isStoreModalOpen.value = true
}

const { data: categoriesRes } = await useAsyncData('pdp-categories', () =>
  $fetch<ApiResponse<Category[]>>(`${apiBase}/categories`)
)
const categoryName = computed(
  () =>
    categoriesRes.value?.data.find((c) => c.slug === product.value?.categorySlug)?.name ??
    product.value?.categorySlug ??
    ''
)

const parentCategory = computed(() => {
  const all = categoriesRes.value?.data ?? []
  const parentSlug = all.find((c) => c.slug === product.value?.categorySlug)?.parentSlug
  return all.find((c) => c.slug === parentSlug) ?? null
})

const { data: brandsRes } = await useAsyncData('pdp-brands', () =>
  $fetch<ApiResponse<Brand[]>>(`${apiBase}/brands`)
)
const brand = computed(
  () => brandsRes.value?.data.find((b) => b.slug === product.value?.brandSlug) ?? null
)

const demoReviews = computed<Review[]>(() => {
  if (!product.value) return []
  return [
    {
      id: `demo-rev-${product.value.id}-1`,
      productId: product.value.id,
      userId: 'demo-1',
      userName: 'Selin K.',
      rating: 5,
      comment: 'Kalıcılığı ve şişe tasarımı beklediğimden çok daha zarif.',
      createdAt: '2026-12-12T10:00:00.000Z',
      isDemo: true
    },
    {
      id: `demo-rev-${product.value.id}-2`,
      productId: product.value.id,
      userId: 'demo-2',
      userName: 'Mert A.',
      rating: 4,
      comment: 'Günlük kullanım için dengeli ve ferah bir koku profili sunuyor.',
      createdAt: '2026-12-05T14:30:00.000Z',
      isDemo: true
    }
  ]
})

const mergedReviews = computed<Review[]>(() => {
  const byId = new Map<string, Review>()
  for (const rev of demoReviews.value) {
    byId.set(rev.id, rev)
  }
  for (const rev of cloudReviews.value) {
    byId.set(rev.id, { ...rev, isDemo: false })
  }
  return Array.from(byId.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )
})

const dynamicReviewCount = computed(() => mergedReviews.value.length)
const dynamicAverageRating = computed(() => {
  if (mergedReviews.value.length === 0) return 0
  const sum = mergedReviews.value.reduce((acc, item) => acc + item.rating, 0)
  return Math.round((sum / mergedReviews.value.length) * 10) / 10
})

async function loadProductReviews(): Promise<void> {
  if (!product.value) return
  reviewsLoading.value = true
  reviewsError.value = null
  try {
    cloudReviews.value = await fetchProductReviews(product.value.id)
  } catch (err) {
    reviewsError.value = err instanceof Error ? err.message : 'Yorumlar yüklenemedi.'
  } finally {
    reviewsLoading.value = false
  }
}

onMounted(loadProductReviews)

async function handleReviewSubmit(payload: { rating: number; comment: string }): Promise<void> {
  if (!product.value) return
  const created = await addReview({
    productId: product.value.id,
    rating: payload.rating,
    comment: payload.comment
  })
  if (created) {
    cloudReviews.value = [created, ...cloudReviews.value]
  }
}

const seoTitle = computed(() =>
  product.value ? `${product.value.title} | Atelier Botanica` : 'Ürün Detayı | Atelier Botanica'
)
const seoDescription = computed(
  () => product.value?.description ?? 'Atelier Botanica imza kokuları ve bakım ürünleri.'
)

useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  ogTitle: seoTitle,
  ogDescription: seoDescription,
  ogType: 'website',
  ogImage: () => product.value?.images?.[0] ?? '/images/products/perfume-1.jpg'
})
</script>

<template>
  <DefaultPageShell>
    <div class="container product-page">
      <div v-if="productLoading" class="product-page__skeleton">
        <AppSkeleton height="420px" />
        <AppSkeleton height="420px" />
      </div>

      <template v-else-if="product">
        <Breadcrumb
          class="product-page__breadcrumb"
          :items="[
            { label: 'Ana Sayfa', to: '/' },
            ...(parentCategory ? [{ label: parentCategory.name, to: `/category/${parentCategory.slug}` }] : []),
            { label: categoryName, to: `/category/${product.categorySlug}` },
            { label: product.title }
          ]"
        />

        <ProductDetailInfo
          :product="product"
          :is-favorite="isFavorite(product.id)"
          :rating="dynamicAverageRating"
          :review-count="dynamicReviewCount"
          @add-to-cart="addToCart($event.product, $event.variantId, $event.quantity)"
          @toggle-favorite="toggleFavorite($event.id, $event.title)"
          @open-find-in-store="handleOpenFindInStore"
        >
          <template #gallery>
            <ProductDetailGallery :images="product.images" :title="product.title" :badge="product.badge" />
          </template>
          <template #reviews>
            <p v-if="brand" class="product-page__brand">
              Marka:
              <NuxtLink :to="`/brands/${brand.slug}`">{{ brand.name }}</NuxtLink>
            </p>
            <div v-if="reviewsError" role="alert">
              <EmptyState title="Ürün yorumları yüklenemedi" :description="reviewsError">
                <template #action>
                  <AppButton variant="outline" @click="loadProductReviews">Tekrar Dene</AppButton>
                </template>
              </EmptyState>
            </div>
            <ProductReviews
              v-else
              :rating="dynamicAverageRating"
              :review-count="dynamicReviewCount"
              :reviews="mergedReviews"
              :can-review="isAuthenticated"
              @submit-review="handleReviewSubmit"
            />
          </template>
        </ProductDetailInfo>

        <FindInStoreModal
          :is-open="isStoreModalOpen"
          :product-title="product.title"
          :variant-label="storeModalVariantLabel"
          :stores="stores"
          @close="isStoreModalOpen = false"
        />
      </template>
    </div>

    <div v-if="product" class="product-page__strips">
      <div v-if="relatedError" role="alert">
        <EmptyState title="Benzer ürünler yüklenemedi" description="Sunucudan öneriler alınırken bir sorun oluştu.">
          <template #action>
            <AppButton variant="outline" @click="refreshRelated()">Tekrar Dene</AppButton>
          </template>
        </EmptyState>
      </div>
      <ProductCarousel
        v-else-if="!relatedLoading && relatedProducts.length"
        title="Benzer Ürünler"
        :products="relatedProducts"
        :favorite-ids="favoriteIds"
        @add-to-cart="addToCart($event)"
        @quick-view="uiStore.openQuickView($event)"
        @toggle-favorite="toggleFavorite($event.id, $event.title)"
      />

      <ProductCarousel
        v-if="product.collectionSlug && boughtTogether.length"
        title="Beraber Alınanlar"
        :products="boughtTogether"
        :favorite-ids="favoriteIds"
        @add-to-cart="addToCart($event)"
        @quick-view="uiStore.openQuickView($event)"
        @toggle-favorite="toggleFavorite($event.id, $event.title)"
      />
    </div>
  </DefaultPageShell>
</template>

<style scoped>
.product-page {
  padding-top: var(--space-6);
}

.product-page__strips {
  padding-bottom: var(--space-12);
}

.product-page__skeleton {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-8);
}

@media (min-width: 1024px) {
  .product-page__skeleton {
    grid-template-columns: 1.05fr 1fr;
  }
}

.product-page__breadcrumb {
  text-transform: uppercase;
}

.product-page__brand {
  margin-bottom: var(--space-4);
}

.product-page__brand a {
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>
