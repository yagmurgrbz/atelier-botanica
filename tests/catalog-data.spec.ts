import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, it, expect } from 'vitest'
import products from '../server-api/data/products.json'
import categories from '../server-api/data/categories.json'
import brands from '../server-api/data/brands.json'
import collections from '../server-api/data/collections.json'
import campaigns from '../server-api/data/campaigns.json'
import banners from '../server-api/data/banners.json'
import stores from '../server-api/data/stores.json'

describe('Catalog JSON Data Integrity', () => {
  it('meets minimum counts for products, categories, brands, collections, campaigns, banners and stores', () => {
    expect(products.length).toBeGreaterThanOrEqual(100)
    expect(categories.length).toBeGreaterThanOrEqual(10)
    expect(brands.length).toBeGreaterThanOrEqual(8)
    expect(collections.length).toBeGreaterThanOrEqual(8)
    expect(campaigns.length).toBeGreaterThanOrEqual(4)
    expect(banners.length).toBeGreaterThanOrEqual(4)
    expect(stores.length).toBeGreaterThanOrEqual(4)
  })

  it('has unique product ids, slugs and variant SKUs', () => {
    const ids = new Set(products.map((p) => p.id))
    const slugs = new Set(products.map((p) => p.slug))
    const skus = new Set(products.flatMap((p) => p.variants.map((v) => v.sku)))

    expect(ids.size).toBe(products.length)
    expect(slugs.size).toBe(products.length)
    expect(skus.size).toBe(products.reduce((acc, p) => acc + p.variants.length, 0))
  })

  it('has valid foreign-key references from products to categories, brands and collections', () => {
    const categorySlugs = new Set(categories.map((c) => c.slug))
    const brandSlugs = new Set(brands.map((b) => b.slug))
    const collectionSlugs = new Set(collections.map((c) => c.slug))

    for (const product of products) {
      expect(categorySlugs.has(product.categorySlug)).toBe(true)
      expect(brandSlugs.has(product.brandSlug)).toBe(true)
      expect(collectionSlugs.has(product.collectionSlug)).toBe(true)
      expect(product.variants.length).toBeGreaterThan(0)
      expect(product.images.length).toBeGreaterThan(0)
      expect(product.scentNotes.top.length).toBeGreaterThan(0)
      expect(product.scentNotes.heart.length).toBeGreaterThan(0)
      expect(product.scentNotes.base.length).toBeGreaterThan(0)
    }
  })

  it('has existing public image files for all catalog image references', () => {
    const publicDir = resolve(__dirname, '..', 'public')
    const allImagePaths = new Set<string>([
      ...products.flatMap((p) => p.images),
      ...categories.map((c) => c.image),
      ...collections.map((c) => c.heroImage),
      ...campaigns.map((c) => c.bannerImage),
      ...banners.flatMap((b) => [b.imageDesktop, b.imageMobile])
    ])

    for (const imgPath of allImagePaths) {
      const normalized = imgPath.startsWith('/') ? imgPath.slice(1) : imgPath
      expect(existsSync(resolve(publicDir, normalized)), `Missing public asset: ${imgPath}`).toBe(true)
    }
  })
})
