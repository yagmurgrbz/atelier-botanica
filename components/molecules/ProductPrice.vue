<script setup lang="ts">
import { computed } from 'vue'
import AppPrice from '../atoms/AppPrice.vue'
import AppBadge from '../atoms/AppBadge.vue'

interface Props {
  price: number
  compareAtPrice?: number
  size?: 'sm' | 'md' | 'lg'
  symbolAfter?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  compareAtPrice: undefined,
  size: 'md',
  symbolAfter: false
})

const discountPercent = computed(() => {
  if (!props.compareAtPrice || props.compareAtPrice <= props.price) return null
  return Math.round(((props.compareAtPrice - props.price) / props.compareAtPrice) * 100)
})
</script>

<template>
  <div class="product-price">
    <AppPrice :amount="price" :compare-at-price="compareAtPrice" :size="size" :symbol-after="symbolAfter" />
    <AppBadge v-if="discountPercent" variant="gold">-%{{ discountPercent }}</AppBadge>
  </div>
</template>

<style scoped>
.product-price {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
}
</style>
