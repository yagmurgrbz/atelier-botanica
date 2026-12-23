import { parsePriceRange } from './filterOptions'

/** Koleksiyon listelerindeki filtre seçimleri. */
export interface ListingFilters {
  scentFamily: string
  priceRange: string
  volume: string
  inStock: boolean
}

export function emptyListingFilters(): ListingFilters {
  return { scentFamily: '', priceRange: '', volume: '', inStock: false }
}

export function listingFilterQuery(filters: ListingFilters): Record<string, string | number | undefined> {
  return {
    ...parsePriceRange(filters.priceRange),
    scentFamily: filters.scentFamily || undefined,
    volume: filters.volume ? Number(filters.volume) : undefined,
    inStock: filters.inStock ? 'true' : undefined
  }
}
