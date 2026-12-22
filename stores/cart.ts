import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { doc, getDoc, setDoc, type Firestore } from 'firebase/firestore'
import type { CartItem, Product } from '~/types'
import { mergeCartItems } from '~/utils/cartMerge'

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
  const syncedUid = ref<string | null>(null)
  const mergedForUid = ref<string | null>(null)
  let activeDb: Firestore | null = null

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

  const CLOUD_CACHE_KEY = 'ar_cloud_cart_cache'

  function readGuestCartFromStorage(): CartItem[] {
    if (!import.meta.client) return []
    try {
      const raw = window.localStorage.getItem(GUEST_CART_KEY)
      if (!raw) return []
      const parsed: unknown = JSON.parse(raw)
      return Array.isArray(parsed) ? parsed.filter(isValidCartItem) : []
    } catch {
      return []
    }
  }

  function readCloudCacheFromStorage(expectedUid?: string): CartItem[] {
    if (!import.meta.client) return []
    try {
      const raw = window.localStorage.getItem(CLOUD_CACHE_KEY)
      if (!raw) return []
      const parsed: unknown = JSON.parse(raw)
      if (!parsed || typeof parsed !== 'object') return []
      const record = parsed as { uid?: unknown; items?: unknown }
      if (expectedUid && record.uid !== expectedUid) return []
      return Array.isArray(record.items) ? record.items.filter(isValidCartItem) : []
    } catch {
      return []
    }
  }

  function writeCloudCache(uid: string, nextItems: CartItem[]): void {
    if (!import.meta.client) return
    try {
      window.localStorage.setItem(CLOUD_CACHE_KEY, JSON.stringify({ uid, items: nextItems }))
    } catch {
      // yoksay
    }
  }

  function clearGuestStorage(): void {
    if (!import.meta.client) return
    try {
      window.localStorage.removeItem(GUEST_CART_KEY)
    } catch {
      // localStorage erişimi kısıtlıysa sessizce yoksayılır
    }
  }

  function clearCloudCache(): void {
    if (!import.meta.client) return
    try {
      window.localStorage.removeItem(CLOUD_CACHE_KEY)
    } catch {
      // yoksay
    }
  }

  function persistToStorage(): void {
    if (!import.meta.client || syncedUid.value !== null) return
    try {
      window.localStorage.setItem(GUEST_CART_KEY, JSON.stringify(items.value))
    } catch {
      // localStorage erişimi kısıtlıysa sessizce yoksayılır
    }
  }

  async function persistToCloud(): Promise<void> {
    if (!import.meta.client || !syncedUid.value || !activeDb) return
    writeCloudCache(syncedUid.value, items.value)
    try {
      await setDoc(
        doc(activeDb, 'carts', syncedUid.value),
        {
          userId: syncedUid.value,
          items: items.value,
          updatedAt: new Date().toISOString()
        },
        { merge: true }
      )
    } catch {
      // Firestore yazma hatası durumunda yerel state korunur
    }
  }

  function persist(): void {
    if (syncedUid.value) {
      void persistToCloud()
    } else {
      persistToStorage()
    }
  }

  function hydrateFromStorage(): void {
    if (!import.meta.client || hydrated.value || syncedUid.value !== null) return
    hydrated.value = true
    const guest = readGuestCartFromStorage()
    items.value = guest.length > 0 ? guest : readCloudCacheFromStorage()
  }

  async function syncWithFirestore(uid: string, db: Firestore): Promise<void> {
    if (mergedForUid.value === uid) return
    activeDb = db
    syncedUid.value = uid
    mergedForUid.value = uid

    const guestItems = readGuestCartFromStorage()
    clearGuestStorage()

    let cloudItems: CartItem[] = []
    try {
      const snap = await getDoc(doc(db, 'carts', uid))
      if (snap.exists()) {
        const data = snap.data() as { items?: unknown }
        if (Array.isArray(data.items)) {
          cloudItems = data.items.filter(isValidCartItem)
        }
      }
    } catch {
      cloudItems = readCloudCacheFromStorage(uid)
    }

    const merged = mergeCartItems(guestItems, cloudItems)
    items.value = merged
    hydrated.value = true
    writeCloudCache(uid, merged)

    if (guestItems.length > 0) {
      await persistToCloud()
    }
  }

  function resetPrivateState(): void {
    items.value = []
    syncedUid.value = null
    mergedForUid.value = null
    activeDb = null
    hydrated.value = false
    clearGuestStorage()
    clearCloudCache()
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

    persist()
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

    persist()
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
    persist()
    return { ok: true }
  }

  function clearCart(): void {
    items.value = []
    persist()
  }

  return {
    items,
    hydrated,
    syncedUid,
    totalCount,
    subtotal,
    isEmpty,
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
    remainingForFreeShipping,
    shippingCost,
    total,
    hydrateFromStorage,
    syncWithFirestore,
    resetPrivateState,
    addItem,
    updateQuantity,
    removeItem,
    clearCart
  }
})
