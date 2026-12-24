import type { GuestOrder, OrderExtras } from '~/types'

export const GIFT_WRAP_COST = 49.9
const CART_EXTRAS_KEY = 'ar_cart_extras'
const GUEST_ORDERS_KEY = 'ar_guest_orders'
const ORDER_EXTRAS_PREFIX = 'ar_order_extras_'

export interface CouponRule {
  code: string
  discountPercent: number
  minSubtotal: number
  expiresAt: string
  label: string
}

const COUPON_RULES: readonly CouponRule[] = [
  {
    code: 'BOTANICA10',
    discountPercent: 10,
    minSubtotal: 0,
    expiresAt: '2027-12-31T23:59:59.000Z',
    label: '%10 Hoş Geldin İndirimi'
  },
  {
    code: 'TANISMA10',
    discountPercent: 10,
    minSubtotal: 0,
    expiresAt: '2027-12-31T23:59:59.000Z',
    label: '%10 İlk Sipariş İndirimi'
  },
  {
    code: 'ATELIER15',
    discountPercent: 15,
    minSubtotal: 2000,
    expiresAt: '2027-12-31T23:59:59.000Z',
    label: '2.000 TL Üzeri %15 İndirim'
  },
  {
    code: 'YILBASI2025',
    discountPercent: 20,
    minSubtotal: 0,
    expiresAt: '2025-12-31T23:59:59.000Z',
    label: 'Yılbaşı 2025 Kampanyası'
  },
  {
    code: 'ESKI20',
    discountPercent: 20,
    minSubtotal: 0,
    expiresAt: '2024-06-01T23:59:59.000Z',
    label: 'Eski Sezon İndirimi'
  }
]

export interface CouponValidationResult {
  valid: boolean
  code: string
  discountPercent: number
  discountAmount: number
  message: string
}

export function validateCoupon(rawCode: string, subtotal: number, now = new Date()): CouponValidationResult {
  const normalized = rawCode.trim().toUpperCase()
  if (!normalized) {
    return {
      valid: false,
      code: '',
      discountPercent: 0,
      discountAmount: 0,
      message: 'Lütfen bir kupon kodu girin.'
    }
  }

  const rule = COUPON_RULES.find((c) => c.code === normalized)
  if (!rule) {
    return {
      valid: false,
      code: normalized,
      discountPercent: 0,
      discountAmount: 0,
      message: 'Geçersiz kupon kodu.'
    }
  }

  if (new Date(rule.expiresAt).getTime() < now.getTime()) {
    return {
      valid: false,
      code: normalized,
      discountPercent: 0,
      discountAmount: 0,
      message: 'Bu kupon kodunun süresi dolmuştur.'
    }
  }

  if (subtotal < rule.minSubtotal) {
    return {
      valid: false,
      code: normalized,
      discountPercent: 0,
      discountAmount: 0,
      message: `Bu kupon en az ${rule.minSubtotal} TL tutarındaki sepetlerde geçerlidir.`
    }
  }

  const discountAmount = Math.round(subtotal * (rule.discountPercent / 100) * 100) / 100
  return {
    valid: true,
    code: rule.code,
    discountPercent: rule.discountPercent,
    discountAmount,
    message: `${rule.code} uygulandı (${rule.label}).`
  }
}

export function computeCartTotals(params: {
  subtotal: number
  couponCode: string
  giftWrap: boolean
  freeShippingThreshold?: number
  standardShippingCost?: number
}): {
  discountAmount: number
  discountedSubtotal: number
  giftWrapCost: number
  shippingCost: number
  total: number
} {
  const threshold = params.freeShippingThreshold ?? 1500
  const stdShipping = params.standardShippingCost ?? 89.9
  const couponResult = params.couponCode
    ? validateCoupon(params.couponCode, params.subtotal)
    : null
  const discountAmount = couponResult?.valid ? couponResult.discountAmount : 0
  const discountedSubtotal = Math.max(
    0,
    Math.round((params.subtotal - discountAmount) * 100) / 100
  )
  const giftWrapCost = params.giftWrap && params.subtotal > 0 ? GIFT_WRAP_COST : 0
  const shippingCost =
    params.subtotal <= 0 ? 0 : discountedSubtotal >= threshold ? 0 : stdShipping
  const total = Math.round((discountedSubtotal + giftWrapCost + shippingCost) * 100) / 100

  return {
    discountAmount,
    discountedSubtotal,
    giftWrapCost,
    shippingCost,
    total
  }
}

export interface StoredCartExtras {
  couponCode: string
  giftWrap: boolean
  giftNote: string
  /** Bilgiyi giren oturum: üyenin uid'i, misafir için null. */
  ownerUid: string | null
}

const EMPTY_CART_EXTRAS: StoredCartExtras = { couponCode: '', giftWrap: false, giftNote: '', ownerUid: null }

/** Sahibi belli olmayan (eski biçim) veya bozuk kayıt boş sayılır. */
export function parseCartExtras(raw: unknown): StoredCartExtras {
  if (typeof raw !== 'string') return { ...EMPTY_CART_EXTRAS }
  try {
    const parsed = JSON.parse(raw) as Partial<StoredCartExtras>
    if (parsed.ownerUid !== null && typeof parsed.ownerUid !== 'string') return { ...EMPTY_CART_EXTRAS }
    return {
      couponCode: typeof parsed.couponCode === 'string' ? parsed.couponCode : '',
      giftWrap: Boolean(parsed.giftWrap),
      giftNote: typeof parsed.giftNote === 'string' ? parsed.giftNote : '',
      ownerUid: parsed.ownerUid
    }
  } catch {
    return { ...EMPTY_CART_EXTRAS }
  }
}

export function readCartExtrasFromStorage(): StoredCartExtras {
  if (!import.meta.client) return { ...EMPTY_CART_EXTRAS }
  try {
    return parseCartExtras(window.localStorage.getItem(CART_EXTRAS_KEY))
  } catch {
    return { ...EMPTY_CART_EXTRAS }
  }
}

export function clearCartExtrasStorage(): void {
  if (!import.meta.client) return
  try {
    window.localStorage.removeItem(CART_EXTRAS_KEY)
  } catch {
    // yoksay
  }
}

export function writeCartExtrasToStorage(extras: StoredCartExtras): void {
  if (!import.meta.client) return
  try {
    window.localStorage.setItem(CART_EXTRAS_KEY, JSON.stringify(extras))
  } catch {
    // yoksay
  }
}

export function saveOrderExtras(orderId: string, extras: OrderExtras): void {
  if (!import.meta.client) return
  try {
    window.localStorage.setItem(`${ORDER_EXTRAS_PREFIX}${orderId}`, JSON.stringify(extras))
  } catch {
    // yoksay
  }
}

export function readOrderExtras(orderId: string): OrderExtras | null {
  if (!import.meta.client) return null
  try {
    const raw = window.localStorage.getItem(`${ORDER_EXTRAS_PREFIX}${orderId}`)
    return raw ? (JSON.parse(raw) as OrderExtras) : null
  } catch {
    return null
  }
}

export function saveGuestOrder(order: GuestOrder): void {
  if (!import.meta.client) return
  try {
    const existing = readAllGuestOrders()
    const next = [order, ...existing.filter((o) => o.id !== order.id)].slice(0, 20)
    window.localStorage.setItem(GUEST_ORDERS_KEY, JSON.stringify(next))
  } catch {
    // yoksay
  }
}

export function readAllGuestOrders(): GuestOrder[] {
  if (!import.meta.client) return []
  try {
    const raw = window.localStorage.getItem(GUEST_ORDERS_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as GuestOrder[]) : []
  } catch {
    return []
  }
}

export function findGuestOrderById(orderId: string): GuestOrder | null {
  return readAllGuestOrders().find((o) => o.id === orderId) ?? null
}
