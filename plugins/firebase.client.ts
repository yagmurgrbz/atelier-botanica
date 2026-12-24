import { initializeApp, getApps, type FirebaseApp } from 'firebase/app'
import {
  browserLocalPersistence,
  connectAuthEmulator,
  indexedDBLocalPersistence,
  initializeAuth,
  onAuthStateChanged,
  type Auth
} from 'firebase/auth'
import { connectFirestoreEmulator, getFirestore, doc, getDoc, type Firestore } from 'firebase/firestore'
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

export default defineNuxtPlugin(() => {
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
  // Yalnızca e-posta/şifre girişi kullanılır. getAuth'un açılır pencere desteği her sayfada
  // fazladan iframe ve betik indirdiği için oturum bu bağımlılık olmadan başlatılır.
  const auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence] })
  const db = getFirestore(app)

  // 'demo-' projeleri gerçek Firebase'e bağlanamaz; emulator yalnızca bu durumda açılır.
  if (String(pub.firebaseUseEmulator) === 'true' && pub.firebaseProjectId.startsWith('demo-')) {
    connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
    connectFirestoreEmulator(db, '127.0.0.1', 8085)
  }

  let activeUid: string | null = null

  onAuthStateChanged(auth, async (firebaseUser) => {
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

    // Auth middleware'leri bekletmemek için temel oturum bilgisini hemen hazır işaretle;
    // profil, sepet ve favori Firestore senkronizasyonunu arka planda paralel yürüt.
    authStore.markAuthReady(profile)

    const [userSnapResult] = await Promise.allSettled([
      getDoc(doc(db, 'users', firebaseUser.uid)),
      cartStore.syncWithFirestore(firebaseUser.uid, db),
      favoritesStore.syncWithFirestore(firebaseUser.uid, db)
    ])

    // Yanıt gecikirken oturum kapandıysa ya da hesap değiştiyse eski profil uygulanmaz.
    if (activeUid !== firebaseUser.uid) return

    if (userSnapResult.status === 'fulfilled' && userSnapResult.value.exists()) {
      const data = userSnapResult.value.data() as Partial<UserProfile>
      profile = {
        uid: firebaseUser.uid,
        email: data.email ?? profile.email,
        displayName: data.displayName ?? profile.displayName,
        phone: data.phone,
        createdAt: data.createdAt ?? profile.createdAt
      }
      authStore.setUser(profile)
    }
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
