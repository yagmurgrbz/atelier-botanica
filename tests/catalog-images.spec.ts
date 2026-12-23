import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import productsData from '../server-api/data/products.json'
import type { Product } from '../types'

const products = productsData as unknown as Product[]
const root = resolve(__dirname, '..')

/** `/images/products/perfume-3-detail.jpg` → `perfume` */
const familyOf = (path: string): string =>
  path.split('/').pop()!.replace(/\.jpg$/, '').replace(/-(detail|close)$/, '').replace(/-\d+$/, '')
const baseOf = (path: string): string => path.replace(/(-(detail|close))?\.jpg$/, '')

const GIFTS = ['gift-perfume', 'gift-home', 'gift-cologne', 'gift-bath', 'gift-mini', 'gift-closed', 'gift-set']

/** Ürünün ne olduğuna göre gösterilmesine izin verilen görsel aileleri. */
function allowedFamilies(product: Product): string[] {
  const { categorySlug: category, title } = product
  if (['parfum', 'kadin-parfum', 'erkek-parfum', 'unisex-parfum', 'nis-parfum'].includes(category)) return ['perfume']
  if (category === 'el-kremleri') return ['hand-cream']
  if (category === 'sivi-sabun' || category === 'sivi-sabun-refill') return ['liquid-soap']
  if (category === 'kati-sabun') return ['soap-bar']
  // Şamdan ve aksesuar görselleri üretilene kadar mum görselleri kullanılır (docs/gorsel-uretim-istemleri.md).
  if (category === 'samdan') return ['candle']
  if (category === 'ev-aksesuarlari') return ['candle', 'diffuser']
  if (/Mendil/i.test(title)) return ['wipes']
  if (/Seti?\b|Kit\b|Kutu|İkili|Calendar|Collection$/i.test(title)) return [...GIFTS, 'perfume']
  if (/Araba/i.test(title)) return ['car']
  if (/Mum\b|Candle/i.test(title)) return ['candle']
  if (/Çubuklu|Difüzör|Diffuser/i.test(title)) return ['diffuser']
  if (/Kolonya|Cologne/i.test(title) && /kolonya/.test(category)) return ['cologne']
  if (/Mist|Misti|Vücut Spreyi|Saç Parfümü/i.test(title)) return ['hair-mist']
  if (/Sprey|Parfümü/i.test(title) && /Oda|Ortam|Ev |Yastık|Çamaşır/i.test(title)) return ['room-spray']
  if (/Şampuan|Saç Kremi/i.test(title)) return ['shampoo']
  if (/El Kremi/i.test(title)) return ['hand-cream']
  if (/Duş/i.test(title)) return ['shower-gel', 'liquid-soap']
  if (/Losyon|Vücut Kremi|Vücut Yağı/i.test(title)) return ['body-lotion', 'hand-cream']

  const byCategory: Record<string, string[]> = {
    'orijinal-boy-parfumler': ['perfume'],
    'indirimli-parfumler': ['perfume'],
    'seyahat-boylari': ['perfume-travel', 'perfume'],
    'mini-boy-parfumler': ['perfume-travel', 'perfume'],
    'mini-hediyeler': [...GIFTS, 'perfume'],
    kolonya: ['cologne'],
    'klasik-kolonya': ['cologne'],
    'imza-kolonya': ['cologne'],
    'cubuklu-oda-kokusu': ['diffuser'],
    'cubuklu-oda-kokusu-515': ['diffuser'],
    'ev-kokulari': ['diffuser'],
    'oda-spreyi': ['room-spray'],
    'araba-kokusu': ['car'],
    mumlar: ['candle'],
    'dev-mumlar': ['candle'],
    'buyuk-mumlar': ['candle'],
    'banyo-vucut': ['shower-gel', 'liquid-soap'],
    'el-vucut-bakimi': ['body-lotion', 'hand-cream'],
    'sac-bakim': ['hair-mist'],
    'sac-vucut-misti': ['hair-mist']
  }
  return byCategory[category] ?? [...GIFTS, 'perfume']
}

const referenced = [...new Set(products.flatMap((product) => product.images))]

describe('Ürün görselleri', () => {
  it('her görsel yolu var olan, geçerli bir JPEG dosyasıdır', () => {
    for (const image of referenced) {
      expect(image).toMatch(/^\/images\/products\/[a-z0-9-]+\.jpg$/)
      const file = resolve(root, 'public', image.slice(1))
      expect(existsSync(file), image).toBe(true)
      expect([...readFileSync(file).subarray(0, 3)], image).toEqual([0xff, 0xd8, 0xff])
    }
  })

  it('her ürünün görselleri ürün türüyle uyumludur', () => {
    const mismatches = products.flatMap((product) => {
      const allowed = allowedFamilies(product)
      const wrong = product.images.filter((image) => !allowed.includes(familyOf(image)))
      return wrong.length ? [`${product.id} ${product.title}: ${wrong.join(', ')}`] : []
    })
    expect(mismatches).toEqual([])
  })

  it('bir ürünün galerisi tek bir ürün fotoğrafının üç farklı görünümüdür', () => {
    for (const product of products) {
      expect(new Set(product.images).size, product.id).toBe(3)
      expect(new Set(product.images.map(baseOf)).size, product.id).toBe(1)
    }
  })

  it('public altındaki tüm görseller Git tarafından takip edilir', () => {
    const untracked = execFileSync('git', ['ls-files', '--others', '--exclude-standard', 'public'], { cwd: root, encoding: 'utf-8' })
    const ignored = execFileSync('git', ['ls-files', '--others', '--ignored', '--exclude-standard', 'public'], { cwd: root, encoding: 'utf-8' })
    expect([untracked.trim(), ignored.trim()]).toEqual(['', ''])
  })
})
