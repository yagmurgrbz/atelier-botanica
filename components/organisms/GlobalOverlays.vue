<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useUiStore } from '~/stores/ui'
import { useCart } from '~/composables/useCart'
import { useFavorites } from '~/composables/useFavorites'
import { useAuth } from '~/composables/useAuth'
import MiniCartDrawer from './MiniCartDrawer.vue'
import MobileMenuDrawer from './MobileMenuDrawer.vue'
import QuickViewModal from './QuickViewModal.vue'
import AuthModal from './AuthModal.vue'
import ToastContainer from './ToastContainer.vue'

const router = useRouter()
const uiStore = useUiStore()
const {
  isCartOpen,
  isMobileMenuOpen,
  isAuthModalOpen,
  quickViewProduct,
  toasts
} = storeToRefs(uiStore)

const {
  items,
  freeShippingThreshold,
  hydrateCart,
  addToCart,
  updateCartQuantity,
  removeFromCart
} = useCart()
const { hydrateFavorites } = useFavorites()
const { login } = useAuth()

onMounted(() => {
  hydrateCart()
  hydrateFavorites()
})

function handleGoToCart(): void {
  uiStore.closeCart()
  router.push('/cart')
}

function handleCheckout(): void {
  uiStore.closeCart()
  router.push('/checkout')
}

function handleQuickViewAdd(payload: {
  product: NonNullable<typeof quickViewProduct.value>
  variantId: string
}): void {
  const added = addToCart(payload.product, payload.variantId, 1)
  if (added) {
    uiStore.closeQuickView()
  }
}

async function handleAuthSubmit(payload: { email: string; password: string }): Promise<void> {
  const ok = await login(payload.email, payload.password)
  if (ok) {
    uiStore.closeAuthModal()
  }
}
</script>

<template>
  <MiniCartDrawer
    :is-open="isCartOpen"
    :items="items"
    :free-shipping-threshold="freeShippingThreshold"
    @close="uiStore.closeCart()"
    @update-quantity="updateCartQuantity($event.productId, $event.variantId, $event.quantity)"
    @remove="removeFromCart($event.productId, $event.variantId)"
    @go-to-cart="handleGoToCart"
    @checkout="handleCheckout"
  />

  <MobileMenuDrawer
    :is-open="isMobileMenuOpen"
    @close="uiStore.closeMobileMenu()"
    @open-auth="uiStore.openAuthModal()"
  />

  <QuickViewModal
    :product="quickViewProduct"
    @close="uiStore.closeQuickView()"
    @add-to-cart="handleQuickViewAdd"
  />

  <AuthModal
    :is-open="isAuthModalOpen"
    @close="uiStore.closeAuthModal()"
    @submit="handleAuthSubmit"
  />

  <ToastContainer :toasts="toasts" @dismiss="uiStore.removeToast($event)" />
</template>
