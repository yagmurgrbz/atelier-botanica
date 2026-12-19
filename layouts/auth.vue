<template>
  <div class="layout-auth">
    <header class="layout-auth__header">
      <NuxtLink to="/" class="layout-auth__brand" aria-label="Ana Sayfaya Dön">
        <span class="layout-auth__logo">ATELIER BOTANICA</span>
        <span class="layout-auth__sub">DEPUIS 1895</span>
      </NuxtLink>
    </header>
    <main class="layout-auth__main">
      <div class="layout-auth__card">
        <slot />
      </div>
    </main>
  </div>
</template>

<style scoped>
.layout-auth {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--color-bg-product);
}

.layout-auth__header {
  background-color: var(--color-bg-header);
  color: var(--color-text-inverse);
  padding: var(--space-5) var(--space-4);
  text-align: center;
}

.layout-auth__brand {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.layout-auth__logo {
  font-family: var(--font-heading);
  font-size: 24px;
  letter-spacing: 0.16em;
}

.layout-auth__sub {
  font-size: 10px;
  letter-spacing: 0.24em;
  color: var(--color-accent-gold);
}

.layout-auth__main {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-8) var(--space-4);
}

.layout-auth__card {
  width: 100%;
  max-width: 460px;
  background-color: var(--color-bg-surface);
  border: 1px solid var(--color-border);
  padding: var(--space-8) var(--space-6);
}
</style>
