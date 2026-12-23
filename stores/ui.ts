import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Product } from '~/types'

export type ToastType = 'success' | 'error' | 'info' | 'warning'

export interface ToastItem {
  id: string
  type: ToastType
  text: string
}

export const useUiStore = defineStore('ui', () => {
  const isCartOpen = ref(false)
  const isMobileMenuOpen = ref(false)
  const isFilterDrawerOpen = ref(false)
  const isAuthModalOpen = ref(false)
  const isAddressModalOpen = ref(false)
  const quickViewProduct = ref<Product | null>(null)
  const toasts = ref<ToastItem[]>([])
  /** Onay bekleyen sepetten çıkarma isteği. */
  const pendingRemoval = ref<{ productId: string; variantId: string } | null>(null)

  function openCart(): void {
    isCartOpen.value = true
  }

  function closeCart(): void {
    isCartOpen.value = false
  }

  function openMobileMenu(): void {
    isMobileMenuOpen.value = true
  }

  function closeMobileMenu(): void {
    isMobileMenuOpen.value = false
  }

  function openFilterDrawer(): void {
    isFilterDrawerOpen.value = true
  }

  function closeFilterDrawer(): void {
    isFilterDrawerOpen.value = false
  }

  function openAuthModal(): void {
    isAuthModalOpen.value = true
  }

  function closeAuthModal(): void {
    isAuthModalOpen.value = false
  }

  function openAddressModal(): void {
    isAddressModalOpen.value = true
  }

  function closeAddressModal(): void {
    isAddressModalOpen.value = false
  }

  function openQuickView(product: Product): void {
    quickViewProduct.value = product
  }

  function closeQuickView(): void {
    quickViewProduct.value = null
  }

  function addToast(text: string, type: ToastType = 'success', durationMs = 3500): string {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    toasts.value.push({ id, type, text })
    if (import.meta.client && durationMs > 0) {
      setTimeout(() => {
        removeToast(id)
      }, durationMs)
    }
    return id
  }

  function removeToast(id: string): void {
    toasts.value = toasts.value.filter((item) => item.id !== id)
  }

  function closeAllOverlays(): void {
    isCartOpen.value = false
    isMobileMenuOpen.value = false
    isFilterDrawerOpen.value = false
    isAuthModalOpen.value = false
    isAddressModalOpen.value = false
    quickViewProduct.value = null
  }

  return {
    isCartOpen,
    isMobileMenuOpen,
    isFilterDrawerOpen,
    isAuthModalOpen,
    isAddressModalOpen,
    quickViewProduct,
    toasts,
    pendingRemoval,
    openCart,
    closeCart,
    openMobileMenu,
    closeMobileMenu,
    openFilterDrawer,
    closeFilterDrawer,
    openAuthModal,
    closeAuthModal,
    openAddressModal,
    closeAddressModal,
    openQuickView,
    closeQuickView,
    addToast,
    removeToast,
    closeAllOverlays
  }
})
