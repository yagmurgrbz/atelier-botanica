<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import AppImage from '../atoms/AppImage.vue'
import AppBadge from '../atoms/AppBadge.vue'
import AppIcon from '../atoms/AppIcon.vue'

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
const zoomOpen = ref(false)

const currentImage = computed(
  () => props.images?.[activeIndex.value] ?? props.images?.[0] ?? '/images/placeholders/product-1.svg'
)

function prevImage(): void {
  if (props.images.length <= 1) return
  activeIndex.value = (activeIndex.value - 1 + props.images.length) % props.images.length
}

function nextImage(): void {
  if (props.images.length <= 1) return
  activeIndex.value = (activeIndex.value + 1) % props.images.length
}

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
      <button
        type="button"
        class="pd-gallery__zoom-trigger"
        :aria-label="`${title} görselini büyüt`"
        @click="zoomOpen = true"
      >
        <AppImage
          :src="currentImage"
          :alt="title"
          aspect-ratio="1 / 1"
          loading="eager"
        />
      </button>

      <template v-if="(images?.length ?? 0) > 1">
        <button
          type="button"
          class="pd-gallery__nav pd-gallery__nav--prev"
          aria-label="Önceki görsel"
          @click="prevImage"
        >
          <AppIcon name="chevron-left" :size="18" />
        </button>
        <button
          type="button"
          class="pd-gallery__nav pd-gallery__nav--next"
          aria-label="Sonraki görsel"
          @click="nextImage"
        >
          <AppIcon name="chevron-right" :size="18" />
        </button>
        <span class="pd-gallery__counter" aria-live="polite">
          {{ activeIndex + 1 }} / {{ images.length }}
        </span>
      </template>
    </div>

    <Teleport to="body">
      <div
        v-if="zoomOpen"
        class="pd-lightbox"
        role="dialog"
        aria-modal="true"
        :aria-label="`${title} büyük görsel`"
        @click.self="zoomOpen = false"
      >
        <div class="pd-lightbox__inner">
          <button
            type="button"
            class="pd-lightbox__close"
            aria-label="Kapat"
            @click="zoomOpen = false"
          >
            <AppIcon name="close" :size="20" />
          </button>
          <img :src="currentImage" :alt="title" class="pd-lightbox__img" />
        </div>
      </div>
    </Teleport>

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

.pd-gallery__zoom-trigger {
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: zoom-in;
}

.pd-gallery__nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
  width: 34px;
  height: 34px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--color-border);
  background-color: rgba(255, 255, 255, 0.9);
  color: var(--color-text-primary);
  cursor: pointer;
  transition: background-color var(--transition-fast);
}

.pd-gallery__nav:hover {
  background-color: var(--color-bg-surface);
}

.pd-gallery__nav--prev {
  left: var(--space-3);
}

.pd-gallery__nav--next {
  right: var(--space-3);
}

.pd-gallery__counter {
  position: absolute;
  right: var(--space-3);
  bottom: var(--space-3);
  z-index: 2;
  padding: 2px 8px;
  font-size: var(--text-xs);
  background-color: rgba(20, 20, 19, 0.72);
  color: #ffffff;
}

.pd-lightbox {
  position: fixed;
  inset: 0;
  z-index: 95;
  background-color: rgba(20, 20, 19, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
}

.pd-lightbox__inner {
  position: relative;
  max-width: 720px;
  width: 100%;
  background-color: var(--color-bg-surface);
  padding: var(--space-3);
}

.pd-lightbox__close {
  position: absolute;
  top: var(--space-3);
  right: var(--space-3);
  width: 36px;
  height: 36px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
  color: var(--color-text-primary);
  cursor: pointer;
}

.pd-lightbox__img {
  width: 100%;
  max-height: 82vh;
  object-fit: contain;
}
</style>
