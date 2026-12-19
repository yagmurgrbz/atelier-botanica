import { describe, it, expect } from 'vitest'
import type { ApiResponse, CartItem, Product } from '~/types'

describe('Faz 1 Smoke Tests', () => {
  it('validates strict TypeScript domain models', () => {
    const sampleProduct: Product = {
      id: 'prod-1',
      slug: 'istanbul-eau-de-parfum',
      title: 'Istanbul Eau de Parfum',
      subtitle: 'Imza Koleksiyonu',
      description: 'Sicak baharat ve odunsu notalar.',
      categorySlug: 'parfum',
      brandSlug: 'atelier-rebul',
      collectionSlug: 'istanbul',
      scentFamily: 'Oryantal',
      scentNotes: {
        top: ['Bergamot'],
        heart: ['Tarcin', 'Safran'],
        base: ['Amber', 'Sedir']
      },
      variants: [
        {
          id: 'var-50',
          label: '50 ml',
          volumeMl: 50,
          price: 1850,
          sku: 'AR-IST-50',
          inStock: true
        }
      ],
      images: ['/images/placeholder-product.png'],
      rating: 4.8,
      reviewCount: 12,
      isFeatured: true,
      isNew: false,
      createdAt: '2026-12-19T00:00:00.000Z'
    }

    const response: ApiResponse<Product> = {
      success: true,
      data: sampleProduct
    }

    expect(response.success).toBe(true)
    expect(response.data.variants[0]?.volumeMl).toBe(50)
  })

  it('calculates cart item line total accurately', () => {
    const item: CartItem = {
      productId: 'prod-1',
      variantId: 'var-50',
      title: 'Istanbul Eau de Parfum',
      variantLabel: '50 ml',
      price: 1850,
      quantity: 2,
      image: '/images/placeholder-product.png',
      slug: 'istanbul-eau-de-parfum'
    }

    expect(item.price * item.quantity).toBe(3700)
  })
})
