<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useUiStore } from '~/stores/ui'
import { useCart } from '~/composables/useCart'
import { useFavorites } from '~/composables/useFavorites'
import { useAuth } from '~/composables/useAuth'
import AppHeader from './AppHeader.vue'
import AppFooter from './AppFooter.vue'
import AppButton from '../atoms/AppButton.vue'

const router = useRouter()
const uiStore = useUiStore()
const { totalCount } = useCart()
const { favoriteCount } = useFavorites()
const { isAuthenticated, user, logout } = useAuth()

function handleSearch(query: string): void {
  const trimmed = query.trim()
  if (!trimmed) return
  router.push({ path: '/search', query: { q: trimmed } })
}

function handleNewsletterSubscribe(email: string): void {
  uiStore.addToast(`E-bülten kaydınız alındı: ${email}`, 'success')
}

async function handleLogout(): Promise<void> {
  await logout()
  await router.push('/')
}
function handleAuthClick(): void {
  if (isAuthenticated.value) {
    router.push('/account')
  } else {
    uiStore.openAuthModal()
  }
}
</script>

<template>
  <div class="page-root">
    <!-- Sayfa geçişi tek bir öğe kök ister; NuxtLayout tek başına Suspense döndürür. -->
    <NuxtLayout name="account">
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

      <div class="account-shell__top">
        <p v-if="user" class="account-shell__welcome">
          Hoş geldiniz, <strong>{{ user.displayName }}</strong>
        </p>
        <AppButton variant="outline" size="sm" @click="handleLogout">Çıkış Yap</AppButton>
      </div>

      <slot />

      <template #footer>
        <AppFooter @subscribe="handleNewsletterSubscribe" />
      </template>
    </NuxtLayout>
  </div>
</template>

<style scoped>
.account-shell__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-3);
  padding-bottom: var(--space-4);
  margin-bottom: var(--space-6);
  border-bottom: 1px solid var(--color-border);
}

.account-shell__welcome {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
</style>
