import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import type { Firestore } from 'firebase/firestore'
import type { CartItem, UserProfile } from '../types'
import { useCartStore } from '../stores/cart'
import { useFavoritesStore } from '../stores/favorites'
import { useAuthStore } from '../stores/auth'
import { useAuth } from '../composables/useAuth'
import { useFirestoreData } from '../composables/useFirestoreData'

/** Gecikmeli Firebase yanıtı: hold() ile bekletilen işlem release() çağrılınca tamamlanır. */
const fb = vi.hoisted(() => {
  const held = new Map<string, Promise<void>>()
  return {
    docs: {} as Record<string, Record<string, unknown>>,
    writes: [] as string[],
    auth: { currentUser: null as { uid: string } | null },
    listener: null as ((user: unknown) => unknown) | null,
    hold(key: string): () => void {
      let release = (): void => undefined
      held.set(key, new Promise<void>((resolve) => (release = resolve)))
      return () => {
        held.delete(key)
        release()
      }
    },
    async wait(key: string): Promise<void> {
      await held.get(key)
    },
    clear(): void {
      held.clear()
    }
  }
})

vi.mock('firebase/app', () => ({ initializeApp: () => ({}), getApps: () => [] }))
vi.mock('firebase/auth', () => ({
  initializeAuth: () => fb.auth,
  indexedDBLocalPersistence: {},
  browserLocalPersistence: {},
  connectAuthEmulator: () => undefined,
  onAuthStateChanged: (_auth: unknown, listener: (user: unknown) => unknown) => {
    fb.listener = listener
  },
  createUserWithEmailAndPassword: async () => {
    fb.auth.currentUser = { uid: 'uye-a' }
    return { user: { uid: 'uye-a', email: 'a@example.test', metadata: {} } }
  },
  signInWithEmailAndPassword: async () => ({ user: { uid: 'uye-a', email: 'a@example.test', metadata: {} } }),
  sendPasswordResetEmail: async () => undefined,
  signOut: async () => {
    fb.auth.currentUser = null
  },
  updateProfile: async () => fb.wait('updateProfile')
}))
vi.mock('firebase/firestore', () => ({
  getFirestore: () => ({}),
  connectFirestoreEmulator: () => undefined,
  collection: () => ({}),
  query: () => ({}),
  where: () => ({}),
  orderBy: () => ({}),
  doc: (_db: unknown, collectionName: string, id: string) => `${collectionName}/${id}`,
  getDoc: async (path: string) => {
    await fb.wait(path)
    return { exists: () => path in fb.docs, data: () => fb.docs[path], id: path }
  },
  getDocs: async () => ({ docs: [] }),
  setDoc: async (path: string, data: Record<string, unknown>) => {
    fb.writes.push(path)
    await fb.wait(`write:${path.split('/')[0]}`)
    fb.docs[path] = data
  },
  updateDoc: async () => undefined,
  deleteDoc: async () => undefined
}))

const db = {} as Firestore

const profile = (uid: string): UserProfile => ({
  uid,
  email: `${uid}@example.test`,
  displayName: uid,
  createdAt: '2026-01-01T00:00:00.000Z'
})

const cartItem = (id: string): CartItem => ({
  productId: id,
  variantId: `${id}-v1`,
  title: id,
  variantLabel: '50 ml',
  price: 1000,
  quantity: 1,
  image: '/images/products/perfume-1.jpg',
  slug: id
})

/** Giriş yapmış üye: depoda ve Firebase'de aynı kimlik. */
function signIn(uid: string): void {
  fb.auth.currentUser = { uid }
  useAuthStore().setUser(profile(uid))
}

beforeAll(() => {
  vi.stubGlobal('useNuxtApp', () => ({ $firebase: { auth: fb.auth, db, configured: true } }))
})

beforeEach(() => {
  setActivePinia(createPinia())
  window.localStorage.clear()
  fb.docs = {}
  fb.writes = []
  fb.auth.currentUser = null
  fb.clear()
})

describe('Favoriler', () => {
  /** Üyenin favorisiyle açık bıraktığı, çıkış yapılmadan sona eren oturum. */
  async function memberLeaves(): Promise<void> {
    fb.docs['favorites/uye-a'] = { productIds: ['a-favorisi'] }
    await useFavoritesStore().syncWithFirestore('uye-a', db)
    setActivePinia(createPinia())
  }

  it('oturum kaybından sonra misafir önceki üyenin favorisini görmez', async () => {
    await memberLeaves()
    const favorites = useFavoritesStore()
    favorites.hydrateFromStorage()
    expect(favorites.productIds).toEqual([])
    favorites.toggleFavorite('misafir')
    await favorites.syncWithFirestore('uye-b', db)
    expect(favorites.productIds).toEqual(['misafir'])
  })

  it('aynı üye yenilemede favorisini bulut yanıtından önce görür', async () => {
    await memberLeaves()
    const release = fb.hold('favorites/uye-a')
    const favorites = useFavoritesStore()
    const pending = favorites.syncWithFirestore('uye-a', db)
    expect(favorites.productIds).toEqual(['a-favorisi'])
    release()
    await pending
  })

  it('hesap değişince yanıt gecikse bile önceki listenin üzerine yazılmaz', async () => {
    fb.docs['favorites/uye-a'] = { productIds: ['a-favorisi'] }
    const favorites = useFavoritesStore()
    await favorites.syncWithFirestore('uye-a', db)
    const release = fb.hold('favorites/uye-b')
    const pending = favorites.syncWithFirestore('uye-b', db)
    expect(favorites.productIds).toEqual([])
    favorites.toggleFavorite('b-favorisi')
    await vi.waitFor(() => expect(fb.docs['favorites/uye-b']?.productIds).toEqual(['b-favorisi']))
    release()
    await pending
    expect(favorites.productIds).toEqual(['b-favorisi'])
  })

  it('çıkıştan sonra gelen eski yanıt yok sayılır', async () => {
    fb.docs['favorites/uye-a'] = { productIds: ['a-favorisi'] }
    const release = fb.hold('favorites/uye-a')
    const favorites = useFavoritesStore()
    const pending = favorites.syncWithFirestore('uye-a', db)
    favorites.resetPrivateState()
    release()
    await pending
    expect(favorites.productIds).toEqual([])
    expect(window.localStorage.getItem('ar_favorites_cloud_cache')).toBeNull()
  })
})

describe('Geciken profil yanıtı', () => {
  async function startPlugin(): Promise<(user: unknown) => unknown> {
    vi.stubGlobal('defineNuxtPlugin', (setup: () => unknown) => setup)
    vi.stubGlobal('useRuntimeConfig', () => ({
      public: { firebaseApiKey: 'k', firebaseAuthDomain: 'd', firebaseProjectId: 'p', firebaseAppId: 'a' }
    }))
    const setup = (await import('../plugins/firebase.client')).default as unknown as () => unknown
    setup()
    return fb.listener as (user: unknown) => unknown
  }
  const user = (uid: string): unknown => ({ uid, email: `${uid}@example.test`, metadata: {} })

  it('oturum kapandıktan sonra gelen profil üyeyi geri getirmez', async () => {
    const onAuth = await startPlugin()
    fb.docs['users/uye-a'] = { ...profile('uye-a') }
    const release = fb.hold('users/uye-a')
    const pending = onAuth(user('uye-a'))
    await onAuth(null)
    release()
    await pending
    expect(useAuthStore().user).toBeNull()
  })

  it('hesap değiştikten sonra gelen profil yeni hesabın yerine geçmez', async () => {
    const onAuth = await startPlugin()
    fb.docs['users/uye-a'] = { ...profile('uye-a') }
    const release = fb.hold('users/uye-a')
    const pending = onAuth(user('uye-a'))
    await onAuth(user('uye-b'))
    release()
    await pending
    expect(useAuthStore().user?.uid).toBe('uye-b')
  })

  it('profil kaydı beklerken çıkılırsa üye geri gelmez', async () => {
    signIn('uye-a')
    const release = fb.hold('updateProfile')
    const auth = useAuth()
    const pending = auth.updateUserProfile({ displayName: 'Yeni Ad' })
    await auth.logout()
    release()
    await pending
    expect(useAuthStore().user).toBeNull()
  })

  it('profil kaydı beklerken hesap değişirse yeni hesaba dokunulmaz', async () => {
    signIn('uye-a')
    const release = fb.hold('updateProfile')
    const pending = useAuth().updateUserProfile({ displayName: 'Yeni Ad' })
    signIn('uye-b')
    release()
    await pending
    expect(useAuthStore().user?.displayName).toBe('uye-b')
    expect(fb.writes).not.toContain('users/uye-b')
  })

  it('üyelik kaydı beklerken çıkılırsa oturum yeniden açılmaz', async () => {
    const release = fb.hold('write:users')
    const auth = useAuth()
    const pending = auth.register('Üye A', 'a@example.test', 'deneme')
    await vi.waitFor(() => expect(fb.writes).toContain('users/uye-a'))
    await auth.logout()
    release()
    await pending
    expect(useAuthStore().user).toBeNull()
    expect(useCartStore().syncedUid).toBeNull()
    expect(useFavoritesStore().syncedUid).toBeNull()
  })
})

describe('Sipariş', () => {
  it('kayıt beklerken hesap değişirse yeni hesabın sepeti silinmez', async () => {
    signIn('uye-a')
    const release = fb.hold('write:orders')
    const pending = useFirestoreData().createOrder({
      shippingAddressId: 'adres-a',
      shippingMethod: 'standard',
      items: [cartItem('a-urunu')],
      subtotal: 1000,
      shippingCost: 0,
      total: 1000
    })

    const cart = useCartStore()
    cart.resetPrivateState()
    fb.docs['carts/uye-b'] = { items: [cartItem('b-urunu')] }
    signIn('uye-b')
    await cart.syncWithFirestore('uye-b', db)
    release()

    expect(await pending).toBeNull()
    expect(cart.items.map((i) => i.productId)).toEqual(['b-urunu'])
  })
})
