import { storeToRefs } from 'pinia'
import { useFavoritesStore } from '~/stores/favorites'
import { useUiStore } from '~/stores/ui'

export function useFavorites() {
  const favoritesStore = useFavoritesStore()
  const uiStore = useUiStore()
  const { productIds, count } = storeToRefs(favoritesStore)

  function toggleFavorite(productId: string, productTitle?: string): boolean {
    const added = favoritesStore.toggleFavorite(productId)
    if (added) {
      uiStore.addToast(
        productTitle ? `${productTitle} favorilere eklendi.` : 'Favorilere eklendi.',
        'success'
      )
    } else {
      uiStore.addToast(
        productTitle ? `${productTitle} favorilerden çıkarıldı.` : 'Favorilerden çıkarıldı.',
        'info'
      )
    }
    return added
  }

  return {
    favoriteIds: productIds,
    favoriteCount: count,
    isFavorite: favoritesStore.isFavorite,
    hydrateFavorites: favoritesStore.hydrateFromStorage,
    toggleFavorite,
    clearFavorites: favoritesStore.clearFavorites
  }
}
