import { getDefaultVariant } from '~/utils/productVariant'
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
    couponCode,
    giftWrap,
    giftNote,
    discountAmount,
    giftWrapCost,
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
        : getDefaultVariant(product)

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

  function applyCoupon(code: string): boolean {
    const res = cartStore.applyCoupon(code)
    uiStore.addToast(res.message, res.ok ? 'success' : 'error')
    return res.ok
  }

  function removeCoupon(): void {
    cartStore.removeCoupon()
    uiStore.addToast('Kupon kodu kaldırıldı.', 'info')
  }

  return {
    items,
    totalCount,
    subtotal,
    couponCode,
    giftWrap,
    giftNote,
    discountAmount,
    giftWrapCost,
    isEmpty,
    freeShippingThreshold: cartStore.freeShippingThreshold,
    remainingForFreeShipping,
    shippingCost,
    total,
    hydrateCart: cartStore.hydrateFromStorage,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    applyCoupon,
    removeCoupon,
    setGiftOptions: cartStore.setGiftOptions,
    clearCart: cartStore.clearCart
  }
}
