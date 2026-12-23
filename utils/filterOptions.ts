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
  { label: 'Ferah', value: 'Ferah' },
  { label: 'Gurme', value: 'Gurme' },
  { label: 'Meyveli', value: 'Meyveli' }
]

export const PRICE_RANGE_OPTIONS: FilterOption[] = [
  { label: '0 - 500 TL', value: '0-500' },
  { label: '500 - 1.500 TL', value: '500-1500' },
  { label: '1.500 - 3.000 TL', value: '1500-3000' },
  { label: '3.000 - 5.000 TL', value: '3000-5000' },
  { label: '5.000 TL ve üzeri', value: '5000+' },
  { label: '0 - 4.000 TL', value: '0-4000' },
  { label: '4.000 - 6.000 TL', value: '4000-6000' },
  { label: '6.000 TL ve üzeri', value: '6000+' }
]

export const GENDER_OPTIONS: FilterOption[] = [
  { label: 'Kadın', value: 'kadin' },
  { label: 'Erkek', value: 'erkek' },
  { label: 'Unisex', value: 'unisex' }
]

export const CONCENTRATION_OPTIONS: FilterOption[] = [
  { label: 'Extrait de Parfum', value: 'extrait' },
  { label: 'Eau de Parfum', value: 'edp' },
  { label: 'Kolonya 80°', value: 'kolonya' }
]

export const LONGEVITY_OPTIONS: FilterOption[] = [
  { label: 'Çok Yüksek', value: '5' },
  { label: 'Yüksek', value: '4' },
  { label: 'Orta', value: '3' }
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
  '5000+': { minPrice: 5000 },
  '0-4000': { minPrice: 0, maxPrice: 4000 },
  '4000-6000': { minPrice: 4000, maxPrice: 6000 },
  '6000+': { minPrice: 6000 }
}

export function parsePriceRange(key: string): PriceRangeSpec {
  return PRICE_RANGE_MAP[key] ?? {}
}
