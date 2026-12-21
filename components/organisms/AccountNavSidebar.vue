<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuth } from '~/composables/useAuth'
import AppButton from '../atoms/AppButton.vue'

const router = useRouter()
const { logout } = useAuth()

const links = [
  { label: 'Profilim', to: '/account' },
  { label: 'Siparişlerim', to: '/account/orders' },
  { label: 'Adreslerim', to: '/account/addresses' },
  { label: 'Favorilerim', to: '/account/favorites' },
  { label: 'Yorumlarım', to: '/account/reviews' }
]

async function handleLogout(): Promise<void> {
  await logout()
  await router.push('/')
}
</script>

<template>
  <nav class="account-nav" aria-label="Hesap Menüsü">
    <NuxtLink
      v-for="link in links"
      :key="link.to"
      :to="link.to"
      class="account-nav__link"
      active-class="is-active"
      exact-active-class="is-exact"
    >
      {{ link.label }}
    </NuxtLink>
    <AppButton variant="outline" size="sm" block class="account-nav__logout" @click="handleLogout">
      Çıkış Yap
    </AppButton>
  </nav>
</template>

<style scoped>
.account-nav {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-4);
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
}

.account-nav__link {
  padding: var(--space-2) var(--space-3);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  border-left: 2px solid transparent;
}

.account-nav__link.is-exact,
.account-nav__link:hover {
  color: var(--color-text-primary);
  background-color: var(--color-bg-subtle);
  border-left-color: var(--color-text-primary);
}

.account-nav__logout {
  margin-top: var(--space-3);
}
</style>
