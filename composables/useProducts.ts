import type {
  ApiResponse,
  PaginatedResponse,
  Product,
  ProductQueryParams
} from '~/types'

export function useProducts() {
  const config = useRuntimeConfig()
  const apiBase = config.public.apiBaseUrl

  async function fetchProducts(
    params: ProductQueryParams = {}
  ): Promise<PaginatedResponse<Product>> {
    return await $fetch<PaginatedResponse<Product>>(`${apiBase}/products`, {
      query: params
    })
  }

  async function fetchFeaturedProducts(): Promise<Product[]> {
    const res = await $fetch<ApiResponse<Product[]>>(`${apiBase}/products/featured`)
    return res.data
  }

  async function fetchProductById(idOrSlug: string): Promise<Product> {
    const res = await $fetch<ApiResponse<Product>>(
      `${apiBase}/products/${encodeURIComponent(idOrSlug)}`
    )
    return res.data
  }

  async function fetchRelatedProducts(idOrSlug: string): Promise<Product[]> {
    const res = await $fetch<ApiResponse<Product[]>>(
      `${apiBase}/products/${encodeURIComponent(idOrSlug)}/related`
    )
    return res.data
  }

  async function searchProducts(
    params: ProductQueryParams
  ): Promise<PaginatedResponse<Product>> {
    return await $fetch<PaginatedResponse<Product>>(`${apiBase}/search`, {
      query: params
    })
  }

  async function fetchSearchSuggestions(query: string): Promise<string[]> {
    if (query.trim().length < 2) return []
    const res = await $fetch<
      ApiResponse<Array<{ id: string; slug: string; title: string; categorySlug: string }>>
    >(`${apiBase}/search/suggestions`, {
      query: { q: query.trim() }
    })
    return Array.from(new Set(res.data.map((item) => item.title)))
  }

  return {
    fetchProducts,
    fetchFeaturedProducts,
    fetchProductById,
    fetchRelatedProducts,
    searchProducts,
    fetchSearchSuggestions
  }
}
