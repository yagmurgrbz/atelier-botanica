import { defineStore } from 'pinia'
import { ref } from 'vue'
import type {
  ApiResponse,
  Banner,
  Brand,
  Campaign,
  Category,
  Collection,
  StoreLocation
} from '~/types'

export const useCatalogStore = defineStore('catalog', () => {
  const categories = ref<Category[]>([])
  const brands = ref<Brand[]>([])
  const collections = ref<Collection[]>([])
  const campaigns = ref<Campaign[]>([])
  const banners = ref<Banner[]>([])
  const stores = ref<StoreLocation[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  const loaded = ref(false)

  async function fetchNavigationData(force = false): Promise<void> {
    if (loaded.value && !force) return
    const config = useRuntimeConfig()
    const apiBase = config.public.apiBaseUrl
    loading.value = true
    error.value = null

    try {
      const [catRes, brandRes, colRes] = await Promise.all([
        $fetch<ApiResponse<Category[]>>(`${apiBase}/categories`),
        $fetch<ApiResponse<Brand[]>>(`${apiBase}/brands`),
        $fetch<ApiResponse<Collection[]>>(`${apiBase}/collections`)
      ])
      categories.value = catRes.data
      brands.value = brandRes.data
      collections.value = colRes.data
      loaded.value = true
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Katalog verileri yüklenemedi.'
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    categories,
    brands,
    collections,
    campaigns,
    banners,
    stores,
    loading,
    error,
    loaded,
    fetchNavigationData
  }
})
