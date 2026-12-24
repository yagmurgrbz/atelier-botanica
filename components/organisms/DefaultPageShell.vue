<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useUiStore } from '~/stores/ui'
import { useCart } from '~/composables/useCart'
import { useFavorites } from '~/composables/useFavorites'
import { useAuth } from '~/composables/useAuth'
import AppHeader from './AppHeader.vue'
import AppFooter from './AppFooter.vue'

const router = useRouter()
const uiStore = useUiStore()
const { totalCount } = useCart()
const { favoriteCount } = useFavorites()
const { isAuthenticated, user } = useAuth()

function handleSearch(query: string): void {
  const trimmed = query.trim()
  if (!trimmed) return
  router.push({ path: '/search', query: { q: trimmed } })
}

function handleNewsletterSubscribe(email: string): void {
  uiStore.addToast(`E-bülten kaydınız alındı: ${email}`, 'success')
}
function handleAuthClick(): void {
  if (isAuthenticated.value) {
    router.push('/account')
  } else {
    router.push('/login')
  }
}
</script>

<template>
  <div class="page-root">
    <!-- Sayfa geçişi tek bir öğe kök ister; NuxtLayout tek başına Suspense döndürür. -->
    <NuxtLayout name="default">
      <template #header>
        <AppHeader
          :cart-count="totalCount"
          :favorite-count="favoriteCount"
          :is-authenticated="isAuthenticated"
          :user-name="user?.displayName ?? ''"
          @open-cart="uiStore.openCart()"
          @open-mobile-menu="uiStore.openMobileMenu()"
          @open-auth="handleAuthClick"
          @search="handleSearch"
        />
      </template>

      <slot />

      <template #footer>
        <AppFooter @subscribe="handleNewsletterSubscribe" />
      </template>
    </NuxtLayout>
  </div>
</template>
