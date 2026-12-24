import { describe, it, expect } from 'vitest'
import request from 'supertest'
import { createApp } from '../server-api/src/app'

const app = createApp('http://localhost:3000')

describe('Express Catalog API Integration Tests', () => {
  it('GET /api/health returns service health status', async () => {
    const res = await request(app).get('/api/health')
    expect(res.status).toBe(200)
    expect(res.body.success).toBe(true)
    expect(res.body.data.status).toBe('ok')
  })

  it('GET /api/products supports pagination, filtering and sorting', async () => {
    const res = await request(app)
      .get('/api/products?category=parfum&page=1&limit=5&sort=price_asc')
      .set('Origin', 'http://localhost:3000')

    expect(res.status).toBe(200)
    expect(res.headers['access-control-allow-origin']).toBe('http://localhost:3000')
    expect(res.body.success).toBe(true)
    expect(res.body.data.length).toBe(5)
    expect(res.body.meta.page).toBe(1)
    expect(res.body.meta.limit).toBe(5)
    expect(res.body.meta.total).toBeGreaterThanOrEqual(5)

    const prices = res.body.data.map((p: { variants: Array<{ price: number }> }) => p.variants[0]?.price ?? 0)
    const sorted = [...prices].sort((a, b) => a - b)
    expect(prices).toEqual(sorted)
  })

  it('GET /api/products/featured and /api/products/:id and /related work as expected', async () => {
    const featuredRes = await request(app).get('/api/products/featured')
    expect(featuredRes.status).toBe(200)
    expect(featuredRes.body.data.length).toBeGreaterThan(0)

    const detailRes = await request(app).get('/api/products/prod-001')
    expect(detailRes.status).toBe(200)
    expect(detailRes.body.data.id).toBe('prod-001')

    const relatedRes = await request(app).get('/api/products/prod-001/related')
    expect(relatedRes.status).toBe(200)
    expect(Array.isArray(relatedRes.body.data)).toBe(true)
  })

  it('returns 404 for unknown product, category, brand, collection or route', async () => {
    const p404 = await request(app).get('/api/products/non-existent-id')
    expect(p404.status).toBe(404)
    expect(p404.body.success).toBe(false)
    expect(p404.body.error.code).toBe('PRODUCT_NOT_FOUND')

    const c404 = await request(app).get('/api/categories/yok')
    expect(c404.status).toBe(404)
    expect(c404.body.error.code).toBe('CATEGORY_NOT_FOUND')

    const b404 = await request(app).get('/api/brands/yok')
    expect(b404.status).toBe(404)
    expect(b404.body.error.code).toBe('BRAND_NOT_FOUND')

    const col404 = await request(app).get('/api/collections/yok')
    expect(col404.status).toBe(404)
    expect(col404.body.error.code).toBe('COLLECTION_NOT_FOUND')

    const r404 = await request(app).get('/api/bilinmeyen-uc')
    expect(r404.status).toBe(404)
    expect(r404.body.error.code).toBe('ROUTE_NOT_FOUND')
  })

  it('serves categories, brands, collections, campaigns, banners and stores endpoints', async () => {
    const endpoints = [
      '/api/categories',
      '/api/categories/parfum',
      '/api/brands',
      '/api/brands/atelier-botanica',
      '/api/collections',
      '/api/collections/istanbul',
      '/api/campaigns',
      '/api/banners',
      '/api/stores'
    ]

    for (const ep of endpoints) {
      const res = await request(app).get(ep)
      expect(res.status).toBe(200)
      expect(res.body.success).toBe(true)
    }
  })

  it('supports hierarchical category tree, parent-child details, and descendant product filtering', async () => {
    const treeRes = await request(app).get('/api/categories/tree')
    expect(treeRes.status).toBe(200)
    expect(treeRes.body.success).toBe(true)
    expect(treeRes.body.data.length).toBe(5)

    const parfumNode = treeRes.body.data.find((c: { slug: string }) => c.slug === 'parfum')
    expect(parfumNode).toBeDefined()
    expect(parfumNode.children.length).toBeGreaterThanOrEqual(5)
    expect(parfumNode.productCount).toBeGreaterThan(9)

    const detailRes = await request(app).get('/api/categories/parfum')
    expect(detailRes.status).toBe(200)
    expect(detailRes.body.data.parentCategory).toBeNull()
    expect(detailRes.body.data.subcategories.length).toBeGreaterThanOrEqual(5)
    expect(detailRes.body.data.products.some((p: { categorySlug: string }) => p.categorySlug === 'kadin-parfum')).toBe(
      true
    )

    const subDetailRes = await request(app).get('/api/categories/kadin-parfum')
    expect(subDetailRes.status).toBe(200)
    expect(subDetailRes.body.data.parentCategory?.slug).toBe('parfum')

    const parentFilterRes = await request(app).get('/api/products?category=parfum&limit=50')
    expect(parentFilterRes.status).toBe(200)
    expect(
      parentFilterRes.body.data.some((p: { categorySlug: string }) => p.categorySlug === 'kadin-parfum')
    ).toBe(true)
  })

  it('supports expanded collections, ?kind filter, and dynamic productCount', async () => {
    const allRes = await request(app).get('/api/collections')
    expect(allRes.status).toBe(200)
    expect(allRes.body.data.length).toBeGreaterThanOrEqual(20)

    const istanbul = allRes.body.data.find((c: { slug: string }) => c.slug === 'istanbul')
    expect(istanbul?.productCount).toBeGreaterThan(0)

    const sigRes = await request(app).get('/api/collections?kind=signature')
    expect(sigRes.status).toBe(200)
    expect(sigRes.body.data.length).toBeGreaterThanOrEqual(5)
    expect(sigRes.body.data.every((c: { kind?: string }) => c.kind === 'signature')).toBe(true)

    const bosphorusRes = await request(app).get('/api/collections/istanbul-bosphorus')
    expect(bosphorusRes.status).toBe(200)
    expect(bosphorusRes.body.data.collection.slug).toBe('istanbul-bosphorus')

    const badKind = await request(app).get('/api/collections?kind=invalid')
    expect(badKind.status).toBe(400)
    expect(badKind.body.error.code).toBe('INVALID_QUERY_PARAM')
  })

  it('supports volume and inStock filters on GET /api/products and validates invalid values', async () => {
    const filtered = await request(app).get('/api/products?volume=50&inStock=true&limit=10')
    expect(filtered.status).toBe(200)
    expect(filtered.body.data.length).toBeGreaterThan(0)
    for (const product of filtered.body.data as Array<{
      variants: Array<{ volumeMl: number; inStock: boolean }>
    }>) {
      expect(product.variants.some((v) => v.volumeMl === 50)).toBe(true)
      expect(product.variants.some((v) => v.inStock)).toBe(true)
    }

    const badVol = await request(app).get('/api/products?volume=0')
    expect(badVol.status).toBe(400)
    expect(badVol.body.error.code).toBe('INVALID_QUERY_PARAM')

    const badStock = await request(app).get('/api/products?inStock=evet')
    expect(badStock.status).toBe(400)
    expect(badStock.body.error.code).toBe('INVALID_QUERY_PARAM')
  })

  it('GET /api/search handles Turkish characters case-insensitively and /suggestions works', async () => {
    const lowerAscii = await request(app).get('/api/search?q=istanbul')
    const upperTurkish = await request(app).get('/api/search?q=' + encodeURIComponent('İSTANBUL'))
    const turkishNote = await request(app).get('/api/search?q=' + encodeURIComponent('tarcin'))

    expect(lowerAscii.status).toBe(200)
    expect(upperTurkish.status).toBe(200)
    expect(lowerAscii.body.meta.total).toBeGreaterThan(0)
    expect(lowerAscii.body.meta.total).toBe(upperTurkish.body.meta.total)
    expect(turkishNote.status).toBe(200)
    expect(turkishNote.body.meta.total).toBeGreaterThan(0)

    const sugRes = await request(app).get('/api/search/suggestions?q=' + encodeURIComponent('çırağan'))
    expect(sugRes.status).toBe(200)
    expect(sugRes.body.data.length).toBeGreaterThan(0)
  })

  it('returns 400 for invalid query parameters', async () => {
    const badPage = await request(app).get('/api/products?page=0')
    expect(badPage.status).toBe(400)
    expect(badPage.body.error.code).toBe('INVALID_QUERY_PARAM')

    const badSort = await request(app).get('/api/products?sort=random')
    expect(badSort.status).toBe(400)
    expect(badSort.body.error.code).toBe('INVALID_SORT_OPTION')

    const badPrice = await request(app).get('/api/products?minPrice=2000&maxPrice=500')
    expect(badPrice.status).toBe(400)
    expect(badPrice.body.error.code).toBe('INVALID_PRICE_RANGE')

    const badCat = await request(app).get('/api/products?category=olmayan')
    expect(badCat.status).toBe(400)
    expect(badCat.body.error.code).toBe('INVALID_CATEGORY')

    const emptySearch = await request(app).get('/api/search')
    expect(emptySearch.status).toBe(400)
    expect(emptySearch.body.error.code).toBe('MISSING_SEARCH_QUERY')
  })
})
