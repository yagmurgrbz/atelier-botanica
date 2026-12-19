<script setup lang="ts">
import { ref } from 'vue'
import AppIcon from '../atoms/AppIcon.vue'

interface EditorialSlide {
  id: string
  title: string
  description: string
  lifestyleImage: string
  productImage: string
  to: string
}

interface Props {
  slides: EditorialSlide[]
}

const props = defineProps<Props>()
const currentIndex = ref(0)

function next(): void {
  if (props.slides.length === 0) return
  currentIndex.value = (currentIndex.value + 1) % props.slides.length
}

function prev(): void {
  if (props.slides.length === 0) return
  currentIndex.value = (currentIndex.value - 1 + props.slides.length) % props.slides.length
}
</script>

<template>
  <section v-if="slides.length > 0" class="editorial-slider" aria-label="Koleksiyon Tanıtımı">
    <div class="container editorial-slider__wrap">
      <button type="button" class="editorial-slider__arrow" aria-label="Önceki tanıtım" @click="prev">
        <AppIcon name="chevron-left" :size="18" />
      </button>

      <div
        v-for="(slide, idx) in slides"
        v-show="idx === currentIndex"
        :key="slide.id"
        class="editorial-slider__grid"
      >
        <div class="editorial-slider__media">
          <img :src="slide.lifestyleImage" :alt="slide.title" class="editorial-slider__img">
        </div>
        <div class="editorial-slider__content">
          <h2 class="editorial-slider__title">{{ slide.title }}</h2>
          <p class="editorial-slider__desc">{{ slide.description }}</p>
          <NuxtLink :to="slide.to" class="editorial-slider__link">İncele</NuxtLink>
        </div>
        <div class="editorial-slider__product">
          <img :src="slide.productImage" :alt="`${slide.title} ürün görseli`" class="editorial-slider__prod-img">
        </div>
      </div>

      <button type="button" class="editorial-slider__arrow" aria-label="Sonraki tanıtım" @click="next">
        <AppIcon name="chevron-right" :size="18" />
      </button>
    </div>
  </section>
</template>

<style scoped>
.editorial-slider {
  padding: 44px 0;
  background-color: var(--color-bg-primary);
}

.editorial-slider__wrap {
  position: relative;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: var(--space-3);
}

.editorial-slider__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-6);
  align-items: center;
}

@media (min-width: 768px) {
  .editorial-slider__grid {
    grid-template-columns: 1.2fr 1fr 0.9fr;
  }
}

.editorial-slider__media {
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background-color: var(--color-bg-product);
}

.editorial-slider__img,
.editorial-slider__prod-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.editorial-slider__content {
  padding: 0 var(--space-4);
}

.editorial-slider__title {
  font-size: 28px;
  margin-bottom: var(--space-3);
}

@media (min-width: 1024px) {
  .editorial-slider__title {
    font-size: 36px;
  }
}

.editorial-slider__desc {
  margin: 0 0 var(--space-4);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.6;
}

.editorial-slider__link {
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  border-bottom: 1px solid var(--color-text-primary);
  padding-bottom: 3px;
}

.editorial-slider__product {
  aspect-ratio: 1 / 1;
  background-color: var(--color-bg-product);
  overflow: hidden;
}

.editorial-slider__arrow {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid var(--color-border-strong);
  background-color: var(--color-bg-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
</style>
