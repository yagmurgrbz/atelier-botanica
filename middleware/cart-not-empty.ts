import { useCartStore } from '~/stores/cart'
import { useUiStore } from '~/stores/ui'

export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return

  const cartStore = useCartStore()
  cartStore.hydrateFromStorage()

  if (cartStore.isEmpty) {
    const uiStore = useUiStore()
    uiStore.addToast('Ödeme adımına geçmek için sepetinizde ürün olmalıdır.', 'warning')
    return navigateTo('/cart')
  }
})
