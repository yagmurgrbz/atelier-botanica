// @vitest-environment node
import { describe, it, expect } from 'vitest'
import productsData from '../server-api/data/products.json'
import categoriesData from '../server-api/data/categories.json'
import collectionsData from '../server-api/data/collections.json'
import { queryProducts } from '../server-api/src/services/catalogService'
import { parseProductQuery } from '../server-api/src/utils/queryParser'
import { getDefaultVariant } from '../utils/productVariant'
import { isInPriceRange } from '../utils/facets'
import type { Product, ProductQueryParams } from '../types'

const products: Product[] = productsData
const price = (p: Product): number => getDefaultVariant(p)?.price ?? 0
const query = (raw: Record<string, string>): ProductQueryParams => parseProductQuery({ limit: '50', ...raw })

/** Tüm sayfaları gezip sonuçların tamamını döndürür. */
function all(raw: Record<string, string>): Product[] {
  const first = queryProducts(query(raw))
  const items = [...first.items]
  for (let page = 2; page <= first.meta.totalPages; page += 1) {
    items.push(...queryProducts(query({ ...raw, page: String(page) })).items)
  }
  return items
}

const scopes: Record<string, string>[] = [
  {},
  ...categoriesData.map((c) => ({ category: c.slug })),
  ...collectionsData.map((c) => ({ collection: c.slug }))
]

describe('Her kategori ve koleksiyonda filtre ve sıralama', () => {
  it('listelenen her seçenek, yanında yazan sayıda ürün getirir', () => {
    const wrong: string[] = []
    for (const scope of scopes) {
      for (const group of queryProducts(query(scope)).meta.facets ?? []) {
        // Koleksiyon sayfasında koleksiyon grubu gizlidir.
        if (scope.collection && group.key === 'collection') continue
        for (const option of group.options) {
          const total = queryProducts(query({ ...scope, [group.key]: option.value })).meta.total
          if (total !== option.count || total === 0) {
            wrong.push(`${JSON.stringify(scope)} ${group.key}=${option.value}: ${option.count}/${total}`)
          }
        }
      }
    }
    expect(wrong).toEqual([])
  }, 60000)

  it('veriden doğrudan denetlenebilen filtreler yalnızca uyan ürünleri getirir', () => {
    for (const range of ['0-1000', '1000-2000', '6000+']) {
      expect(all({ priceRange: range }).every((p) => isInPriceRange(price(p), range))).toBe(true)
    }
    for (const gender of ['kadin', 'erkek', 'unisex']) {
      const slug = `${gender}-parfum`
      const expected = products.filter((p) => p.categorySlug === slug || p.extraCategorySlugs?.includes(slug))
      expect(all({ gender }).map((p) => p.id).sort()).toEqual(expected.map((p) => p.id).sort())
    }
    expect(all({ isNew: 'true' }).length).toBe(products.filter((p) => p.isNew).length)
    expect(all({ scentFamily: 'Odunsu' }).every((p) => p.scentFamily === 'Odunsu')).toBe(true)
  })

  it('aynı gruptaki iki seçim birleşir, farklı gruplar kesişir', () => {
    const woody = all({ scentFamily: 'Odunsu' }).length
    const fresh = all({ scentFamily: 'Ferah' }).length
    expect(all({ scentFamily: 'Odunsu,Ferah' }).length).toBe(woody + fresh)
    const both = all({ scentFamily: 'Odunsu', category: 'parfum' })
    expect(both.every((p) => p.scentFamily === 'Odunsu')).toBe(true)
    expect(both.length).toBeLessThan(woody)
  })

  it('sıralama tüm sayfalar boyunca doğrudur ve ürün kaybetmez', () => {
    for (const scope of scopes) {
      const total = queryProducts(query(scope)).meta.total
      const ascending = all({ ...scope, sort: 'price_asc' })
      const descending = all({ ...scope, sort: 'price_desc' })
      const newest = all({ ...scope, sort: 'newest' })
      expect(new Set(ascending.map((p) => p.id)).size).toBe(total)
      expect(ascending.map(price)).toEqual(ascending.map(price).sort((a, b) => a - b))
      expect(descending.map(price)).toEqual(descending.map(price).sort((a, b) => b - a))
      const dates = newest.map((p) => Date.parse(p.createdAt))
      expect(dates).toEqual([...dates].sort((a, b) => b - a))
    }
  }, 60000)

  it('boş kategori yoktur', () => {
    const empty = scopes.filter((scope) => queryProducts(query(scope)).meta.total === 0)
    expect(empty).toEqual([])
  })
})
