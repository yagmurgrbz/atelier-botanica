// @vitest-environment node
import { describe, it, expect } from 'vitest'
import listings from '../server-api/data/listings.json'
import products from '../server-api/data/products.json'
import { queryProducts } from '../server-api/src/services/catalogService'
import { pageItems } from '../utils/pageItems'

// Referans sitedeki liste sayfalarının ürün adetleri (2026-12-24).
const EXPECTED = {
  categories: {"kadin-parfum":45,"erkek-parfum":27,"unisex-parfum":46,"seyahat-boylari":4,"kolonyali-mendil":6,"cubuklu-oda-kokusu":38,"oda-spreyi":8,"mumlar":45,"dev-mumlar":13,"ev-aksesuarlari":3,"sivi-sabun":24,"sivi-sabun-refill":6,"el-vucut-bakimi":18,"el-kremleri":10,"dus-jelleri":19,"sac-vucut-misti":15,"sac-bakim":11,"parfum-hediye-setleri":19,"ev-kokusu-setleri":21,"kolonya-hediye-setleri":6,"banyo-vucut-setleri":8,"indirimli-hediye-setleri":35,"orijinal-boy-parfumler":29,"mini-boy-parfumler":17,"indirimli-parfumler":10,"yilbasi-ozel":18,"araba-kokusu":8,"buyuk-mumlar":9,"samdan":2,"mini-hediyeler":61,"kadinlar-icin-hediye":101,"erkekler-icin-hediye":55,"arkadasa-hediye":47,"dogum-gunu-hediyeleri":92,"avantajli-hediye-setleri":12,"luks-parfum-hediye-setleri":15,"cubuklu-oda-kokusu-515":4,"parfum":71,"kolonya":48,"ev-kokulari":107,"banyo-vucut":88,"hediye-setleri":101},
  collections: {"1895":11,"istanbul":57,"pera":11,"ciragan":4,"green-tea":11,"mandarin":12,"istanbul-golden-hour":20,"istanbul-bosphorus":36,"jcr-koleksiyonu":20,"parfum-artisanal":30,"collection-atelier":30,"bereket":15,"japon-koleksiyonu":12,"de-stress":3,"fleur-mediterraneenne":3,"menthe-aloe-vera":3,"my-beautiful-garden":9,"cologne-absolue":4,"leopard":4,"amber":7,"yasemin":1,"gul":1,"ice":2,"limon-otu-bal":10,"signature-collection":9,"apple-cinnamon":7,"chestnut-caramel":9,"greyfurt":2,"mine-cicegi-zencefil":5}
}

const ids = new Set(products.map((p) => p.id))

describe('Liste sayfalarının ürün adetleri', () => {
  it('her kategori referanstaki kadar ürün gösterir, sayfada en çok 21', () => {
    for (const [slug, total] of Object.entries(EXPECTED.categories)) {
      const { items, meta } = queryProducts({ category: slug, limit: 21 })
      expect([slug, meta.total]).toEqual([slug, total])
      expect(items.length).toBe(Math.min(21, total))
    }
  }, 30000)

  it('her koleksiyon sayfası referanstaki kadar ürün gösterir', () => {
    for (const [slug, total] of Object.entries(EXPECTED.collections)) {
      expect([slug, queryProducts({ inCollection: slug, limit: 21 }).meta.total]).toEqual([slug, total])
    }
  }, 30000)

  it('listelerde yalnızca var olan ve tekrarsız ürünler bulunur', () => {
    const groups: Record<string, string[]>[] = [listings.categories, listings.collections]
    for (const group of groups) {
      for (const list of Object.values(group)) {
        expect(new Set(list).size).toBe(list.length)
        expect(list.every((id) => ids.has(id))).toBe(true)
      }
    }
    for (const [slug, total] of Object.entries(EXPECTED.collections)) {
      const list = (listings.collections as Record<string, string[]>)[slug]
      expect([slug, list?.length]).toEqual([slug, total])
    }
  })

  it('sayfa numaraları referans biçimindedir', () => {
    expect(pageItems(1, 4)).toEqual([1, 2, null, 4])
    expect(pageItems(1, 3)).toEqual([1, 2, 3])
    expect(pageItems(3, 3)).toEqual([1, 2, 3])
  })
})
