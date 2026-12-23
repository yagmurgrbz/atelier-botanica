import type { FacetKey, FacetSelection, ProductSortOption } from '../types'

export const FACET_KEYS: readonly FacetKey[] = [
  'longevity',
  'collection',
  'usage',
  'isNew',
  'nature',
  'scentFamily',
  'giftStyle',
  'concentration',
  'gender',
  'sillage',
  'priceRange',
  'volume'
]

/** Sıra ve adlar referans sitedeki sıralama menüsüyle aynıdır. */
export const SORT_CHOICES: ReadonlyArray<{ value: ProductSortOption; label: string }> = [
  { value: 'newest', label: 'Yeni Gelenler' },
  { value: 'featured', label: 'Varsayılan' },
  { value: 'price_asc', label: 'Artan Fiyat' },
  { value: 'price_desc', label: 'Azalan Fiyat' }
]

export function readList(value: unknown): string[] {
  if (typeof value !== 'string') return []
  return value.split(',').map((part) => part.trim()).filter((part) => part.length > 0)
}

export function readSelection(query: Record<string, unknown>): FacetSelection {
  const selection: FacetSelection = {}
  for (const key of FACET_KEYS) {
    const values = readList(query[key])
    if (values.length > 0) selection[key] = values
  }
  return selection
}

export function selectionQuery(selection: FacetSelection): Record<string, string> {
  return Object.fromEntries(
    FACET_KEYS.flatMap((key) => {
      const values = selection[key]
      return values && values.length > 0 ? [[key, values.join(',')]] : []
    })
  )
}

export function toggleValue(values: string[] | undefined, value: string): string[] {
  const current = values ?? []
  return current.includes(value) ? current.filter((v) => v !== value) : [...current, value]
}

export function readSort(value: unknown): ProductSortOption {
  const known: readonly string[] = ['featured', 'newest', 'price_asc', 'price_desc', 'rating_desc']
  return typeof value === 'string' && known.includes(value) ? (value as ProductSortOption) : 'featured'
}

export function readPage(value: unknown): number {
  const num = Number(value)
  return Number.isInteger(num) && num >= 1 ? num : 1
}
