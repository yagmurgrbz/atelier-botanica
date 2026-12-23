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

export interface ProductQueryParams {
  page?: number
  limit?: number
  category?: string
  brand?: string
  collection?: string
  collectionKind?: 'all' | 'creation'
  scentFamily?: string
  minPrice?: number
  maxPrice?: number
  volume?: number
  inStock?: boolean
  gender?: ProductGender
  concentration?: ProductConcentration
  longevity?: number
  isNew?: boolean
  q?: string
  sort?: ProductSortOption
}
