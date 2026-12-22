<script setup lang="ts">
import { ref, watch } from 'vue'
import AppImage from '../atoms/AppImage.vue'
import AppBadge from '../atoms/AppBadge.vue'

interface Props {
  images: string[]
  title: string
  badge?: string
  activeSlideIndex?: number
}

const props = withDefaults(defineProps<Props>(), {
  badge: '',
  activeSlideIndex: undefined
})

const activeIndex = ref(0)

watch(
  () => props.images,
  () => {
    activeIndex.value = 0
  }
)

watch(
  () => props.activeSlideIndex,
  (nextIdx) => {
    if (typeof nextIdx === 'number' && props.images.length > 0) {
      activeIndex.value = nextIdx % props.images.length
    }
  }
)
</script>

<template>
  <div class="pd-gallery">
    <div class="pd-gallery__main">
      <AppBadge v-if="badge" variant="default" class="pd-gallery__badge">{{ badge }}</AppBadge>
      <AppImage
        :src="images?.[activeIndex] ?? images?.[0] ?? '/images/placeholders/product-1.svg'"
        :alt="title"
        aspect-ratio="1 / 1"
        loading="eager"
      />
    </div>

    <div v-if="(images?.length ?? 0) > 1" class="pd-gallery__thumbs" role="list" aria-label="Ürün görselleri">
      <button
        v-for="(img, idx) in images"
        :key="`${img}-${idx}`"
        type="button"
        class="pd-gallery__thumb"
        :class="{ 'is-active': idx === activeIndex }"
        :aria-label="`${title} görsel ${idx + 1}`"
        @click="activeIndex = idx"
      >
        <AppImage :src="img" :alt="`${title} küçük görsel ${idx + 1}`" aspect-ratio="1 / 1" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.pd-gallery {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.pd-gallery__main {
  position: relative;
  background-color: var(--color-bg-subtle);
  border: 1px solid var(--color-border);
}

.pd-gallery__badge {
  position: absolute;
  top: var(--space-3);
  left: var(--space-3);
  z-index: 2;
}

.pd-gallery__thumbs {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--space-2);
}

.pd-gallery__thumb {
  padding: 0;
  border: 1px solid var(--color-border);
  background: var(--color-bg-subtle);
  cursor: pointer;
  opacity: 0.72;
  transition: opacity var(--transition-fast), border-color var(--transition-fast);
}

.pd-gallery__thumb.is-active,
.pd-gallery__thumb:hover {
  opacity: 1;
  border-color: var(--color-text-primary);
}
</style>
