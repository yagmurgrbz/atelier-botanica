<script setup lang="ts">
import { nextTick, onMounted, ref, watch } from 'vue'

interface Props {
  src: string
  alt: string
  fallbackSrc?: string
  aspectRatio?: string
  loading?: 'lazy' | 'eager'
  srcset?: string
  sizes?: string
}

const props = withDefaults(defineProps<Props>(), {
  fallbackSrc: '/images/products/perfume-1.jpg',
  aspectRatio: '1 / 1',
  loading: 'lazy'
})

const imgRef = ref<HTMLImageElement | null>(null)
const currentSrc = ref(props.src)
const isLoaded = ref(false)

function syncCompleteState(): void {
  const el = imgRef.value
  if (!el || !el.complete) return
  if (el.naturalWidth > 0) {
    isLoaded.value = true
  } else {
    onError()
  }
}

onMounted(() => {
  syncCompleteState()
})

watch(
  () => props.src,
  async (next) => {
    if (next === currentSrc.value) return
    currentSrc.value = next
    isLoaded.value = false
    await nextTick()
    syncCompleteState()
  }
)

function onLoad(): void {
  isLoaded.value = true
}

function onError(): void {
  if (currentSrc.value !== props.fallbackSrc) {
    currentSrc.value = props.fallbackSrc
  }
  isLoaded.value = true
}
</script>

<template>
  <div class="app-image" :style="{ aspectRatio }">
    <div v-if="!isLoaded" class="app-image__placeholder" aria-hidden="true" />
    <img
      ref="imgRef"
      :srcset="currentSrc === src ? srcset : undefined"
      :sizes="srcset ? sizes : undefined"
      :src="currentSrc"
      :alt="alt"
      :loading="loading"
      class="app-image__img"
      :class="{ 'is-loaded': isLoaded }"
      @load="onLoad"
      @error="onError"
    >
  </div>
</template>

<style scoped>
.app-image {
  position: relative;
  width: 100%;
  overflow: hidden;
  background-color: var(--color-bg-product);
}

.app-image__placeholder {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, #f4f2ef 25%, #ebe7e1 50%, #f4f2ef 75%);
  background-size: 200% 100%;
  animation: img-shimmer 1.4s ease infinite;
}

.app-image__img {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 1;
  transition: opacity var(--transition-base);
}

.app-image__img.is-loaded {
  opacity: 1;
}

@keyframes img-shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>
