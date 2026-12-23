import { describe, expect, it } from 'vitest'
import categories from '../server-api/data/categories.json'
import collections from '../server-api/data/collections.json'
import products from '../server-api/data/products.json'
import legacy from './fixtures/legacy-products.json'
import { queryProducts } from '../server-api/src/services/catalogService'
import { parseProductQuery } from '../server-api/src/utils/queryParser'
import { DESKTOP_NAV_ITEMS } from '../utils/navigationData'
import { BLOG_POSTS } from '../utils/blogPosts'
import { INFO_PAGES } from '../utils/infoPages'
import footerSource from '../components/organisms/AppFooter.vue?raw'

const links = DESKTOP_NAV_ITEMS.flatMap((item) => [
  item.to,
  ...(item.promoLink ? [item.promoLink] : []),
  ...(item.columns?.flatMap((column) => column.links.map((link) => link.to)) ?? [])
])

describe('Menü bağlantıları', () => {
  it('her bağlantı katalogda var olan bir hedefe gider', () => {
    const targets = new Set([
      '/campaigns',
      '/collections',
      '/gift-finder',
      ...categories.map((c) => `/category/${c.slug}`),
      ...collections.map((c) => `/collections/${c.slug}`),
      ...products.map((p) => `/product/${p.id}`)
    ])
    for (const link of links) {
      expect(targets.has(link.split('?')[0] ?? ''), link).toBe(true)
    }
  })
})

describe('Alt bilgi ve içerik bağlantıları', () => {
  it('footer içindeki içerik bağlantılarının sayfası vardır', () => {
    const known = new Set([
      '/blog',
      ...INFO_PAGES.map((p) => `/info/${p.slug}`),
      ...BLOG_POSTS.map((p) => `/blog/${p.slug}`)
    ])
    const used = [...footerSource.matchAll(/to: '(\/(?:info|blog)[^']*)'/g)].map((m) => m[1] ?? '')
    expect(used.length).toBeGreaterThan(8)
    for (const link of used) expect(known.has(link), link).toBe(true)
  })
})

describe('Çoklu kategori ve yeni filtreler', () => {
  const list = (query: Record<string, unknown>) =>
    queryProducts(parseProductQuery({ limit: '50', ...query }))

  it('ek kategorideki ürün o kategoride listelenir', () => {
    const result = list({ category: 'yilbasi-ozel' })
    expect(result.items.some((p) => p.categorySlug === 'mumlar' || p.categorySlug === 'buyuk-mumlar')).toBe(true)
  })

  it('konsantrasyon, cinsiyet ve kalıcılık filtreleri sonuç döndürür', () => {
    for (const p of list({ concentration: 'extrait' }).items) expect(p.title).toMatch(/extrait/i)
    expect(list({ concentration: 'extrait' }).meta.total).toBeGreaterThan(0)
    expect(list({ gender: 'kadin' }).meta.total).toBeGreaterThan(0)
    expect(list({ category: 'parfum', longevity: '5' }).meta.total).toBeGreaterThan(0)
  })

  it('geçersiz filtre değeri reddedilir', () => {
    expect(() => parseProductQuery({ gender: 'x' })).toThrow()
  })

  it('şablon sözcüklü ürün adı kalmaz', () => {
    const filler = /(İmza Özü|Gece İksiri|Botanik Seçki|Altın Seri|Klasik Formül|Zarif Esinti|Kadife Doku)/
    expect(products.filter((p) => filler.test(p.title)).map((p) => p.title)).toEqual([])
  })
})

describe('Eski ürün kimlikleri (favori ve sipariş bütünlüğü)', () => {
  it('ilk 355 ürünün kategorisi, koleksiyonu, adresi ve varyantları değişmez', () => {
    const current = new Map(products.map((p) => [p.id, p]))
    for (const old of legacy) {
      const product = current.get(old.id)
      expect(
        product && {
          id: product.id,
          slug: product.slug,
          categorySlug: product.categorySlug,
          collectionSlug: product.collectionSlug,
          variants: product.variants.map((v) => [v.id, v.volumeMl, v.price, v.sku])
        },
        old.id
      ).toEqual(old)
    }
  })
})
