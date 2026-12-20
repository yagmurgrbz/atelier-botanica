import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { CartItem, Product } from '~/types'

const GUEST_CART_KEY = 'ar_guest_cart'
const FREE_SHIPPING_THRESHOLD = 1500
const STANDARD_SHIPPING_COST = 89.9
const MAX_ITEM_QUANTITY = 99

export type CartActionErrorReason =
  | 'invalid-quantity'
  | 'invalid-variant'
  | 'out-of-stock'
  | 'not-found'

export interface CartActionResult {
  ok: boolean
  reason?: CartActionErrorReason
  message?: string
}

function isValidCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== 'object') return false
  const record = value as Record<string, unknown>
  return (
    typeof record.productId === 'string' &&
    typeof record.variantId === 'string' &&
    typeof record.title === 'string' &&
    typeof record.variantLabel === 'string' &&
    typeof record.price === 'number' &&
    Number.isFinite(record.price) &&
    record.price >= 0 &&
    typeof record.quantity === 'number' &&
    Number.isInteger(record.quantity) &&
    record.quantity >= 1 &&
    record.quantity <= MAX_ITEM_QUANTITY &&
    typeof record.image === 'string' &&
    typeof record.slug === 'string'
  )
}

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const hydrated = ref(false)

  const totalCount = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))
  const subtotal = computed(() =>
    items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  )
  const isEmpty = computed(() => items.value.length === 0)
  const remainingForFreeShipping = computed(() =>
    Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal.value)
  )
  const shippingCost = computed(() => {
    if (items.value.length === 0) return 0
    return subtotal.value >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_COST
  })
  const total = computed(() => subtotal.value + shippingCost.value)

  function persistToStorage(): void {
    if (!import.meta.client) return
    try {
      window.localStorage.setItem(GUEST_CART_KEY, JSON.stringify(items.value))
    } catch {
      // localStorage erişimi kısıtlıysa sessizce yoksayılır
    }
  }

  function hydrateFromStorage(): void {
    if (!import.meta.client || hydrated.value) return
    hydrated.value = true
    try {
      const raw = window.localStorage.getItem(GUEST_CART_KEY)
      if (!raw) return
      const parsed: unknown = JSON.parse(raw)
      if (Array.isArray(parsed)) {
        items.value = parsed.filter(isValidCartItem)
      }
    } catch {
      items.value = []
    }
  }

  function addItem(product: Product, variantId?: string, quantity = 1): CartActionResult {
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_ITEM_QUANTITY) {
      return {
        ok: false,
        reason: 'invalid-quantity',
        message: `Adet 1 ile ${MAX_ITEM_QUANTITY} arasında tam sayı olmalıdır.`
      }
    }

    const variant =
      variantId !== undefined
        ? product.variants.find((v) => v.id === variantId)
        : product.variants[0]

    if (!variant) {
      return {
        ok: false,
        reason: 'invalid-variant',
        message: 'Seçilen ürün varyantı bulunamadı.'
      }
    }

    if (!variant.inStock) {
      return {
        ok: false,
        reason: 'out-of-stock',
        message: `${product.title} (${variant.label}) şu anda stokta değil.`
      }
    }

    const existing = items.value.find(
      (item) => item.productId === product.id && item.variantId === variant.id
    )

    if (existing) {
      const nextQuantity = existing.quantity + quantity
      if (nextQuantity > MAX_ITEM_QUANTITY) {
        return {
          ok: false,
          reason: 'invalid-quantity',
          message: `Bir üründen en fazla ${MAX_ITEM_QUANTITY} adet ekleyebilirsiniz.`
        }
      }
      existing.quantity = nextQuantity
    } else {
      items.value.push({
        productId: product.id,
        variantId: variant.id,
        title: product.title,
        variantLabel: variant.label,
        price: variant.price,
        quantity,
        image: product.images[0] ?? '/images/placeholders/product-1.svg',
        slug: product.slug
      })
    }

    persistToStorage()
    return { ok: true }
  }

  function updateQuantity(
    productId: string,
    variantId: string,
    quantity: number
  ): CartActionResult {
    if (!Number.isInteger(quantity) || quantity < 0 || quantity > MAX_ITEM_QUANTITY) {
      return {
        ok: false,
        reason: 'invalid-quantity',
        message: `Adet 0 ile ${MAX_ITEM_QUANTITY} arasında tam sayı olmalıdır.`
      }
    }

    const index = items.value.findIndex(
      (item) => item.productId === productId && item.variantId === variantId
    )
    if (index === -1) {
      return {
        ok: false,
        reason: 'not-found',
        message: 'Sepette bu ürün bulunamadı.'
      }
    }

    if (quantity === 0) {
      items.value.splice(index, 1)
    } else {
      const target = items.value[index]
      if (target) {
        target.quantity = quantity
      }
    }

    persistToStorage()
    return { ok: true }
  }

  function removeItem(productId: string, variantId: string): CartActionResult {
    const before = items.value.length
    items.value = items.value.filter(
      (item) => !(item.productId === productId && item.variantId === variantId)
    )
    if (items.value.length === before) {
      return {
        ok: false,
        reason: 'not-found',
        message: 'Sepetten çıkarılacak ürün bulunamadı.'
      }
    }
    persistToStorage()
    return { ok: true }
  }

  function clearCart(): void {
    items.value = []
    persistToStorage()
  }

  return {
    items,
    hydrated,
    totalCount,
    subtotal,
    isEmpty,
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
    remainingForFreeShipping,
    shippingCost,
    total,
    hydrateFromStorage,
    addItem,
    updateQuantity,
    removeItem,
    clearCart
  }
})
