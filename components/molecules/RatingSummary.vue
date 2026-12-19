<script setup lang="ts">
import AppRating from '../atoms/AppRating.vue'

interface Props {
  rating: number
  reviewCount: number
}

defineProps<Props>()
</script>

<template>
  <div class="rating-summary">
    <AppRating :rating="rating" />
    <span class="rating-summary__score">{{ rating.toFixed(1) }}</span>
    <span class="rating-summary__count">({{ reviewCount }} değerlendirme)</span>
  </div>
</template>

<style scoped>
.rating-summary {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-xs);
}

.rating-summary__score {
  font-weight: 600;
  color: var(--color-text-primary);
}

.rating-summary__count {
  color: var(--color-text-secondary);
}
</style>
