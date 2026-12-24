import type { FacetGroup, FacetKey, FacetSelection, Product } from '../types'
import { getDefaultVariant } from './productVariant'
import { getScentPerformance } from './productDetails'
import { matchesTurkishSearch } from '../server-api/src/utils/turkishText'

interface FacetOptionSpec {
  value: string
  label: string
}

interface FacetSpec {
  key: FacetKey
  title: string
  /** Sabit seçenek listesi; koleksiyon ve hacim veriden üretilir. */
  options: FacetOptionSpec[]
  matches: (product: Product, value: string) => boolean
}

const SCENT_FAMILIES = ['Oryantal', 'Çiçeksi', 'Turunçgil', 'Odunsu', 'Aromatik', 'Ferah', 'Gurme', 'Meyveli']

const same = (...labels: string[]): FacetOptionSpec[] => labels.map((label) => ({ value: label, label }))

// Kullanım alanı, doğası ve hediye tarzı örnek veridir: koku ailesi ve fiyattan türetilir.
const USAGE_BY_FAMILY: Record<string, string> = {
  Oryantal: 'Gece / Özel Gün',
  Odunsu: 'Gece / Özel Gün',
  Gurme: 'Gece / Özel Gün',
  Ferah: 'Günlük Kullanım',
  Turunçgil: 'Günlük Kullanım',
  Çiçeksi: 'Tüm Gün',
  Aromatik: 'Tüm Gün',
  Meyveli: 'Tüm Gün'
}

const NATURE_BY_FAMILY: Record<string, string> = {
  Oryantal: 'Sıcak',
  Gurme: 'Sıcak',
  Odunsu: 'Dengeli',
  Aromatik: 'Dengeli',
  Çiçeksi: 'Ilık',
  Meyveli: 'Ilık',
  Ferah: 'Serin',
  Turunçgil: 'Serin'
}

const PERSONAL_GIFT_MIN_PRICE = 3000

export const CONCENTRATION_PATTERNS: Record<string, RegExp> = {
  extrait: /extrait/i,
  edp: /eau de parfum|\bedp\b/i,
  kolonya: /kolonya(?!lı)|cologne(?! absolue)/i
}

function basePrice(product: Product): number {
  return getDefaultVariant(product)?.price ?? 0
}

/** "1000-2000" alt sınır dahil, üst sınır hariçtir; "6000+" üst sınırsızdır. */
export function isInPriceRange(price: number, range: string): boolean {
  const match = /^(\d+)(?:-(\d+)|\+)$/.exec(range)
  if (!match) return false
  return price >= Number(match[1]) && (match[2] === undefined || price < Number(match[2]))
}

/** Kalıcılık ve yayılma yalnızca tene uygulanan kokularda anlamlıdır. */
function wearableScent(product: Product) {
  const info = getScentPerformance(product)
  return info && info.longevityLabel !== 'Ortamda Kalıcı' ? info : null
}

function hasCategory(product: Product, slug: string): boolean {
  return product.categorySlug === slug || (product.extraCategorySlugs?.includes(slug) ?? false)
}

/** Sıra, referans sitedeki filtre panelinin sırasıdır. */
export const FACETS: FacetSpec[] = [
  {
    key: 'longevity',
    title: 'Kalıcılık',
    options: [
      { value: '3', label: 'Orta' },
      { value: '4', label: 'Orta – Yüksek' },
      { value: '5', label: 'Yüksek' }
    ],
    matches: (p, v) => String(wearableScent(p)?.longevityLevel) === v
  },
  { key: 'collection', title: 'Koleksiyon', options: [], matches: (p, v) => p.collectionSlug === v },
  {
    key: 'usage',
    title: 'Kullanım Alanı',
    options: same('Günlük Kullanım', 'Tüm Gün', 'Gece / Özel Gün'),
    matches: (p, v) => getScentPerformance(p) !== null && USAGE_BY_FAMILY[p.scentFamily] === v
  },
  { key: 'isNew', title: 'Yeni', options: [{ value: 'true', label: 'Evet' }], matches: (p, v) => String(p.isNew) === v },
  {
    key: 'nature',
    title: 'Doğası',
    options: same('Sıcak', 'Ilık', 'Dengeli', 'Serin'),
    matches: (p, v) => getScentPerformance(p) !== null && NATURE_BY_FAMILY[p.scentFamily] === v
  },
  {
    key: 'scentFamily',
    title: 'Koku Karakteri',
    options: same(...SCENT_FAMILIES),
    // Bilinen adlarda doğrudan karşılaştırılır; Türkçe harf dönüşümü yalnızca elle yazılan değerlerde çalışır.
    matches: (p, v) => (SCENT_FAMILIES.includes(v) ? p.scentFamily === v : matchesTurkishSearch(p.scentFamily, v))
  },
  {
    key: 'giftStyle',
    title: 'Hediye Tarzı',
    options: same('Özel & Kişisel', 'Zamansız'),
    matches: (p, v) =>
      getScentPerformance(p) !== null &&
      (basePrice(p) >= PERSONAL_GIFT_MIN_PRICE ? 'Özel & Kişisel' : 'Zamansız') === v
  },
  {
    key: 'concentration',
    title: 'Koku Konsantresi',
    options: [
      { value: 'extrait', label: 'Extrait de Parfum' },
      { value: 'edp', label: 'Eau de Parfum' },
      { value: 'kolonya', label: 'Kolonya 80°' }
    ],
    matches: (p, v) => CONCENTRATION_PATTERNS[v]?.test(p.title) ?? false
  },
  {
    key: 'gender',
    title: 'Cinsiyet',
    options: [
      { value: 'unisex', label: 'Unisex' },
      { value: 'kadin', label: 'Kadın' },
      { value: 'erkek', label: 'Erkek' }
    ],
    matches: (p, v) => hasCategory(p, `${v}-parfum`)
  },
  {
    key: 'sillage',
    title: 'Yayılma',
    options: [
      { value: '4', label: 'Belirgin' },
      { value: '3', label: 'Dengeli' },
      { value: '2', label: 'Ferah & Yumuşak' }
    ],
    matches: (p, v) => String(wearableScent(p)?.sillageLevel) === v
  },
  {
    key: 'priceRange',
    title: 'Fiyat',
    options: [
      { value: '0-1000', label: '₺ 1.000 altı' },
      { value: '1000-2000', label: '₺ 1.000 - 2.000' },
      { value: '2000-3000', label: '₺ 2.000 - 3.000' },
      { value: '3000-4000', label: '₺ 3.000 - 4.000' },
      { value: '4000-5000', label: '₺ 4.000 - 5.000' },
      { value: '5000-6000', label: '₺ 5.000 - 6.000' },
      { value: '6000+', label: '₺ 6.000 üzeri' }
    ],
    matches: (p, v) => isInPriceRange(basePrice(p), v)
  },
  {
    key: 'volume',
    title: 'Hacim',
    options: [],
    matches: (p, v) => p.variants.some((variant) => variant.volumeMl === Number(v))
  }
]

/** Bir grubun içindeki seçimler "veya", gruplar arası "ve" ile birleşir. */
export function matchesFacets(product: Product, selection: FacetSelection, skip?: FacetKey): boolean {
  return FACETS.every((facet) => {
    if (facet.key === skip) return true
    const selected = selection[facet.key]
    if (!selected || selected.length === 0) return true
    return selected.some((value) => facet.matches(product, value))
  })
}

/**
 * Her seçeneğin sayısı, diğer gruplardaki seçimler uygulanarak hesaplanır;
 * böylece sıfır sonuç verecek seçenek listelenmez.
 */
export function buildFacetGroups(
  scope: Product[],
  selection: FacetSelection,
  collectionNames: Map<string, string>
): FacetGroup[] {
  return FACETS.map((facet) => {
    const candidates = scope.filter((p) => matchesFacets(p, selection, facet.key))
    const selected = selection[facet.key] ?? []
    let specs = facet.options
    if (facet.key === 'collection') {
      specs = [...collectionNames].map(([value, label]) => ({ value, label }))
    }
    if (facet.key === 'volume') {
      specs = selected.map((value) => ({ value, label: `${value} ml` }))
    }
    // Menü bağlantısıyla gelen özel fiyat aralığı da listede kalsın ki kaldırılabilsin.
    if (facet.key === 'priceRange') {
      const extra = selected.filter((value) => !specs.some((s) => s.value === value))
      specs = [...specs, ...extra.map((value) => ({ value, label: `₺ ${value.replace('-', ' - ')}` }))]
    }
    const options = specs
      .map((option) => ({ ...option, count: candidates.filter((p) => facet.matches(p, option.value)).length }))
      .filter((option) => option.count > 0 || selected.includes(option.value))
    return { key: facet.key, title: facet.title, options }
  }).filter((group) => group.options.length > 0)
}
