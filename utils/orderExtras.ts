import type { Order, OrderExtras } from '../types'

export const MAX_GIFT_NOTE_LENGTH = 500

/** Firestore `undefined` kabul etmediği için yalnızca dolu alanları döndürür. */
export function pickOrderExtras(extras: OrderExtras): OrderExtras {
  const picked: OrderExtras = {}
  if (extras.couponCode) picked.couponCode = extras.couponCode
  if (extras.discountAmount && extras.discountAmount > 0) picked.discountAmount = extras.discountAmount
  if (extras.giftWrap) picked.giftWrap = true
  if (extras.giftWrapCost && extras.giftWrapCost > 0) picked.giftWrapCost = extras.giftWrapCost
  if (extras.giftNote) picked.giftNote = extras.giftNote.slice(0, MAX_GIFT_NOTE_LENGTH)
  return picked
}

function isPermissionDenied(error: unknown): boolean {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === 'permission-denied'
}

/**
 * Siparişi ek alanlarıyla yazar. Güncel `firestore.rules` henüz yayınlanmamışsa
 * ek alanlar reddedilir; bu durumda sipariş eskisi gibi yalnızca temel alanlarla yazılır.
 */
export async function writeOrderWithExtras(
  write: (order: Order) => Promise<void>,
  base: Order,
  extras: OrderExtras
): Promise<Order> {
  const picked = pickOrderExtras(extras)
  const full: Order = { ...base, ...picked }
  try {
    await write(full)
    return full
  } catch (error) {
    if (Object.keys(picked).length === 0 || !isPermissionDenied(error)) throw error
    await write(base)
    return base
  }
}
