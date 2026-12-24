import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { doc, getDoc, setDoc, type Firestore } from 'firebase/firestore'

const FAVORITES_STORAGE_KEY = 'ar_favorites'
const FAVORITES_CLOUD_CACHE_KEY = 'ar_favorites_cloud_cache'

export const useFavoritesStore = defineStore('favorites', () => {
  const productIds = ref<string[]>([])
  const hydrated = ref(false)
  const syncedUid = ref<string | null>(null)
  let activeDb: Firestore | null = null

  const count = computed(() => productIds.value.length)

  function readCloudCache(expectedUid?: string): string[] {
    if (!import.meta.client) return []
    try {
      const raw = window.localStorage.getItem(FAVORITES_CLOUD_CACHE_KEY)
      if (!raw) return []
      const parsed: unknown = JSON.parse(raw)
      if (!parsed || typeof parsed !== 'object') return []
      const record = parsed as { uid?: unknown; productIds?: unknown }
      if (expectedUid && record.uid !== expectedUid) return []
      return Array.isArray(record.productIds)
        ? record.productIds.filter((id): id is string => typeof id === 'string')
        : []
    } catch {
      return []
    }
  }

  function writeCloudCache(uid: string, ids: string[]): void {
    if (!import.meta.client) return
    try {
      window.localStorage.setItem(FAVORITES_CLOUD_CACHE_KEY, JSON.stringify({ uid, productIds: ids }))
    } catch {
      // yoksay
    }
  }

  function clearCloudCache(): void {
    if (!import.meta.client) return
    try {
      window.localStorage.removeItem(FAVORITES_CLOUD_CACHE_KEY)
    } catch {
      // yoksay
    }
  }

  function persistToStorage(): void {
    if (!import.meta.client || syncedUid.value !== null) return
    try {
      window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(productIds.value))
    } catch {
      // localStorage erişimi kısıtlıysa sessizce yoksayılır
    }
  }

  async function persistToCloud(): Promise<void> {
    if (!import.meta.client || !syncedUid.value || !activeDb) return
    writeCloudCache(syncedUid.value, productIds.value)
    try {
      await setDoc(
        doc(activeDb, 'favorites', syncedUid.value),
        {
          userId: syncedUid.value,
          productIds: productIds.value,
          updatedAt: new Date().toISOString()
        },
        { merge: true }
      )
    } catch {
      // Firestore yazma hatası durumunda yerel state korunur
    }
  }

  function persist(): void {
    if (syncedUid.value) {
      void persistToCloud()
    } else {
      persistToStorage()
    }
  }

  function hydrateFromStorage(): void {
    if (!import.meta.client || hydrated.value || syncedUid.value !== null) return
    hydrated.value = true
    try {
      const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY)
      if (raw) {
        const parsed: unknown = JSON.parse(raw)
        if (Array.isArray(parsed)) {
          productIds.value = parsed.filter((id): id is string => typeof id === 'string')
          return
        }
      }
      // Üye listesinin yerel kopyası burada okunmaz: oturum henüz doğrulanmadı (bkz. syncWithFirestore).
      productIds.value = []
    } catch {
      productIds.value = []
    }
  }

  async function syncWithFirestore(uid: string, db: Firestore): Promise<void> {
    if (syncedUid.value === uid) return
    activeDb = db
    syncedUid.value = uid

    const localGuestIds = (() => {
      if (!import.meta.client) return [] as string[]
      try {
        const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY)
        if (!raw) return [] as string[]
        const parsed: unknown = JSON.parse(raw)
        window.localStorage.removeItem(FAVORITES_STORAGE_KEY)
        return Array.isArray(parsed)
          ? parsed.filter((id): id is string => typeof id === 'string')
          : []
      } catch {
        return [] as string[]
      }
    })()
    // Aynı üyenin kopyası bulut yanıtı beklenmeden gösterilir; başkasınınki hiç okunmaz.
    productIds.value = readCloudCache(uid)

    let cloudIds: string[] = []
    try {
      const snap = await getDoc(doc(db, 'favorites', uid))
      if (snap.exists()) {
        const data = snap.data() as { productIds?: unknown }
        if (Array.isArray(data.productIds)) {
          cloudIds = data.productIds.filter((id): id is string => typeof id === 'string')
        }
      }
    } catch {
      cloudIds = readCloudCache(uid)
    }

    // Beklerken çıkış yapıldıysa ya da hesap değiştiyse bu sonuç artık geçersizdir.
    if (syncedUid.value !== uid) return

    const merged = Array.from(new Set([...cloudIds, ...localGuestIds]))
    productIds.value = merged
    hydrated.value = true
    writeCloudCache(uid, merged)

    if (localGuestIds.length > 0) {
      await persistToCloud()
    }
  }

  function resetPrivateState(): void {
    productIds.value = []
    syncedUid.value = null
    activeDb = null
    hydrated.value = false
    clearCloudCache()
    if (import.meta.client) {
      try {
        window.localStorage.removeItem(FAVORITES_STORAGE_KEY)
      } catch {
        // yoksay
      }
    }
  }

  function isFavorite(productId: string): boolean {
    return productIds.value.includes(productId)
  }

  function toggleFavorite(productId: string): boolean {
    if (!productId) return false
    if (isFavorite(productId)) {
      productIds.value = productIds.value.filter((id) => id !== productId)
      persist()
      return false
    }
    productIds.value = [...productIds.value, productId]
    persist()
    return true
  }

  function clearFavorites(): void {
    productIds.value = []
    persist()
  }

  return {
    productIds,
    hydrated,
    syncedUid,
    count,
    hydrateFromStorage,
    syncWithFirestore,
    resetPrivateState,
    isFavorite,
    toggleFavorite,
    clearFavorites
  }
})
