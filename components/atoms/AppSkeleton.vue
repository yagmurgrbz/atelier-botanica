<script setup lang="ts">
interface Props {
  width?: string
  height?: string
  circle?: boolean
}

withDefaults(defineProps<Props>(), {
  width: '100%',
  height: '16px',
  circle: false
})
</script>

<template>
  <span
    class="app-skeleton"
    :class="{ 'is-circle': circle }"
    :style="{ width, height }"
    aria-hidden="true"
  />
</template>

<style scoped>
.app-skeleton {
  display: block;
  background: linear-gradient(90deg, #f4f2ef 25%, #ebe7e1 50%, #f4f2ef 75%);
  background-size: 200% 100%;
  animation: skeleton-shimmer 1.4s ease infinite;
}

.app-skeleton.is-circle {
  border-radius: 50%;
}

@keyframes skeleton-shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>
