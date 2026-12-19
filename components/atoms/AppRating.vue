<script setup lang="ts">
interface Props {
  rating: number
  max?: number
}

withDefaults(defineProps<Props>(), {
  max: 5
})
</script>

<template>
  <div class="app-rating" :aria-label="`Puan: ${rating} / ${max}`" role="img">
    <span
      v-for="index in max"
      :key="index"
      class="app-rating__star"
      :class="{ 'is-filled': index <= Math.round(rating) }"
    >
      ★
    </span>
  </div>
</template>

<style scoped>
.app-rating {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-size: 13px;
  line-height: 1;
}

.app-rating__star {
  color: var(--color-border);
}

.app-rating__star.is-filled {
  color: var(--color-accent-gold);
}
</style>
