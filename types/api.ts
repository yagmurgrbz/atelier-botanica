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

export interface ProductQueryParams {
  page?: number
  limit?: number
  category?: string
  brand?: string
  collection?: string
  scentFamily?: string
  minPrice?: number
  maxPrice?: number
  volume?: number
  inStock?: boolean
  q?: string
  sort?: ProductSortOption
}
