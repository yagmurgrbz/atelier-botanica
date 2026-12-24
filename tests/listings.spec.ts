// @vitest-environment node
import { describe, it, expect } from 'vitest'
import curatedData from '../server-api/data/listings.json'
import productsData from '../server-api/data/products.json'
import categoriesData from '../server-api/data/categories.json'
import collectionsData from '../server-api/data/collections.json'
import { queryProducts, getAllCategories } from '../server-api/src/services/catalogService'
import { parseProductQuery } from '../server-api/src/utils/queryParser'
import { pageItems } from '../utils/pageItems'
import type { Product } from '../types'

const products: Product[] = productsData
const curated: Partial<Record<string, string[]>> = curatedData

/** Sitede kullanılan sayfa boyuyla (21) bütün sayfaları gezer. */
function list(raw: Record<string, string>): { items: Product[]; total: number } {
  const first = queryProducts(parseProductQuery({ ...raw, limit: '21' }))
  const items = [...first.items]
  for (let page = 2; page <= first.meta.totalPages; page += 1) {
    const next = queryProducts(parseProductQuery({ ...raw, limit: '21', page: String(page) }))
    expect(next.items.length).toBeLessThanOrEqual(21)
    items.push(...next.items)
  }
  return { items, total: first.meta.total }
}

const inCategory = new Map(categoriesData.map((c) => [c.slug, new Set(list({ category: c.slug }).items.map((p) => p.id))]))

describe('Kategori ve koleksiyon üyeliği', () => {
  it('her ürün kendi kategorisinde, ek kategorilerinde ve koleksiyonunda görünür', () => {
    const hidden = products.flatMap((p) =>
      [p.categorySlug, ...(p.extraCategorySlugs ?? [])]
        .filter((slug) => !inCategory.get(slug)?.has(p.id))
        .map((slug) => `${p.id} ${slug}`)
    )
    expect(hidden).toEqual([])
    for (const c of collectionsData) {
      const expected = products.filter((p) => p.collectionSlug === c.slug).length
      expect([c.slug, list({ collection: c.slug }).total]).toEqual([c.slug, expected])
    }
  })

  it('sayfalar toplam sayıyı eksiksiz ve tekrarsız verir, menüdeki sayı aynıdır', () => {
    for (const category of getAllCategories()) {
      const { items, total } = list({ category: category.slug })
      expect([category.slug, items.length, new Set(items.map((p) => p.id)).size]).toEqual([category.slug, total, total])
      expect([category.slug, category.productCount]).toEqual([category.slug, total])
    }
  }, 30000)

  it('boy, indirim ve mum sayfaları kurala uyan ürünleri içerir', () => {
    const members = (slug: string): Product[] => products.filter((p) => inCategory.get(slug)?.has(p.id))
    for (const slug of ['buyuk-mumlar', 'dev-mumlar']) {
      expect(members(slug).every((p) => inCategory.get('mumlar')?.has(p.id))).toBe(true)
    }
    const large = members('orijinal-boy-parfumler')
    expect(large.every((p) => p.variants.some((v) => (v.volumeMl ?? 0) >= 50))).toBe(true)
    const discounted = members('indirimli-parfumler').filter((p) => p.categorySlug !== 'indirimli-parfumler')
    expect(discounted.every((p) => p.variants.some((v) => (v.compareAtPrice ?? 0) > v.price))).toBe(true)
  })

  it('elle seçilen hediye ekleri var olan, tekrarsız ve cinsiyete uygun ürünlerdir', () => {
    const only = (p: Product, gender: string, other: string): boolean => {
      const slugs = [p.categorySlug, ...(p.extraCategorySlugs ?? [])]
      return slugs.includes(`${other}-parfum`) && !slugs.includes(`${gender}-parfum`) && !slugs.includes('unisex-parfum')
    }
    for (const [slug, ids] of Object.entries(curatedData)) {
      expect(new Set(ids).size).toBe(ids.length)
      expect(ids.every((id) => products.some((p) => p.id === id))).toBe(true)
      expect(curated[slug]?.length).toBeGreaterThan(0)
    }
    const added = (slug: string): Product[] => products.filter((p) => curated[slug]?.includes(p.id))
    expect(added('kadinlar-icin-hediye').filter((p) => only(p, 'kadin', 'erkek'))).toEqual([])
    expect(added('erkekler-icin-hediye').filter((p) => only(p, 'erkek', 'kadin'))).toEqual([])
  })

  it('sayfa numaraları referans biçimindedir', () => {
    expect(pageItems(1, 4)).toEqual([1, 2, null, 4])
    expect(pageItems(1, 3)).toEqual([1, 2, 3])
    expect(pageItems(3, 3)).toEqual([1, 2, 3])
  })
})
