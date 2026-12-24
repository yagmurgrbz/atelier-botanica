import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import type { Firestore } from 'firebase/firestore'
import type { CartItem, Product } from '../types'
import { useCartStore } from '../stores/cart'

const cloud = vi.hoisted(() => ({ carts: {} as Record<string, unknown>, gate: null as Promise<void> | null }))

vi.mock('firebase/firestore', () => ({
  doc: (_db: unknown, _collection: string, uid: string) => uid,
  getDoc: async (uid: string) => {
    if (cloud.gate) await cloud.gate
    return { exists: () => uid in cloud.carts, data: () => ({ items: cloud.carts[uid] }) }
  },
  setDoc: async (uid: string, data: { items: unknown }) => {
    cloud.carts[uid] = data.items
  }
}))

const db = {} as Firestore

const item = (id: string): CartItem => ({
  productId: id,
  variantId: `${id}-v1`,
  title: id,
  variantLabel: '50 ml',
  price: 1000,
  quantity: 1,
  image: '/images/products/perfume-1.jpg',
  slug: id
})

const ids = (cart: ReturnType<typeof useCartStore>): string[] => cart.items.map((i) => i.productId).sort()

const product: Product = {
  id: 'misafir-urunu',
  slug: 'misafir-urunu',
  title: 'Misafir Ürünü',
  subtitle: '',
  description: '',
  categorySlug: 'parfum',
  brandSlug: 'atelier-botanica',
  collectionSlug: 'istanbul',
  scentFamily: 'Oryantal',
  scentNotes: { top: [], heart: [], base: [] },
  variants: [{ id: 'v-50', label: '50 ml', volumeMl: 50, price: 500, sku: 'SKU-1', inStock: true }],
  images: [],
  rating: 4,
  reviewCount: 0,
  isFeatured: false,
  isNew: false,
  createdAt: '2026-01-01T00:00:00.000Z'
}

/** Sayfa yenileme: bellek sıfırlanır, tarayıcı deposu kalır. */
function reload(): ReturnType<typeof useCartStore> {
  setActivePinia(createPinia())
  const cart = useCartStore()
  cart.hydrateFromStorage()
  return cart
}

/** Üyenin sepetiyle açık bıraktığı, çıkış yapılmadan sona eren oturum. */
async function memberLeavesWithoutLogout(): Promise<void> {
  cloud.carts['uye-a'] = [item('a-urunu')]
  await reload().syncWithFirestore('uye-a', db)
}

describe('Oturum kaybında sepet izolasyonu', () => {
  beforeEach(() => {
    window.localStorage.clear()
    cloud.carts = {}
    cloud.gate = null
  })

  it('misafir önceki üyenin ürünlerini görmez', async () => {
    await memberLeavesWithoutLogout()
    expect(ids(reload())).toEqual([])
  })

  it('önceki üyenin ürünü başka hesaba birleşmez, misafir sepeti birleşir', async () => {
    await memberLeavesWithoutLogout()
    const cart = reload()
    cart.addItem(product)
    expect(ids(reload())).toEqual(['misafir-urunu'])
    expect(ids(cart)).toEqual(['misafir-urunu'])
    await cart.syncWithFirestore('uye-b', db)
    expect(ids(cart)).toEqual(['misafir-urunu'])
    expect((cloud.carts['uye-b'] as CartItem[]).map((i) => i.productId)).toEqual(['misafir-urunu'])
  })

  it('aynı üye yenilemede sepetini bulut yanıtından önce görür', async () => {
    await memberLeavesWithoutLogout()
    cloud.gate = new Promise(() => undefined)
    const cart = reload()
    expect(cart.hasMemberCache()).toBe(true)
    void cart.syncWithFirestore('uye-a', db)
    expect(ids(cart)).toEqual(['a-urunu'])
  })

  it('geciken eski eşitleme yeni oturumun sepetini ezmez', async () => {
    cloud.carts['uye-a'] = [item('a-urunu')]
    let release = (): void => undefined
    cloud.gate = new Promise((resolve) => (release = resolve))
    const cart = reload()
    const pending = cart.syncWithFirestore('uye-a', db)
    cart.resetPrivateState()
    release()
    await pending
    expect(ids(cart)).toEqual([])
    expect(window.localStorage.getItem('ar_cloud_cart_cache')).toBeNull()
  })

  it('normal çıkış sepeti ve yerel kopyayı siler', async () => {
    await memberLeavesWithoutLogout()
    const cart = reload()
    await cart.syncWithFirestore('uye-a', db)
    cart.resetPrivateState()
    expect(ids(cart)).toEqual([])
    expect(cart.hasMemberCache()).toBe(false)
  })
})
