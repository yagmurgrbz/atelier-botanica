import { storeToRefs } from 'pinia'
import { useAuthStore } from '~/stores/auth'
import { useUiStore } from '~/stores/ui'

export function useAuth() {
  const authStore = useAuthStore()
  const uiStore = useUiStore()
  const { user, authReady, isAuthenticated, loading, error } = storeToRefs(authStore)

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
    promptAuth
  }
}
