<script setup lang="ts">
import { computed, ref } from 'vue'
import type { ApiResponse, Banner, CartItem, Product } from '~/types'
import AppHeader from '~/components/organisms/AppHeader.vue'
import AppFooter from '~/components/organisms/AppFooter.vue'
import HeroCarousel from '~/components/organisms/HeroCarousel.vue'
import EditorialBannerSlider from '~/components/organisms/EditorialBannerSlider.vue'
import EditorialSplitSection from '~/components/organisms/EditorialSplitSection.vue'
import ProductGrid from '~/components/organisms/ProductGrid.vue'
import ArtisanalShowcase from '~/components/organisms/ArtisanalShowcase.vue'
import SeoTextBlock from '~/components/organisms/SeoTextBlock.vue'
import MiniCartDrawer from '~/components/organisms/MiniCartDrawer.vue'
import MobileMenuDrawer from '~/components/organisms/MobileMenuDrawer.vue'
import QuickViewModal from '~/components/organisms/QuickViewModal.vue'
import AuthModal from '~/components/organisms/AuthModal.vue'
import ToastContainer, { type ToastMessage } from '~/components/organisms/ToastContainer.vue'

definePageMeta({
  layout: false
})

useSeoMeta({
  title: 'Atelier Botanica | Parfüm, Kolonya, Ev Kokuları ve Kişisel Bakım',
  description: '1895 eczacılık mirası ile imza parfümler, kolonyalar, mumlar ve ev kokuları.'
})

const config = useRuntimeConfig()
const apiBase = config.public.apiBaseUrl

const { data: bannersRes } = await useAsyncData('home-banners', () =>
  $fetch<ApiResponse<Banner[]>>(`${apiBase}/banners`).catch(() => ({ success: false, data: [] as Banner[] }))
)

const { data: productsRes, pending: productsLoading } = await useAsyncData('home-featured', () =>
  $fetch<ApiResponse<Product[]>>(`${apiBase}/products/featured`).catch(() => ({
    success: false,
    data: [] as Product[]
  }))
)

const banners = computed(() => bannersRes.value?.data ?? [])
const allFeatured = computed(() => productsRes.value?.data ?? [])

type RecoTab = 'bestsellers' | 'newest' | 'gifts'
const activeTab = ref<RecoTab>('bestsellers')

const tabProducts = computed(() => {
  if (activeTab.value === 'newest') {
    return allFeatured.value.slice(2, 6)
  }
  if (activeTab.value === 'gifts') {
    return allFeatured.value.slice(4, 8)
  }
  return allFeatured.value.slice(0, 4)
})

const editorialSlides = [
  {
    id: 'ed-1',
    title: 'Baharatlı Amber Koleksiyonu',
    description: 'Tarçın, safran ve sıcak amber notalarıyla yaşam alanlarınıza sofistike bir kış atmosferi taşıyın.',
    lifestyleImage: '/images/banners/hero-2.jpg',
    productImage: '/images/products/candle-1.jpg',
    to: '/category/mumlar'
  },
  {
    id: 'ed-2',
    title: '1895 İmza Özleri',
    description: 'Asırlık eczacılık formüllerinden ilham alan yüksek konsantrasyonlu parfüm seçkisi.',
    lifestyleImage: '/images/banners/hero-1.jpg',
    productImage: '/images/products/perfume-1.jpg',
    to: '/collections/1895'
  }
]

const cartItems = ref<CartItem[]>([])
const favoriteIds = ref<string[]>([])
const isCartOpen = ref(false)
const isMobileMenuOpen = ref(false)
const isAuthOpen = ref(false)
const quickViewProduct = ref<Product | null>(null)
const toasts = ref<ToastMessage[]>([])

const cartCount = computed(() => cartItems.value.reduce((sum, i) => sum + i.quantity, 0))

function pushToast(text: string, type: ToastMessage['type'] = 'success'): void {
  const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
  toasts.value.push({ id, type, text })
  setTimeout(() => {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }, 3500)
}

function addToCart(product: Product, variantId?: string): void {
  const variant = variantId
    ? product.variants.find((v) => v.id === variantId) ?? product.variants[0]
    : product.variants[0]
  if (!variant) return

  const existing = cartItems.value.find(
    (item) => item.productId === product.id && item.variantId === variant.id
  )
  if (existing) {
    existing.quantity += 1
  } else {
    cartItems.value.push({
      productId: product.id,
      variantId: variant.id,
      title: product.title,
      variantLabel: variant.label,
      price: variant.price,
      quantity: 1,
      image: product.images[0] ?? '/images/products/perfume-1.jpg',
      slug: product.slug
    })
  }
  pushToast(`"${product.title}" sepete eklendi.`)
  isCartOpen.value = true
}

function updateCartQuantity(payload: { productId: string; variantId: string; quantity: number }): void {
  const target = cartItems.value.find(
    (item) => item.productId === payload.productId && item.variantId === payload.variantId
  )
  if (target) target.quantity = payload.quantity
}

function removeFromCart(payload: { productId: string; variantId: string }): void {
  cartItems.value = cartItems.value.filter(
    (item) => !(item.productId === payload.productId && item.variantId === payload.variantId)
  )
}

function toggleFavorite(product: Product): void {
  if (favoriteIds.value.includes(product.id)) {
    favoriteIds.value = favoriteIds.value.filter((id) => id !== product.id)
    pushToast('Ürün favorilerden çıkarıldı.', 'info')
  } else {
    favoriteIds.value.push(product.id)
    pushToast('Ürün favorilere eklendi.')
  }
}
</script>

<template>
  <NuxtLayout name="default">
    <template #header>
      <AppHeader
        :cart-count="cartCount"
        :favorite-count="favoriteIds.length"
        @open-cart="isCartOpen = true"
        @open-mobile-menu="isMobileMenuOpen = true"
        @open-auth="isAuthOpen = true"
        @search="pushToast(`Arama: '${$event}'`, 'info')"
      />
    </template>

    <HeroCarousel :banners="banners" />

    <EditorialBannerSlider :slides="editorialSlides" />

    <EditorialSplitSection
      title="Hediye Sanatı"
      description="Sevdikleriniz için özenle hazırlanmış, imza kokularla dolu özel tasarım hediye kutularını keşfedin."
      image="/images/banners/hero-1.jpg"
      cta-label="Keşfet"
      cta-link="/category/hediye-setleri"
    />

    <EditorialSplitSection
      title="Aynı Gün Teslimat"
      description="İstanbul içi seçili siparişlerinizde aynı gün kurye teslimatı ile kokularınız aynı gün kapınızda."
      image="/images/banners/hero-2.jpg"
      cta-label="Keşfet"
      cta-link="/collections/istanbul"
      reverse
    />

    <section class="container home-reco" aria-label="Öne Çıkan Ürünler">
      <div class="home-reco__head">
        <h2 class="home-reco__title">Sezon Seçkisi</h2>
        <div class="home-reco__tabs" role="tablist" aria-label="Ürün Kategorileri">
          <button
            type="button"
            role="tab"
            :aria-selected="activeTab === 'bestsellers'"
            class="home-reco__tab"
            :class="{ 'is-active': activeTab === 'bestsellers' }"
            @click="activeTab = 'bestsellers'"
          >
            Çok satanlar
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="activeTab === 'newest'"
            class="home-reco__tab"
            :class="{ 'is-active': activeTab === 'newest' }"
            @click="activeTab = 'newest'"
          >
            Yeni gelenler
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="activeTab === 'gifts'"
            class="home-reco__tab"
            :class="{ 'is-active': activeTab === 'gifts' }"
            @click="activeTab = 'gifts'"
          >
            Hediye setleri
          </button>
        </div>
      </div>

      <ProductGrid
        :products="tabProducts"
        :loading="productsLoading"
        :columns="4"
        :favorite-ids="favoriteIds"
        @add-to-cart="addToCart($event)"
        @quick-view="quickViewProduct = $event"
        @toggle-favorite="toggleFavorite($event)"
      />

      <div class="home-reco__more">
        <NuxtLink to="/category/parfum" class="home-reco__more-link">Tümünü Gör</NuxtLink>
      </div>
    </section>

    <ArtisanalShowcase />

    <SeoTextBlock />

    <template #footer>
      <AppFooter @subscribe="pushToast(`${$event} bültene kaydedildi.`)" />
    </template>

    <MiniCartDrawer
      :is-open="isCartOpen"
      :items="cartItems"
      @close="isCartOpen = false"
      @update-quantity="updateCartQuantity"
      @remove="removeFromCart"
      @go-to-cart="pushToast('Sepet sayfası Faz 5’te eklenecek.', 'info')"
      @checkout="pushToast('Ödeme akışı Faz 5’te eklenecek.', 'info')"
    />

    <MobileMenuDrawer
      :is-open="isMobileMenuOpen"
      @close="isMobileMenuOpen = false"
      @open-auth="isAuthOpen = true"
    />

    <QuickViewModal
      :product="quickViewProduct"
      @close="quickViewProduct = null"
      @add-to-cart="addToCart($event.product, $event.variantId); quickViewProduct = null"
    />

    <AuthModal
      :is-open="isAuthOpen"
      @close="isAuthOpen = false"
      @submit="pushToast(`${$event.email} için form doğrulandı.`, 'info'); isAuthOpen = false"
    />

    <ToastContainer
      :toasts="toasts"
      @dismiss="toasts = toasts.filter((t) => t.id !== $event)"
    />
  </NuxtLayout>
</template>

<style scoped>
.home-reco {
  margin-top: 48px;
  margin-bottom: 48px;
}

.home-reco__head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-4);
  border-bottom: 1px solid #e9e6e2;
  padding-bottom: 12px;
  margin-bottom: 28px;
}

.home-reco__title {
  font-size: 28px;
  color: var(--color-text-primary);
}

@media (min-width: 1024px) {
  .home-reco__title {
    font-size: 40px;
  }
}

.home-reco__tabs {
  display: flex;
  gap: var(--space-6);
}

.home-reco__tab {
  border: 0;
  background: transparent;
  padding: 6px 0;
  font-size: 14px;
  color: var(--color-text-muted);
  cursor: pointer;
  border-bottom: 2px solid transparent;
  transition: color var(--transition-fast), border-color var(--transition-fast);
}

.home-reco__tab.is-active {
  color: var(--color-text-primary);
  font-weight: 500;
  border-bottom-color: var(--color-text-primary);
}

.home-reco__more {
  margin-top: 28px;
  text-align: center;
}

.home-reco__more-link {
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  text-decoration: underline;
  color: var(--color-text-primary);
}
</style>
