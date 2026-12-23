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
  it('meets target catalog scope and minimum counts for products, categories, brands, collections, campaigns, banners and stores', () => {
    expect(products.length).toBeGreaterThanOrEqual(353)
    expect(categories.length).toBeGreaterThanOrEqual(30)
    expect(brands.length).toBeGreaterThanOrEqual(8)
    expect(collections.length).toBeGreaterThanOrEqual(26)
    expect(campaigns.length).toBeGreaterThanOrEqual(4)
    expect(banners.length).toBeGreaterThanOrEqual(4)
    expect(stores.length).toBeGreaterThanOrEqual(4)
  })

  it('has unique product ids, slugs, titles, variant ids and variant SKUs', () => {
    const ids = new Set(products.map((p) => p.id))
    const slugs = new Set(products.map((p) => p.slug))
    const titles = new Set(products.map((p) => p.title))
    const variantIds = new Set(products.flatMap((p) => p.variants.map((v) => v.id)))
    const skus = new Set(products.flatMap((p) => p.variants.map((v) => v.sku)))

    expect(ids.size).toBe(products.length)
    expect(slugs.size).toBe(products.length)
    expect(titles.size).toBe(products.length)
    const totalVariants = products.reduce((acc, p) => acc + p.variants.length, 0)
    expect(variantIds.size).toBe(totalVariants)
    expect(skus.size).toBe(totalVariants)
  })

  it('has valid foreign-key references from products to categories, brands and collections', () => {
    const categorySlugs = new Set(categories.map((c) => c.slug))
    const brandSlugs = new Set(brands.map((b) => b.slug))
    const collectionSlugs = new Set(collections.map((c) => c.slug))

    for (const product of products) {
      expect(categorySlugs.has(product.categorySlug)).toBe(true)
      for (const extra of product.extraCategorySlugs ?? []) {
        expect(categorySlugs.has(extra), `${product.id}: ${extra}`).toBe(true)
        expect(extra).not.toBe(product.categorySlug)
      }
      expect(brandSlugs.has(product.brandSlug)).toBe(true)
      expect(collectionSlugs.has(product.collectionSlug)).toBe(true)
      expect(product.variants.length).toBeGreaterThan(0)
      expect(product.images.length).toBeGreaterThanOrEqual(3)
      expect(new Set(product.images).size).toBeGreaterThanOrEqual(2)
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

  it('has unique category ids/slugs, valid parentSlug references, and no circular hierarchy', () => {
    const catIds = new Set(categories.map((c) => c.id))
    const catSlugs = new Set(categories.map((c) => c.slug))
    expect(catIds.size).toBe(categories.length)
    expect(catSlugs.size).toBe(categories.length)
    expect(categories.length).toBeGreaterThanOrEqual(25)

    const parentBySlug = new Map(categories.map((c) => [c.slug, c.parentSlug]))
    for (const cat of categories) {
      if (cat.parentSlug) {
        expect(catSlugs.has(cat.parentSlug), `Invalid parentSlug: ${cat.parentSlug}`).toBe(true)
        expect(cat.parentSlug).not.toBe(cat.slug)
      }

      const visited = new Set<string>([cat.slug])
      let cursor = cat.parentSlug
      while (cursor) {
        expect(visited.has(cursor), `Circular category hierarchy at: ${cursor}`).toBe(false)
        visited.add(cursor)
        cursor = parentBySlug.get(cursor)
      }
    }
  })

  it('has unique collection ids and slugs covering signature, collection and creation groups, and products in every category and collection', () => {
    const colIds = new Set(collections.map((c) => c.id))
    const colSlugs = new Set(collections.map((c) => c.slug))
    expect(colIds.size).toBe(collections.length)
    expect(colSlugs.size).toBe(collections.length)
    expect(collections.length).toBeGreaterThanOrEqual(20)

    const usedCatSlugs = new Set(
      products.flatMap((p) => [p.categorySlug, ...(p.extraCategorySlugs ?? [])])
    )
    const usedColSlugs = new Set(products.map((p) => p.collectionSlug))
    for (const cat of categories) {
      expect(usedCatSlugs.has(cat.slug), `Category has 0 products: ${cat.slug}`).toBe(true)
    }
    for (const col of collections) {
      expect(usedColSlugs.has(col.slug), `Collection has 0 products: ${col.slug}`).toBe(true)
    }
  })

  it('has coherent category-matched product gallery images without cross-category leaks', () => {
    const perfumeCats = new Set(['parfum', 'kadin-parfum', 'erkek-parfum', 'unisex-parfum', 'nis-parfum'])
    for (const prod of products) {
      if (perfumeCats.has(prod.categorySlug)) {
        for (const img of prod.images) {
          expect(img).toMatch(/\/images\/products\/perfume-([1-9]|1[0-2])(-detail|-close)?\.jpg$/)
        }
      }
      if (prod.categorySlug === 'el-kremleri') {
        for (const img of prod.images) {
          expect(img).toMatch(/\/images\/products\/hand-cream(-2)?(-detail|-close)?\.jpg$/)
        }
      }
      if (prod.categorySlug === 'sivi-sabun' || prod.categorySlug === 'sivi-sabun-refill') {
        for (const img of prod.images) {
          expect(img).toMatch(/\/images\/products\/liquid-soap(-2|-3)?(-detail|-close)?\.jpg$/)
        }
      }
    }
  })
})
