import type { CartItem } from '~/types'

const MAX_CART_QUANTITY = 99

/**
 * Misafir sepeti ile Firestore sepetini ürün+varyant bazında birleştirir.
 * Adetler 1..99 aralığında sınırlandırılır.
 */
export function mergeCartItems(guestItems: CartItem[], cloudItems: CartItem[]): CartItem[] {
  const merged = new Map<string, CartItem>()

  for (const item of cloudItems) {
    const key = `${item.productId}::${item.variantId}`
    merged.set(key, { ...item })
  }

  for (const guestItem of guestItems) {
    const key = `${guestItem.productId}::${guestItem.variantId}`
    const existing = merged.get(key)
    if (existing) {
      existing.quantity = Math.min(MAX_CART_QUANTITY, existing.quantity + guestItem.quantity)
    } else {
      merged.set(key, {
        ...guestItem,
        quantity: Math.min(MAX_CART_QUANTITY, Math.max(1, guestItem.quantity))
      })
    }
  }

  return Array.from(merged.values())
}
