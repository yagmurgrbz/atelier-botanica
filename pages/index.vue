<script setup lang="ts">
import { computed, ref } from 'vue'
import type { ApiResponse, Banner, CartItem, Product } from '~/types'
import AppButton from '~/components/atoms/AppButton.vue'
import Breadcrumb from '~/components/molecules/Breadcrumb.vue'
import PaginationControls from '~/components/molecules/PaginationControls.vue'
import AppHeader from '~/components/organisms/AppHeader.vue'
import AppFooter from '~/components/organisms/AppFooter.vue'
import HeroCarousel from '~/components/organisms/HeroCarousel.vue'
import ProductGrid from '~/components/organisms/ProductGrid.vue'
import MiniCartDrawer from '~/components/organisms/MiniCartDrawer.vue'
import MobileMenuDrawer from '~/components/organisms/MobileMenuDrawer.vue'
import QuickViewModal from '~/components/organisms/QuickViewModal.vue'
import FilterDrawer from '~/components/organisms/FilterDrawer.vue'
import FilterSidebar from '~/components/organisms/FilterSidebar.vue'
import AuthModal from '~/components/organisms/AuthModal.vue'
import AddressModal from '~/components/organisms/AddressModal.vue'
import ToastContainer, { type ToastMessage } from '~/components/organisms/ToastContainer.vue'

definePageMeta({
  layout: false
})

useSeoMeta({
  title: 'Atelier Botanica | Koku Sanatı ve Eczacılık Mirası',
  description: 'Atelier Rebul konseptli Nuxt 3 + Atomic Design ön yüz klonu (Faz 3 UI Önizleme).'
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
const products = computed(() => productsRes.value?.data ?? [])

// Faz 3 UI Önizleme için yerel etkileşimli durum (Pinia & Firebase Faz 4-5'te bağlanacaktır)
const cartItems = ref<CartItem[]>([])
const favoriteIds = ref<string[]>([])
const isCartOpen = ref(false)
const isMobileMenuOpen = ref(false)
const isFilterOpen = ref(false)
const isAuthOpen = ref(false)
const isAddressOpen = ref(false)
const quickViewProduct = ref<Product | null>(null)
const toasts = ref<ToastMessage[]>([])

const selectedCategory = ref('')
const selectedScentFamily = ref('')
const demoPage = ref(1)

const filteredProducts = computed(() =>
  products.value.filter((p) => {
    if (selectedCategory.value && p.categorySlug !== selectedCategory.value) return false
    if (selectedScentFamily.value && p.scentFamily !== selectedScentFamily.value) return false
    return true
  })
)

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
      image: product.images[0] ?? '/images/placeholders/product-1.svg',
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
  if (target) {
    target.quantity = payload.quantity
  }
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
        @search="pushToast(`Arama sorgusu: '${$event}' (Arama sayfası Faz 4'te eklenecek)`, 'info')"
      />
    </template>

    <HeroCarousel :banners="banners" />

    <section class="container home-section">
      <div class="home-section__top">
        <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Öne Çıkan Koleksiyonlar' }]" />
        <AppButton variant="outline" size="sm" @click="isFilterOpen = true">
          Filtre Paneli (Drawer)
        </AppButton>
      </div>

      <div class="home-section__header">
        <h2 class="home-section__title">Öne Çıkan Seçki</h2>
        <p class="home-section__subtitle">
          Express Katalog API üzerinden gelen ürünlerle Atomic Design bileşen önizlemesi.
        </p>
      </div>

      <ProductGrid
        :products="filteredProducts"
        :loading="productsLoading"
        :columns="4"
        :favorite-ids="favoriteIds"
        @add-to-cart="addToCart($event)"
        @quick-view="quickViewProduct = $event"
        @toggle-favorite="toggleFavorite($event)"
      />

      <div class="home-section__pagination">
        <PaginationControls :page="demoPage" :total-pages="3" @change="demoPage = $event" />
      </div>
    </section>

    <section class="preview-bar">
      <div class="container preview-bar__inner">
        <div>
          <h2 class="preview-bar__title">Faz 3 — Modal & Drawer Bileşen Test Alanı</h2>
          <p class="preview-bar__desc">
            Aşağıdaki butonlarla çekmece ve modal pencereleri, Escape kapatma ve form doğrulamayı test edebilirsiniz.
          </p>
        </div>
        <div class="preview-bar__actions">
          <AppButton variant="outline" size="sm" @click="isCartOpen = true">Mini Sepet Drawer</AppButton>
          <AppButton variant="outline" size="sm" @click="isFilterOpen = true">Filtre Drawer</AppButton>
          <AppButton variant="outline" size="sm" @click="isAuthOpen = true">Giriş Modalı</AppButton>
          <AppButton variant="outline" size="sm" @click="isAddressOpen = true">Adres Modalı</AppButton>
          <AppButton
            variant="dark"
            size="sm"
            @click="pushToast('Örnek bildirim (Toast) test edildi.', 'success')"
          >
            Toast Göster
          </AppButton>
        </div>
      </div>
    </section>

    <template #footer>
      <AppFooter @subscribe="pushToast(`${$event} bültene kaydedildi (örnek).`)" />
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

    <FilterDrawer :is-open="isFilterOpen" @close="isFilterOpen = false">
      <FilterSidebar
        v-model:selected-category="selectedCategory"
        v-model:selected-scent-family="selectedScentFamily"
        :categories="[
          { label: 'Parfüm', value: 'parfum' },
          { label: 'Kolonya', value: 'kolonya' },
          { label: 'Ev Kokuları', value: 'ev-kokulari' },
          { label: 'Mumlar', value: 'mumlar' }
        ]"
        :scent-families="[
          { label: 'Oryantal', value: 'Oryantal' },
          { label: 'Çiçeksi', value: 'Çiçeksi' },
          { label: 'Turunçgil', value: 'Turunçgil' },
          { label: 'Odunsu', value: 'Odunsu' }
        ]"
        @reset="selectedCategory = ''; selectedScentFamily = ''"
      />
    </FilterDrawer>

    <AuthModal
      :is-open="isAuthOpen"
      @close="isAuthOpen = false"
      @submit="pushToast(`${$event.email} için form doğrulandı (Firebase Faz 5’te bağlanacak).`, 'info'); isAuthOpen = false"
    />

    <AddressModal
      :is-open="isAddressOpen"
      @close="isAddressOpen = false"
      @save="pushToast(`'${$event.title}' adresi doğrulandı (Firestore Faz 5’te bağlanacak).`); isAddressOpen = false"
    />

    <ToastContainer
      :toasts="toasts"
      @dismiss="toasts = toasts.filter((t) => t.id !== $event)"
    />
  </NuxtLayout>
</template>

<style scoped>
.home-section {
  padding-top: var(--space-10);
  padding-bottom: var(--space-12);
}

.home-section__top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  margin-bottom: var(--space-6);
}

.home-section__header {
  text-align: center;
  margin-bottom: var(--space-8);
}

.home-section__title {
  font-size: var(--text-2xl);
  margin-bottom: var(--space-2);
}

@media (min-width: 1024px) {
  .home-section__title {
    font-size: var(--text-3xl);
  }
}

.home-section__subtitle {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}

.home-section__pagination {
  margin-top: var(--space-8);
  display: flex;
  justify-content: center;
}

.preview-bar {
  background-color: var(--color-bg-subtle);
  border-top: 1px solid var(--color-border);
  padding: var(--space-8) 0;
}

.preview-bar__inner {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.preview-bar__title {
  font-size: var(--text-xl);
  margin-bottom: 4px;
}

.preview-bar__desc {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}

.preview-bar__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}
</style>
