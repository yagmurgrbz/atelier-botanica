import { storeToRefs } from 'pinia'
import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile as firebaseUpdateProfile
} from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'
import type { UserProfile } from '~/types'
import { useAuthStore } from '~/stores/auth'
import { useCartStore } from '~/stores/cart'
import { useFavoritesStore } from '~/stores/favorites'
import { useUiStore } from '~/stores/ui'

function mapAuthError(err: unknown): string {
  if (err && typeof err === 'object' && 'code' in err) {
    const code = String((err as { code: unknown }).code)
    switch (code) {
      case 'auth/invalid-credential':
      case 'auth/wrong-password':
      case 'auth/user-not-found':
        return 'E-posta veya şifre hatalı.'
      case 'auth/email-already-in-use':
        return 'Bu e-posta adresi zaten kayıtlı.'
      case 'auth/weak-password':
        return 'Şifre en az 6 karakter olmalıdır.'
      case 'auth/invalid-email':
        return 'Geçersiz e-posta adresi.'
      case 'auth/too-many-requests':
        return 'Çok fazla deneme yapıldı. Lütfen biraz bekleyin.'
      default:
        return 'Kimlik doğrulama işlemi tamamlanamadı.'
    }
  }
  return err instanceof Error ? err.message : 'Kimlik doğrulama hatası.'
}

export function useAuth() {
  const nuxtApp = useNuxtApp()
  const authStore = useAuthStore()
  const cartStore = useCartStore()
  const favoritesStore = useFavoritesStore()
  const uiStore = useUiStore()
  const { user, authReady, isAuthenticated, loading, error } = storeToRefs(authStore)

  function getFirebase() {
    return nuxtApp.$firebase
  }

  async function login(email: string, password: string): Promise<boolean> {
    const fb = getFirebase()
    if (!fb?.auth) {
      uiStore.addToast('Firebase yapılandırması bulunamadı (.env kontrol edin).', 'error')
      return false
    }

    authStore.loading = true
    authStore.error = null
    try {
      const cred = await signInWithEmailAndPassword(fb.auth, email.trim(), password)
      const profile: UserProfile = {
        uid: cred.user.uid,
        email: cred.user.email ?? email.trim(),
        displayName: cred.user.displayName ?? email.split('@')[0] ?? 'Kullanıcı',
        createdAt: cred.user.metadata.creationTime ?? new Date().toISOString()
      }
      authStore.setUser(profile)
      if (fb.db) {
        await Promise.all([
          cartStore.syncWithFirestore(cred.user.uid, fb.db),
          favoritesStore.syncWithFirestore(cred.user.uid, fb.db)
        ])
      }
      uiStore.addToast('Başarıyla giriş yaptınız.', 'success')
      return true
    } catch (err) {
      const msg = mapAuthError(err)
      authStore.error = msg
      uiStore.addToast(msg, 'error')
      return false
    } finally {
      authStore.loading = false
    }
  }

  async function register(displayName: string, email: string, password: string, phone?: string): Promise<boolean> {
    const fb = getFirebase()
    if (!fb?.auth || !fb?.db) {
      uiStore.addToast('Firebase yapılandırması bulunamadı (.env kontrol edin).', 'error')
      return false
    }

    authStore.loading = true
    authStore.error = null
    try {
      const cred = await createUserWithEmailAndPassword(fb.auth, email.trim(), password)
      await firebaseUpdateProfile(cred.user, { displayName: displayName.trim() })

      const profile: UserProfile = {
        uid: cred.user.uid,
        email: cred.user.email ?? email.trim(),
        displayName: displayName.trim(),
        createdAt: new Date().toISOString(),
        ...(phone ? { phone } : {})
      }

      await setDoc(doc(fb.db, 'users', cred.user.uid), profile)
      // Kayıt sürerken oturum kapatıldıysa yeniden açılmaz.
      if (fb.auth.currentUser?.uid !== cred.user.uid) return true
      authStore.setUser(profile)

      await Promise.all([
        cartStore.syncWithFirestore(cred.user.uid, fb.db),
        favoritesStore.syncWithFirestore(cred.user.uid, fb.db)
      ])
      uiStore.addToast('Hesabınız oluşturuldu.', 'success')
      return true
    } catch (err) {
      const msg = mapAuthError(err)
      authStore.error = msg
      uiStore.addToast(msg, 'error')
      return false
    } finally {
      authStore.loading = false
    }
  }

  async function resetPassword(email: string): Promise<boolean> {
    const fb = getFirebase()
    if (!fb?.auth) {
      uiStore.addToast('Firebase yapılandırması bulunamadı.', 'error')
      return false
    }

    authStore.loading = true
    authStore.error = null
    try {
      await sendPasswordResetEmail(fb.auth, email.trim())
      uiStore.addToast('Şifre sıfırlama bağlantısı e-posta adresinize gönderildi.', 'success')
      return true
    } catch (err) {
      const msg = mapAuthError(err)
      authStore.error = msg
      uiStore.addToast(msg, 'error')
      return false
    } finally {
      authStore.loading = false
    }
  }

  async function updateUserProfile(payload: { displayName: string; phone?: string }): Promise<boolean> {
    const fb = getFirebase()
    if (!fb?.auth?.currentUser || !fb?.db || !user.value) return false
    // İstek sürerken hesap değişebilir; bütün işlem başlatan üyeye bağlı kalır.
    const owner = { ...user.value }

    authStore.loading = true
    try {
      await firebaseUpdateProfile(fb.auth.currentUser, {
        displayName: payload.displayName.trim()
      })
      if (user.value?.uid !== owner.uid) return false
      const updated: UserProfile = {
        ...owner,
        displayName: payload.displayName.trim(),
        phone: payload.phone?.trim() || undefined
      }
      await setDoc(
        doc(fb.db, 'users', owner.uid),
        {
          uid: updated.uid,
          email: updated.email,
          displayName: updated.displayName,
          phone: updated.phone ?? '',
          createdAt: updated.createdAt
        },
        { merge: true }
      )
      if (user.value?.uid !== owner.uid) return false
      authStore.setUser(updated)
      uiStore.addToast('Profil bilgileriniz güncellendi.', 'success')
      return true
    } catch (err) {
      const msg = mapAuthError(err)
      uiStore.addToast(msg, 'error')
      return false
    } finally {
      authStore.loading = false
    }
  }

  async function logout(): Promise<void> {
    const fb = getFirebase()
    if (fb?.auth) {
      await signOut(fb.auth)
    }
    cartStore.resetPrivateState()
    favoritesStore.resetPrivateState()
    authStore.clearSession()
    uiStore.addToast('Oturumunuz kapatıldı.', 'info')
  }

  function promptAuth(): void {
    uiStore.openAuthModal()
  }

  return {
    user,
    authReady,
    isAuthenticated,
    loading,
    error,
    waitForAuthReady: authStore.waitForAuthReady,
    setUser: authStore.setUser,
    clearSession: authStore.clearSession,
    login,
    register,
    resetPassword,
    updateUserProfile,
    logout,
    promptAuth
  }
}
