export interface ApiError {
  code: string
  message: string
  details?: Record<string, string>
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  error?: ApiError
}

export interface PaginationMeta {
  facets?: FacetGroup[]
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface PaginatedResponse<T> {
  success: boolean
  data: T[]
  meta: PaginationMeta
  error?: ApiError
}

export type ProductSortOption =
  | 'featured'
  | 'newest'
  | 'price_asc'
  | 'price_desc'
  | 'rating_desc'

export type ProductGender = 'kadin' | 'erkek' | 'unisex'
export type ProductConcentration = 'extrait' | 'edp' | 'kolonya'

export type FacetKey =
  | 'longevity'
  | 'collection'
  | 'usage'
  | 'isNew'
  | 'nature'
  | 'scentFamily'
  | 'giftStyle'
  | 'concentration'
  | 'gender'
  | 'sillage'
  | 'priceRange'
  | 'volume'

export type FacetSelection = Partial<Record<FacetKey, string[]>>

export interface FacetGroup {
  key: FacetKey
  title: string
  options: Array<{ value: string; label: string; count: number }>
}

export interface ProductQueryParams {
  page?: number
  limit?: number
  category?: string
  brand?: string
  collectionKind?: 'all' | 'creation'
  /** Koleksiyon sayfasının listesi (filtre olan `collection`'dan farklıdır). */
  inCollection?: string
  minPrice?: number
  maxPrice?: number
  inStock?: boolean
  facets?: FacetSelection
  q?: string
  sort?: ProductSortOption
}
