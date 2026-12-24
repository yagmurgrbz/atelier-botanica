import { watch } from 'vue'
import { useAuthStore } from '~/stores/auth'
import { useCartStore } from '~/stores/cart'
import { useUiStore } from '~/stores/ui'

export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return

  const cartStore = useCartStore()
  cartStore.hydrateFromStorage()

  // Üye sayfayı yenilediğinde sepeti oturum doğrulanınca gelir; karar vermeden önce beklenir.
  const authStore = useAuthStore()
  if (cartStore.isEmpty && cartStore.hasMemberCache() && !authStore.authReady) {
    await new Promise<void>((resolve) => {
      const stop = watch(
        () => authStore.authReady,
        (ready) => {
          if (!ready) return
          stop()
          resolve()
        }
      )
    })
  }

  if (cartStore.isEmpty) {
    const uiStore = useUiStore()
    uiStore.addToast('Ödeme adımına geçmek için sepetinizde ürün olmalıdır.', 'warning')
    return navigateTo('/cart')
  }
})
