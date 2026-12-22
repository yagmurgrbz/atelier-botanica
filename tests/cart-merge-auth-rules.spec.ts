import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import type { CartItem, Product } from '../types'
import { mergeCartItems } from '../utils/cartMerge'
import { formatOrderStatus, formatShippingMethod } from '../utils/orderStatus'
import { computeCartTotals, validateCoupon } from '../utils/cartExtras'
import { useCartStore } from '../stores/cart'
import { useFavoritesStore } from '../stores/favorites'
import { useAuthStore } from '../stores/auth'

const sampleProduct: Product = {
  id: 'prod-1',
  slug: 'istanbul-edp',
  title: 'İstanbul EDP',
  subtitle: 'Sıcak baharatlı',
  description: 'Açıklama',
  categorySlug: 'parfum',
  brandSlug: 'atelier-botanica',
  collectionSlug: 'istanbul',
  scentFamily: 'Oryantal',
  scentNotes: { top: ['Bergamot'], heart: ['Tarçın'], base: ['Amber'] },
  variants: [{ id: 'v-50', label: '50 ml', volumeMl: 50, price: 1200, sku: 'SKU-1', inStock: true }],
  images: ['/images/products/perfume-1.jpg'],
  rating: 4.9,
  reviewCount: 10,
  isFeatured: true,
  isNew: false,
  createdAt: '2026-01-01T00:00:00.000Z'
}

describe('Phase 5 Cart Merge, Auth Reset & Firestore Rules', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('merges guest and cloud cart items without exceeding 99 and preserves distinct variants', () => {
    const guest: CartItem[] = [
      {
        productId: 'prod-1',
        variantId: 'v-50',
        title: 'İstanbul EDP',
        variantLabel: '50 ml',
        price: 1200,
        quantity: 2,
        image: '/images/products/perfume-1.jpg',
        slug: 'istanbul-edp'
      },
      {
        productId: 'prod-2',
        variantId: 'v-100',
        title: 'Pera Kolonya',
        variantLabel: '100 ml',
        price: 450,
        quantity: 1,
        image: '/images/products/cologne-1.jpg',
        slug: 'pera-kolonya'
      }
    ]

    const cloud: CartItem[] = [
      {
        productId: 'prod-1',
        variantId: 'v-50',
        title: 'İstanbul EDP',
        variantLabel: '50 ml',
        price: 1200,
        quantity: 3,
        image: '/images/products/perfume-1.jpg',
        slug: 'istanbul-edp'
      }
    ]

    const merged = mergeCartItems(guest, cloud)
    expect(merged).toHaveLength(2)
    expect(merged.find((i) => i.productId === 'prod-1')?.quantity).toBe(5)
    expect(merged.find((i) => i.productId === 'prod-2')?.quantity).toBe(1)
  })

  it('clears private cart, favorites and auth state on logout reset', () => {
    const cart = useCartStore()
    const favorites = useFavoritesStore()
    const auth = useAuthStore()

    cart.addItem(sampleProduct, 'v-50', 2)
    favorites.toggleFavorite('prod-1')
    auth.markAuthReady({
      uid: 'user-1',
      email: 'test@example.com',
      displayName: 'Test Kullanıcı',
      createdAt: '2026-01-01T00:00:00.000Z'
    })

    expect(cart.totalCount).toBe(2)
    expect(favorites.count).toBe(1)
    expect(auth.isAuthenticated).toBe(true)

    cart.resetPrivateState()
    favorites.resetPrivateState()
    auth.clearSession()

    expect(cart.isEmpty).toBe(true)
    expect(favorites.count).toBe(0)
    expect(auth.isAuthenticated).toBe(false)
  })

  it('defines granular read/create/update/delete rules, schema field allowlists, immutable orders and denies catch-all', () => {
    const rules = readFileSync(resolve(__dirname, '..', 'firestore.rules'), 'utf-8')
    const collections = ['users', 'carts', 'favorites', 'addresses', 'orders', 'reviews']
    for (const col of collections) {
      expect(rules).toContain(`match /${col}/`)
    }
    expect(rules).toContain('allow read:')
    expect(rules).toContain('allow create:')
    expect(rules).toContain('allow update:')
    expect(rules).toContain('allow delete:')
    expect(rules).toContain('preservesOwnerOnUpdate')
    expect(rules).toContain('isValidUserData')
    expect(rules).toContain('isValidCartData')
    expect(rules).toContain('isValidFavoritesData')
    expect(rules).toContain('isValidAddressData')
    expect(rules).toContain('isValidOrderData')
    expect(rules).toContain('isValidReviewData')
    expect(rules).toContain('keys().hasOnly(')
    expect(rules).toMatch(/match \/orders\/\{orderId\}[\s\S]*allow update: if false;/)
    expect(rules).toMatch(/match \/orders\/\{orderId\}[\s\S]*allow delete: if false;/)
    expect(rules).toContain('allow read, write: if false;')
  })

  it('enforces userId filters in Firestore queries for user-scoped collections', () => {
    const firestoreComposable = readFileSync(
      resolve(__dirname, '..', 'composables', 'useFirestoreData.ts'),
      'utf-8'
    )
    expect(firestoreComposable).toContain("collection(db, 'addresses'), where('userId', '==', uid)")
    expect(firestoreComposable).toContain("collection(db, 'orders'),\n      where('userId', '==', uid)")
    expect(firestoreComposable).toContain("collection(db, 'reviews'),\n      where('userId', '==', uid)")
    expect(firestoreComposable).toContain('if (data.userId !== uid) return null')
  })

  it('localizes order statuses and defines required Firestore composite indexes', () => {
    expect(formatOrderStatus('confirmed')).toBe('Onaylandı')
    expect(formatOrderStatus('shipped')).toBe('Kargoya Verildi')
    expect(formatShippingMethod('standard')).toBe('Standart Kargo')

    const indexesRaw = readFileSync(resolve(__dirname, '..', 'firestore.indexes.json'), 'utf-8')
    const parsed = JSON.parse(indexesRaw) as {
      indexes: Array<{ collectionGroup: string; fields: Array<{ fieldPath: string }> }>
    }
    const groups = parsed.indexes.map((i) => i.collectionGroup)
    expect(groups).toContain('orders')
    expect(groups).toContain('reviews')
  })

  it('validates active, expired, minimum-subtotal and invalid coupons and computes cart totals consistently', () => {
    const valid = validateCoupon('botanica10', 1000)
    expect(valid.valid).toBe(true)
    expect(valid.discountAmount).toBe(100)

    const minFail = validateCoupon('ATELIER15', 1500)
    expect(minFail.valid).toBe(false)

    const expired = validateCoupon('YILBASI2025', 1500)
    expect(expired.valid).toBe(false)
    expect(expired.message).toContain('süresi dolmuştur')

    const invalid = validateCoupon('OLMAYAN99', 1500)
    expect(invalid.valid).toBe(false)

    const totals = computeCartTotals({
      subtotal: 1600,
      couponCode: 'BOTANICA10',
      giftWrap: true
    })
    expect(totals.discountAmount).toBe(160)
    expect(totals.discountedSubtotal).toBe(1440)
    expect(totals.giftWrapCost).toBe(49.9)
    expect(totals.shippingCost).toBe(89.9)
    expect(totals.total).toBe(1579.8)

    const cart = useCartStore()
    cart.addItem(sampleProduct, 'v-50', 2)
    expect(cart.applyCoupon('BOTANICA10').ok).toBe(true)
    cart.setGiftOptions(true, 'Mutlu yıllar!')
    expect(cart.discountAmount).toBeGreaterThan(0)
    expect(cart.giftWrapCost).toBe(49.9)
    cart.clearCart()
    expect(cart.couponCode).toBe('')
    expect(cart.giftWrap).toBe(false)
  })
})
