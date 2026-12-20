import { storeToRefs } from 'pinia'
import type { Product } from '~/types'
import { useCartStore } from '~/stores/cart'
import { useUiStore } from '~/stores/ui'

export function useCart() {
  const cartStore = useCartStore()
  const uiStore = useUiStore()
  const {
    items,
    totalCount,
    subtotal,
    isEmpty,
    remainingForFreeShipping,
    shippingCost,
    total
  } = storeToRefs(cartStore)

  function addToCart(product: Product, variantId?: string, quantity = 1): boolean {
    const result = cartStore.addItem(product, variantId, quantity)
    if (!result.ok) {
      uiStore.addToast(result.message ?? 'Ürün sepete eklenemedi.', 'error')
      return false
    }

    const chosenVariant =
      variantId !== undefined
        ? product.variants.find((v) => v.id === variantId)
        : product.variants[0]

    uiStore.addToast(
      `${product.title}${chosenVariant ? ` (${chosenVariant.label})` : ''} sepete eklendi.`,
      'success'
    )
    uiStore.openCart()
    return true
  }

  function updateCartQuantity(productId: string, variantId: string, quantity: number): boolean {
    const result = cartStore.updateQuantity(productId, variantId, quantity)
    if (!result.ok) {
      uiStore.addToast(result.message ?? 'Sepet güncellenemedi.', 'error')
      return false
    }
    return true
  }

  function removeFromCart(productId: string, variantId: string): boolean {
    const result = cartStore.removeItem(productId, variantId)
    if (!result.ok) {
      uiStore.addToast(result.message ?? 'Ürün sepetten çıkarılamadı.', 'error')
      return false
    }
    uiStore.addToast('Ürün sepetten kaldırıldı.', 'info')
    return true
  }

  return {
    items,
    totalCount,
    subtotal,
    isEmpty,
    freeShippingThreshold: cartStore.freeShippingThreshold,
    remainingForFreeShipping,
    shippingCost,
    total,
    hydrateCart: cartStore.hydrateFromStorage,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart: cartStore.clearCart
  }
}
