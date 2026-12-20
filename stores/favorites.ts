import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

const FAVORITES_STORAGE_KEY = 'ar_favorites'

export const useFavoritesStore = defineStore('favorites', () => {
  const productIds = ref<string[]>([])
  const hydrated = ref(false)

  const count = computed(() => productIds.value.length)

  function persistToStorage(): void {
    if (!import.meta.client) return
    try {
      window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(productIds.value))
    } catch {
      // localStorage erişimi kısıtlıysa sessizce yoksayılır
    }
  }

  function hydrateFromStorage(): void {
    if (!import.meta.client || hydrated.value) return
    hydrated.value = true
    try {
      const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY)
      if (!raw) return
      const parsed: unknown = JSON.parse(raw)
      if (Array.isArray(parsed)) {
        productIds.value = parsed.filter((id): id is string => typeof id === 'string')
      }
    } catch {
      productIds.value = []
    }
  }

  function isFavorite(productId: string): boolean {
    return productIds.value.includes(productId)
  }

  function toggleFavorite(productId: string): boolean {
    if (!productId) return false
    if (isFavorite(productId)) {
      productIds.value = productIds.value.filter((id) => id !== productId)
      persistToStorage()
      return false
    }
    productIds.value = [...productIds.value, productId]
    persistToStorage()
    return true
  }

  function clearFavorites(): void {
    productIds.value = []
    persistToStorage()
  }

  return {
    productIds,
    hydrated,
    count,
    hydrateFromStorage,
    isFavorite,
    toggleFavorite,
    clearFavorites
  }
})
