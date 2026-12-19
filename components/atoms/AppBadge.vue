<script setup lang="ts">
interface Props {
  variant?: 'default' | 'delivery' | 'gold' | 'outline'
}

withDefaults(defineProps<Props>(), {
  variant: 'default'
})
</script>

<template>
  <span class="app-badge" :class="`app-badge--${variant}`">
    <slot />
  </span>
</template>

<style scoped>
.app-badge {
  display: inline-flex;
  align-items: center;
  height: 22px;
  padding: 0 8px;
  font-size: 10px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  line-height: 1;
}

.app-badge--default {
  background-color: var(--color-bg-surface);
  color: var(--color-text-primary);
  border: 1px solid var(--color-border);
}

.app-badge--delivery {
  background-color: var(--color-accent-primary);
  color: var(--color-text-inverse);
  letter-spacing: 0.02em;
}

.app-badge--gold {
  background-color: var(--color-accent-gold);
  color: var(--color-text-inverse);
}

.app-badge--outline {
  background-color: transparent;
  color: var(--color-text-primary);
  border: 1px solid var(--color-border-strong);
}
</style>
