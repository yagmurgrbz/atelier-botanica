import { getDefaultVariant } from '../utils/productVariant'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { doc, getDoc, setDoc, type Firestore } from 'firebase/firestore'
import type { CartItem, Product } from '~/types'
import { mergeCartItems } from '~/utils/cartMerge'
import {
  clearCartExtrasStorage,
  computeCartTotals,
  readCartExtrasFromStorage,
  validateCoupon,
  writeCartExtrasToStorage,
  type StoredCartExtras
} from '~/utils/cartExtras'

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
  const couponCode = ref('')
  const giftWrap = ref(false)
  const giftNote = ref('')
  let activeDb: Firestore | null = null

  const totalCount = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))
  const subtotal = computed(() =>
    items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  )
  const isEmpty = computed(() => items.value.length === 0)
  const totalsBreakdown = computed(() =>
    computeCartTotals({
      subtotal: subtotal.value,
      couponCode: couponCode.value,
      giftWrap: giftWrap.value,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
      standardShippingCost: STANDARD_SHIPPING_COST
    })
  )
  const discountAmount = computed(() => totalsBreakdown.value.discountAmount)
  const giftWrapCost = computed(() => totalsBreakdown.value.giftWrapCost)
  const remainingForFreeShipping = computed(() =>
    Math.max(0, FREE_SHIPPING_THRESHOLD - totalsBreakdown.value.discountedSubtotal)
  )
  const shippingCost = computed(() => totalsBreakdown.value.shippingCost)
  const total = computed(() => totalsBreakdown.value.total)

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

  /** Bu tarayıcıda bir üye sepetinin yerel kopyası var mı (içeriği oturum doğrulanmadan gösterilmez). */
  function hasMemberCache(): boolean {
    return readCloudCacheFromStorage().length > 0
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
    // Üye sepetinin yerel kopyası burada okunmaz: oturum henüz doğrulanmadı (bkz. syncWithFirestore).
    items.value = readGuestCartFromStorage()
    // Üyeye ait kayıt, oturum doğrulanana kadar (syncWithFirestore) uygulanmaz.
    const extras = readCartExtrasFromStorage()
    if (extras.ownerUid === null) setExtras(extras)
  }

  function setExtras(extras: Pick<StoredCartExtras, 'couponCode' | 'giftWrap' | 'giftNote'>): void {
    couponCode.value = extras.couponCode
    giftWrap.value = extras.giftWrap
    giftNote.value = extras.giftNote
  }

  function clearExtras(): void {
    setExtras({ couponCode: '', giftWrap: false, giftNote: '' })
  }

  /** Misafirin bilgileri giriş yapan üyeye geçer; başka üyenin bilgileri silinir. */
  function adoptExtras(uid: string): void {
    const extras = readCartExtrasFromStorage()
    if (extras.ownerUid === null || extras.ownerUid === uid) {
      setExtras(extras)
      persistExtras()
    } else {
      clearExtras()
      clearCartExtrasStorage()
    }
  }

  async function syncWithFirestore(uid: string, db: Firestore): Promise<void> {
    if (mergedForUid.value === uid) return
    activeDb = db
    syncedUid.value = uid
    mergedForUid.value = uid
    adoptExtras(uid)

    const guestItems = readGuestCartFromStorage()
    clearGuestStorage()
    // Aynı üyenin kopyası bulut yanıtı beklenmeden gösterilir; başkasınınki hiç okunmaz.
    items.value = readCloudCacheFromStorage(uid)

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

    // Beklerken çıkış yapıldıysa ya da hesap değiştiyse bu sonuç artık geçersizdir.
    if (syncedUid.value !== uid) return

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
    clearExtras()
    clearGuestStorage()
    clearCloudCache()
    clearCartExtrasStorage()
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
        : getDefaultVariant(product)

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

  function persistExtras(): void {
    writeCartExtrasToStorage({
      couponCode: couponCode.value,
      giftWrap: giftWrap.value,
      giftNote: giftNote.value,
      ownerUid: syncedUid.value
    })
  }

  function applyCoupon(rawCode: string): { ok: boolean; message: string } {
    const result = validateCoupon(rawCode, subtotal.value)
    if (!result.valid) {
      return { ok: false, message: result.message }
    }
    couponCode.value = result.code
    persistExtras()
    return { ok: true, message: result.message }
  }

  function removeCoupon(): void {
    couponCode.value = ''
    persistExtras()
  }

  function setGiftOptions(wrap: boolean, note: string): void {
    giftWrap.value = wrap
    giftNote.value = note.slice(0, 250)
    persistExtras()
  }

  function clearCart(): void {
    items.value = []
    couponCode.value = ''
    giftWrap.value = false
    giftNote.value = ''
    persist()
    persistExtras()
  }

  return {
    items,
    hydrated,
    syncedUid,
    couponCode,
    giftWrap,
    giftNote,
    discountAmount,
    giftWrapCost,
    totalCount,
    subtotal,
    isEmpty,
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
    remainingForFreeShipping,
    shippingCost,
    total,
    hydrateFromStorage,
    hasMemberCache,
    syncWithFirestore,
    resetPrivateState,
    addItem,
    updateQuantity,
    removeItem,
    applyCoupon,
    removeCoupon,
    setGiftOptions,
    clearCart
  }
})
