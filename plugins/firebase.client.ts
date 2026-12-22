import { initializeApp, getApps, type FirebaseApp } from 'firebase/app'
import { getAuth, onAuthStateChanged, type Auth } from 'firebase/auth'
import { getFirestore, doc, getDoc, type Firestore } from 'firebase/firestore'
import type { UserProfile } from '~/types'
import { useAuthStore } from '~/stores/auth'
import { useCartStore } from '~/stores/cart'
import { useFavoritesStore } from '~/stores/favorites'

export interface FirebaseClientServices {
  app: FirebaseApp | null
  auth: Auth | null
  db: Firestore | null
  configured: boolean
}

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig()
  const pub = config.public

  const hasConfig = Boolean(
    pub.firebaseApiKey &&
      pub.firebaseAuthDomain &&
      pub.firebaseProjectId &&
      pub.firebaseAppId
  )

  const authStore = useAuthStore()
  const cartStore = useCartStore()
  const favoritesStore = useFavoritesStore()

  // Hidrasyon uyuşmazlığını önlemek için localStorage önbelleği yalnızca app:mounted sonrasında yüklenir
  let resolveAppMounted: (() => void) | null = null
  const appMountedPromise = new Promise<void>((resolve) => {
    resolveAppMounted = resolve
  })

  nuxtApp.hook('app:mounted', () => {
    cartStore.hydrateFromStorage()
    favoritesStore.hydrateFromStorage()
    resolveAppMounted?.()
  })

  if (!hasConfig) {
    authStore.markAuthReady(null)
    const unconfigured: FirebaseClientServices = {
      app: null,
      auth: null,
      db: null,
      configured: false
    }
    return {
      provide: {
        firebase: unconfigured
      }
    }
  }

  const firebaseConfig = {
    apiKey: pub.firebaseApiKey,
    authDomain: pub.firebaseAuthDomain,
    projectId: pub.firebaseProjectId,
    storageBucket: pub.firebaseStorageBucket,
    messagingSenderId: pub.firebaseMessagingSenderId,
    appId: pub.firebaseAppId
  }

  const app = getApps()[0] ?? initializeApp(firebaseConfig)
  const auth = getAuth(app)
  const db = getFirestore(app)

  let activeUid: string | null = null

  onAuthStateChanged(auth, async (firebaseUser) => {
    await appMountedPromise

    if (!firebaseUser) {
      if (activeUid !== null) {
        activeUid = null
        cartStore.resetPrivateState()
        favoritesStore.resetPrivateState()
      }
      authStore.markAuthReady(null)
      return
    }

    activeUid = firebaseUser.uid

    let profile: UserProfile = {
      uid: firebaseUser.uid,
      email: firebaseUser.email ?? '',
      displayName: firebaseUser.displayName ?? firebaseUser.email?.split('@')[0] ?? 'Kullanıcı',
      createdAt: firebaseUser.metadata.creationTime ?? new Date().toISOString()
    }

    try {
      const userSnap = await getDoc(doc(db, 'users', firebaseUser.uid))
      if (userSnap.exists()) {
        const data = userSnap.data() as Partial<UserProfile>
        profile = {
          uid: firebaseUser.uid,
          email: data.email ?? profile.email,
          displayName: data.displayName ?? profile.displayName,
          phone: data.phone,
          createdAt: data.createdAt ?? profile.createdAt
        }
      }
    } catch {
      // Firestore kuralları veya ağ geçici olarak yanıt vermezse Auth profili korunur
    }

    await Promise.all([
      cartStore.syncWithFirestore(firebaseUser.uid, db),
      favoritesStore.syncWithFirestore(firebaseUser.uid, db)
    ])

    authStore.setUser(profile)
    authStore.markAuthReady(profile)
  })

  const services: FirebaseClientServices = {
    app,
    auth,
    db,
    configured: true
  }

  return {
    provide: {
      firebase: services
    }
  }
})
