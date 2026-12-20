import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { UserProfile } from '~/types'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<UserProfile | null>(null)
  const authReady = ref(false)
  const loading = ref(false)
  const error = ref<string | null>(null)

  let readyResolver: (() => void) | null = null
  const readyPromise = new Promise<void>((resolve) => {
    readyResolver = resolve
  })

  const isAuthenticated = computed(() => user.value !== null)

  function markAuthReady(initialUser: UserProfile | null = null): void {
    user.value = initialUser
    if (!authReady.value) {
      authReady.value = true
      readyResolver?.()
    }
  }

  async function waitForAuthReady(): Promise<void> {
    if (authReady.value) return
    await readyPromise
  }

  function setUser(profile: UserProfile | null): void {
    user.value = profile
    if (!authReady.value) {
      markAuthReady(profile)
    }
  }

  function clearSession(): void {
    user.value = null
    error.value = null
  }

  return {
    user,
    authReady,
    loading,
    error,
    isAuthenticated,
    markAuthReady,
    waitForAuthReady,
    setUser,
    clearSession
  }
})
