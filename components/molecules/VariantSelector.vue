<script setup lang="ts">
import type { ProductVariant } from '~/types'

interface Props {
  variants: ProductVariant[]
  modelValue: string
}

defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [variantId: string]
}>()
</script>

<template>
  <div class="variant-selector" role="radiogroup" aria-label="Hacim / Varyant Seçimi">
    <button
      v-for="variant in variants"
      :key="variant.id"
      type="button"
      role="radio"
      :aria-checked="modelValue === variant.id"
      :disabled="!variant.inStock"
      class="variant-selector__item"
      :class="{ 'is-selected': modelValue === variant.id }"
      @click="emit('update:modelValue', variant.id)"
    >
      {{ variant.label }}
    </button>
  </div>
</template>

<style scoped>
.variant-selector {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.variant-selector__item {
  height: 36px;
  padding: 0 14px;
  background-color: var(--color-bg-surface);
  border: 1px solid var(--color-border);
  font-size: var(--text-xs);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  transition: border-color var(--transition-fast), background-color var(--transition-fast);
}

.variant-selector__item.is-selected {
  border-color: var(--color-text-primary);
  background-color: var(--color-text-primary);
  color: var(--color-text-inverse);
}

.variant-selector__item:disabled {
  opacity: 0.4;
  text-decoration: line-through;
  cursor: not-allowed;
}
</style>
