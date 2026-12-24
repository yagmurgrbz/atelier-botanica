import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import type { Firestore } from 'firebase/firestore'
import type { Product } from '../types'
import type { StoredCartExtras } from '../utils/cartExtras'
import { useCartStore } from '../stores/cart'

// Testte tarayıcı depolaması kapalı olduğu için kupon/hediye kaydı bellekte tutulur.
const storage = vi.hoisted(() => ({ extras: null as unknown }))

vi.mock('../utils/cartExtras', async (importOriginal) => {
  const original = await importOriginal<typeof import('../utils/cartExtras')>()
  return {
    ...original,
    readCartExtrasFromStorage: () => original.parseCartExtras(storage.extras),
    writeCartExtrasToStorage: (extras: StoredCartExtras) => {
      storage.extras = JSON.stringify(extras)
    },
    clearCartExtrasStorage: () => {
      storage.extras = null
    }
  }
})

vi.mock('firebase/firestore', () => ({
  doc: () => ({}),
  getDoc: async () => ({ exists: () => false }),
  setDoc: async () => undefined
}))

const db = {} as Firestore

const product: Product = {
  id: 'prod-1',
  slug: 'istanbul-edp',
  title: 'İstanbul EDP',
  subtitle: '',
  description: '',
  categorySlug: 'parfum',
  brandSlug: 'atelier-botanica',
  collectionSlug: 'istanbul',
  scentFamily: 'Oryantal',
  scentNotes: { top: [], heart: [], base: [] },
  variants: [{ id: 'v-50', label: '50 ml', volumeMl: 50, price: 1200, sku: 'SKU-1', inStock: true }],
  images: [],
  rating: 4.9,
  reviewCount: 1,
  isFeatured: false,
  isNew: false,
  createdAt: '2026-01-01T00:00:00.000Z'
}

/** Sayfa yenileme: bellek sıfırlanır, tarayıcı deposu kalır. */
function reload(): ReturnType<typeof useCartStore> {
  setActivePinia(createPinia())
  const cart = useCartStore()
  // hydrateFromStorage tarayıcı dışında çalışmadığı için depodan okuma eşitlemede doğrulanır.
  return cart
}

function fill(cart: ReturnType<typeof useCartStore>): void {
  cart.addItem(product)
  expect(cart.applyCoupon('BOTANICA10').ok).toBe(true)
  cart.setGiftOptions(true, 'Gizli not')
}

function expectNoExtras(cart: ReturnType<typeof useCartStore>): void {
  expect([cart.couponCode, cart.giftWrap, cart.giftNote, cart.discountAmount, cart.giftWrapCost]).toEqual([
    '',
    false,
    '',
    0,
    0
  ])
}

describe('Oturumlar arasında kupon ve hediye bilgisi', () => {
  beforeEach(() => {
    storage.extras = null
    setActivePinia(createPinia())
  })

  it('çıkışta bellekten ve depodan silinir', async () => {
    const cart = useCartStore()
    await cart.syncWithFirestore('uye-a', db)
    fill(cart)
    cart.resetPrivateState()
    expectNoExtras(cart)
    expect(storage.extras).toBeNull()
  })

  it('çıkış olmadan hesap değişirse yeni hesaba geçmez', async () => {
    const cart = useCartStore()
    await cart.syncWithFirestore('uye-a', db)
    fill(cart)
    await cart.syncWithFirestore('uye-b', db)
    expectNoExtras(cart)
  })

  it('yenilemeden sonra yalnızca sahibine geri gelir', async () => {
    const cart = useCartStore()
    await cart.syncWithFirestore('uye-a', db)
    fill(cart)

    const same = reload()
    await same.syncWithFirestore('uye-a', db)
    expect([same.couponCode, same.giftWrap, same.giftNote]).toEqual(['BOTANICA10', true, 'Gizli not'])

    const other = reload()
    await other.syncWithFirestore('uye-b', db)
    expectNoExtras(other)
  })

  it('misafirin girdiği bilgiler giriş yapınca sepetiyle birlikte korunur', async () => {
    const cart = useCartStore()
    fill(cart)
    await cart.syncWithFirestore('uye-a', db)
    expect([cart.couponCode, cart.giftWrap, cart.giftNote]).toEqual(['BOTANICA10', true, 'Gizli not'])
    expect(storage.extras).toContain('uye-a')
  })

  it('sahibi yazılmamış eski kayıt kimseye uygulanmaz', async () => {
    storage.extras = JSON.stringify({ couponCode: 'BOTANICA10', giftWrap: true, giftNote: 'eski' })
    const cart = useCartStore()
    await cart.syncWithFirestore('uye-b', db)
    expectNoExtras(cart)
  })
})
