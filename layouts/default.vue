<template>
  <div class="layout-default">
    <slot name="header" />
    <main class="layout-default__main">
      <slot />
    </main>
    <slot name="footer" />
  </div>
</template>

<style scoped>
.layout-default {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--color-bg-primary);
}

.layout-default__main {
  flex: 1;
}
</style>
