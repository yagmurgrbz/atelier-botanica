<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  amount: number
  compareAtPrice?: number
  size?: 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
  compareAtPrice: undefined,
  size: 'md'
})

function formatPrice(val: number): string {
  return `${new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(val)} TL`
}

const formattedAmount = computed(() => formatPrice(props.amount))
const formattedCompare = computed(() =>
  props.compareAtPrice && props.compareAtPrice > props.amount
    ? formatPrice(props.compareAtPrice)
    : null
)
</script>

<template>
  <span class="app-price" :class="`app-price--${size}`">
    <span v-if="formattedCompare" class="app-price__old">{{ formattedCompare }}</span>
    <span class="app-price__current">{{ formattedAmount }}</span>
  </span>
</template>

<style scoped>
.app-price {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  font-family: var(--font-body);
}

.app-price__old {
  font-size: 12px;
  font-weight: 400;
  color: var(--color-text-muted);
  text-decoration: line-through;
}

.app-price__current {
  font-weight: 600;
  color: var(--color-text-primary);
}

.app-price--sm .app-price__current {
  font-size: 13px;
}

.app-price--md .app-price__current {
  font-size: 14px;
}

@media (min-width: 768px) {
  .app-price--md .app-price__current {
    font-size: 15px;
  }
}

@media (max-width: 767px) {
  .app-price__old {
    display: none;
  }
}

.app-price--lg .app-price__current {
  font-size: 20px;
}
</style>
