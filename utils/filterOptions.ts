export interface FilterOption {
  label: string
  value: string
}

export interface PriceRangeSpec {
  minPrice?: number
  maxPrice?: number
}

export const SCENT_FAMILY_OPTIONS: FilterOption[] = [
  { label: 'Oryantal', value: 'Oryantal' },
  { label: 'Çiçeksi', value: 'Çiçeksi' },
  { label: 'Turunçgil', value: 'Turunçgil' },
  { label: 'Odunsu', value: 'Odunsu' },
  { label: 'Aromatik', value: 'Aromatik' },
  { label: 'Ferah', value: 'Ferah' }
]

export const PRICE_RANGE_OPTIONS: FilterOption[] = [
  { label: '0 - 500 TL', value: '0-500' },
  { label: '500 - 1.500 TL', value: '500-1500' },
  { label: '1.500 - 3.000 TL', value: '1500-3000' },
  { label: '3.000 - 5.000 TL', value: '3000-5000' },
  { label: '5.000 TL ve üzeri', value: '5000+' }
]

export const VOLUME_FILTER_OPTIONS: FilterOption[] = [
  { label: '10 - 12 ml', value: '12' },
  { label: '50 ml', value: '50' },
  { label: '100 ml', value: '100' },
  { label: '125 ml', value: '125' },
  { label: '200 ml', value: '200' },
  { label: '250 ml', value: '250' },
  { label: '500 ml', value: '500' }
]

const PRICE_RANGE_MAP: Record<string, PriceRangeSpec> = {
  '0-500': { minPrice: 0, maxPrice: 500 },
  '500-1500': { minPrice: 500, maxPrice: 1500 },
  '1500-3000': { minPrice: 1500, maxPrice: 3000 },
  '3000-5000': { minPrice: 3000, maxPrice: 5000 },
  '5000+': { minPrice: 5000 }
}

export function parsePriceRange(key: string): PriceRangeSpec {
  return PRICE_RANGE_MAP[key] ?? {}
}
