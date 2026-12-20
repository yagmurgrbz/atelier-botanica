import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { reactive } from 'vue'
import type { Product } from '../types'
import { useCartStore } from '../stores/cart'
import { useFavoritesStore } from '../stores/favorites'
import { useUiStore } from '../stores/ui'
import { useFormValidation, validationRules } from '../composables/useFormValidation'

const sampleProduct: Product = {
  id: 'prod-test-1',
  slug: 'istanbul-edp',
  title: 'İstanbul Eau de Parfum',
  subtitle: 'Sıcak baharatlı imza koku',
  description: 'Test açıklaması',
  categorySlug: 'parfum',
  brandSlug: 'atelier-botanica',
  collectionSlug: 'istanbul',
  scentFamily: 'Oryantal',
  scentNotes: {
    top: ['Bergamot'],
    heart: ['Tarçın'],
    base: ['Amber']
  },
  variants: [
    {
      id: 'var-50ml',
      label: '50 ml',
      volumeMl: 50,
      price: 1200,
      sku: 'AB-IST-50',
      inStock: true
    },
    {
      id: 'var-100ml',
      label: '100 ml',
      volumeMl: 100,
      price: 1950,
      sku: 'AB-IST-100',
      inStock: false
    }
  ],
  images: ['/images/products/perfume-1.jpg'],
  rating: 4.8,
  reviewCount: 12,
  isFeatured: true,
  isNew: true,
  createdAt: '2026-01-01T00:00:00.000Z'
}

describe('Pinia Stores & Composables', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('adds valid in-stock variant to cart and computes totals', () => {
    const cart = useCartStore()
    const res = cart.addItem(sampleProduct, 'var-50ml', 2)
    expect(res.ok).toBe(true)
    expect(cart.totalCount).toBe(2)
    expect(cart.subtotal).toBe(2400)
    expect(cart.shippingCost).toBe(0)
  })

  it('rejects invalid variant, out-of-stock variant and invalid quantity in cart', () => {
    const cart = useCartStore()

    const invalidVariant = cart.addItem(sampleProduct, 'non-existent-var', 1)
    expect(invalidVariant.ok).toBe(false)
    expect(invalidVariant.reason).toBe('invalid-variant')

    const outOfStock = cart.addItem(sampleProduct, 'var-100ml', 1)
    expect(outOfStock.ok).toBe(false)
    expect(outOfStock.reason).toBe('out-of-stock')

    const zeroQty = cart.addItem(sampleProduct, 'var-50ml', 0)
    expect(zeroQty.ok).toBe(false)
    expect(zeroQty.reason).toBe('invalid-quantity')

    const floatQty = cart.addItem(sampleProduct, 'var-50ml', 1.5)
    expect(floatQty.ok).toBe(false)
    expect(floatQty.reason).toBe('invalid-quantity')

    const overMax = cart.addItem(sampleProduct, 'var-50ml', 100)
    expect(overMax.ok).toBe(false)
    expect(overMax.reason).toBe('invalid-quantity')
    expect(cart.isEmpty).toBe(true)
  })

  it('updates and removes cart items safely', () => {
    const cart = useCartStore()
    cart.addItem(sampleProduct, 'var-50ml', 1)
    expect(cart.updateQuantity(sampleProduct.id, 'var-50ml', -1).ok).toBe(false)
    expect(cart.updateQuantity(sampleProduct.id, 'var-50ml', 3).ok).toBe(true)
    expect(cart.totalCount).toBe(3)
    expect(cart.updateQuantity(sampleProduct.id, 'var-50ml', 0).ok).toBe(true)
    expect(cart.isEmpty).toBe(true)
  })

  it('toggles favorites and manages UI overlays/toasts', () => {
    const favorites = useFavoritesStore()
    expect(favorites.toggleFavorite('prod-1')).toBe(true)
    expect(favorites.isFavorite('prod-1')).toBe(true)
    expect(favorites.toggleFavorite('prod-1')).toBe(false)
    expect(favorites.count).toBe(0)

    const ui = useUiStore()
    ui.openCart()
    expect(ui.isCartOpen).toBe(true)
    const toastId = ui.addToast('Test', 'info', 0)
    expect(ui.toasts.length).toBe(1)
    ui.removeToast(toastId)
    expect(ui.toasts.length).toBe(0)
    ui.closeAllOverlays()
    expect(ui.isCartOpen).toBe(false)
  })

  it('validates form fields with useFormValidation', () => {
    const fields = reactive({
      name: '',
      email: 'invalid-email'
    })
    const { errors, validateAll } = useFormValidation(fields, {
      name: [validationRules.required()],
      email: [validationRules.required(), validationRules.email()]
    })

    expect(validateAll()).toBe(false)
    expect(errors.name).toBeTruthy()
    expect(errors.email).toBeTruthy()

    fields.name = 'Yağmur'
    fields.email = 'yagmur@example.com'
    expect(validateAll()).toBe(true)
    expect(Object.keys(errors).length).toBe(0)
  })
})
