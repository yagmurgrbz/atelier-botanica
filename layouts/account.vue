<script setup lang="ts">
const accountLinks = [
  { label: 'Profilim', to: '/account' },
  { label: 'Siparişlerim', to: '/account/orders' },
  { label: 'Adreslerim', to: '/account/addresses' },
  { label: 'Favorilerim', to: '/account/favorites' },
  { label: 'Değerlendirmelerim', to: '/account/reviews' }
]
</script>

<template>
  <div class="layout-account">
    <slot name="header" />
    <div class="container layout-account__body">
      <aside class="layout-account__sidebar" aria-label="Hesap Menüsü">
        <h2 class="layout-account__title">Hesabım</h2>
        <nav class="layout-account__nav">
          <NuxtLink
            v-for="item in accountLinks"
            :key="item.to"
            :to="item.to"
            class="layout-account__link"
          >
            {{ item.label }}
          </NuxtLink>
        </nav>
      </aside>
      <main class="layout-account__content">
        <slot />
      </main>
    </div>
    <slot name="footer" />
  </div>
</template>

<style scoped>
.layout-account {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--color-bg-primary);
}

.layout-account__body {
  flex: 1;
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-8);
  padding-top: var(--space-8);
  padding-bottom: var(--space-12);
}

@media (min-width: 1024px) {
  .layout-account__body {
    grid-template-columns: 240px 1fr;
  }
}

.layout-account__sidebar {
  border-bottom: 1px solid var(--color-border);
  padding-bottom: var(--space-4);
}

@media (min-width: 1024px) {
  .layout-account__sidebar {
    border-bottom: 0;
    border-right: 1px solid var(--color-border);
    padding-right: var(--space-6);
    padding-bottom: 0;
  }
}

.layout-account__title {
  font-size: var(--text-xl);
  margin-bottom: var(--space-4);
}

.layout-account__nav {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

@media (min-width: 1024px) {
  .layout-account__nav {
    flex-direction: column;
  }
}

.layout-account__link {
  font-size: var(--text-sm);
  padding: var(--space-2) var(--space-3);
  color: var(--color-text-secondary);
  border: 1px solid transparent;
  transition: color var(--transition-fast), border-color var(--transition-fast);
}

.layout-account__link:hover,
.layout-account__link.router-link-active {
  color: var(--color-text-primary);
  border-color: var(--color-border-strong);
}
</style>
