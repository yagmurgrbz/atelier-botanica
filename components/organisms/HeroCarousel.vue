<script setup lang="ts">
import { ref } from 'vue'
import type { Banner } from '~/types'
import AppButton from '../atoms/AppButton.vue'
import AppIcon from '../atoms/AppIcon.vue'

interface Props {
  banners: Banner[]
}

const props = defineProps<Props>()
const currentIndex = ref(0)

function next(): void {
  if (props.banners.length === 0) return
  currentIndex.value = (currentIndex.value + 1) % props.banners.length
}

function prev(): void {
  if (props.banners.length === 0) return
  currentIndex.value = (currentIndex.value - 1 + props.banners.length) % props.banners.length
}
</script>

<template>
  <section v-if="banners.length > 0" class="hero-carousel" aria-label="Öne Çıkan Kampanyalar">
    <div
      v-for="(banner, idx) in banners"
      v-show="idx === currentIndex"
      :key="banner.id"
      class="hero-carousel__slide"
    >
      <img :src="banner.imageDesktop" :alt="banner.title" class="hero-carousel__bg">
      <div class="container hero-carousel__content">
        <h1 class="hero-carousel__title">{{ banner.title }}</h1>
        <p class="hero-carousel__subtitle">{{ banner.subtitle }}</p>
        <NuxtLink :to="banner.ctaLink">
          <AppButton variant="outline" size="lg">{{ banner.ctaLabel }}</AppButton>
        </NuxtLink>
      </div>
    </div>

    <button type="button" class="hero-carousel__arrow hero-carousel__arrow--prev" aria-label="Önceki slayt" @click="prev">
      <AppIcon name="chevron-left" :size="20" />
    </button>
    <button type="button" class="hero-carousel__arrow hero-carousel__arrow--next" aria-label="Sonraki slayt" @click="next">
      <AppIcon name="chevron-right" :size="20" />
    </button>

    <div class="hero-carousel__dots" role="tablist" aria-label="Slayt göstergeleri">
      <button
        v-for="(banner, idx) in banners"
        :key="`dot-${banner.id}`"
        type="button"
        role="tab"
        :aria-selected="idx === currentIndex"
        :aria-label="`${idx + 1}. slayta git`"
        class="hero-carousel__dot"
        :class="{ 'is-active': idx === currentIndex }"
        @click="currentIndex = idx"
      />
    </div>
  </section>
</template>

<style scoped>
.hero-carousel {
  position: relative;
  width: 100%;
  min-height: 360px;
  background-color: var(--color-bg-header);
  color: var(--color-text-inverse);
  overflow: hidden;
  display: flex;
  align-items: center;
}

@media (min-width: 768px) {
  .hero-carousel {
    min-height: 460px;
  }
}

.hero-carousel__slide {
  width: 100%;
  padding: var(--space-12) 0;
}

.hero-carousel__bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 0;
}

.hero-carousel__content {
  position: relative;
  z-index: 1;
  max-width: 640px;
  padding-left: 52px;
  padding-right: 52px;
}

@media (min-width: 1024px) {
  .hero-carousel__content {
    padding-left: var(--container-padding);
    padding-right: var(--container-padding);
  }
}

.hero-carousel__title {
  font-size: 36px;
  margin-bottom: var(--space-3);
}

@media (min-width: 1024px) {
  .hero-carousel__title {
    font-size: 56px;
  }
}

.hero-carousel__subtitle {
  font-size: var(--text-base);
  color: rgba(255, 255, 255, 0.88);
  margin: 0 0 var(--space-6);
  max-width: 480px;
}

.hero-carousel__arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
  width: 40px;
  height: 40px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  background-color: rgba(31, 27, 31, 0.55);
  color: var(--color-text-inverse);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.hero-carousel__arrow--prev {
  left: 12px;
}

.hero-carousel__arrow--next {
  right: 12px;
}

.hero-carousel__dots {
  position: absolute;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
  display: flex;
  gap: 8px;
}

.hero-carousel__dot {
  width: 24px;
  height: 3px;
  border: 0;
  background-color: rgba(255, 255, 255, 0.4);
  cursor: pointer;
}

.hero-carousel__dot.is-active {
  background-color: var(--color-accent-gold);
}
</style>
