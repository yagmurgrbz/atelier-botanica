<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'outline' | 'dark' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  loading?: boolean
  block?: boolean
  ariaLabel?: string
}

withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false,
  loading: false,
  block: false,
  ariaLabel: undefined
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :aria-label="ariaLabel"
    :aria-busy="loading"
    class="app-btn"
    :class="[`app-btn--${variant}`, `app-btn--${size}`, { 'app-btn--block': block }]"
    @click="emit('click', $event)"
  >
    <span v-if="loading" class="app-btn__spinner" aria-hidden="true" />
    <slot />
  </button>
</template>

<style scoped>
.app-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  border-radius: var(--radius-none);
  font-family: var(--font-body);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  cursor: pointer;
  border: 1px solid transparent;
  transition: background-color var(--transition-fast), color var(--transition-fast), border-color var(--transition-fast);
}

.app-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.app-btn--sm {
  height: 36px;
  padding: 0 14px;
  font-size: 11px;
}

.app-btn--md {
  height: 46px;
  padding: 0 22px;
  font-size: 11px;
}

.app-btn--lg {
  height: 50px;
  padding: 0 30px;
  font-size: 13px;
  letter-spacing: 0.18em;
}

.app-btn--primary {
  background-color: var(--color-btn-dark);
  color: var(--color-text-inverse);
  border-color: var(--color-btn-dark);
}

.app-btn--primary:hover:not(:disabled) {
  background-color: var(--color-text-primary);
  border-color: var(--color-text-primary);
}

.app-btn--dark {
  background-color: var(--color-text-primary);
  color: var(--color-text-inverse);
  border-color: var(--color-text-primary);
}

.app-btn--dark:hover:not(:disabled) {
  background-color: var(--color-accent-primary);
  border-color: var(--color-accent-primary);
}

.app-btn--outline {
  background-color: var(--color-bg-primary);
  color: var(--color-text-primary);
  border-color: var(--color-border-strong);
}

.app-btn--outline:hover:not(:disabled) {
  background-color: var(--color-text-primary);
  color: var(--color-text-inverse);
}

.app-btn--ghost {
  background-color: transparent;
  color: var(--color-text-primary);
  border-color: transparent;
}

.app-btn--ghost:hover:not(:disabled) {
  background-color: var(--color-bg-product);
}

.app-btn--block {
  width: 100%;
}

.app-btn__spinner {
  width: 14px;
  height: 14px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: app-spin 0.6s linear infinite;
}

@keyframes app-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
