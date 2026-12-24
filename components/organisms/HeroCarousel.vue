<script setup lang="ts">
import { ref } from 'vue'
import type { Banner } from '~/types'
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
      <img
        :src="banner.imageDesktop"
        :alt="banner.title"
        :loading="idx === 0 ? 'eager' : 'lazy'"
        :fetchpriority="idx === 0 ? 'high' : 'low'"
        decoding="async"
        class="hero-carousel__bg"
      >
      <div class="hero-carousel__overlay" aria-hidden="true" />
      <div class="container hero-carousel__content">
        <component :is="idx === 0 ? 'h1' : 'h2'" class="hero-carousel__title">{{ banner.title }}</component>
        <p class="hero-carousel__subtitle">{{ banner.subtitle }}</p>
        <NuxtLink :to="banner.ctaLink" class="hero-carousel__cta">
          {{ banner.ctaLabel }}
        </NuxtLink>
        <p class="hero-carousel__note">*Seçili koleksiyonlarda ve stoklarla sınırlıdır.</p>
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
  height: 440px;
  background-color: var(--color-bg-header);
  color: var(--color-text-inverse);
  overflow: hidden;
  display: flex;
  align-items: center;
}

@media (min-width: 1024px) {
  .hero-carousel {
    height: 562px;
  }
}

.hero-carousel__slide {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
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

.hero-carousel__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(19, 29, 25, 0.88) 0%, rgba(19, 29, 25, 0.66) 42%, rgba(19, 29, 25, 0.12) 75%);
  z-index: 1;
}

/* Dar ekranda metin görselin tamamına yayılır; geçiş de tüm yüzeyi kapsar. */
@media (max-width: 767px) {
  .hero-carousel__overlay {
    background: linear-gradient(180deg, rgba(19, 29, 25, 0.5) 0%, rgba(19, 29, 25, 0.82) 100%);
  }
}

.hero-carousel__content {
  position: relative;
  z-index: 2;
  padding-left: var(--container-padding);
  padding-right: var(--container-padding);
}

.hero-carousel__title {
  font-size: clamp(30px, 8vw, 38px);
  max-width: 560px;
  margin-bottom: var(--space-3);
}

@media (min-width: 1024px) {
  .hero-carousel__title {
    font-size: 60px;
  }
}

.hero-carousel__subtitle {
  font-size: var(--text-base);
  color: rgba(255, 255, 255, 0.9);
  margin: 0 0 var(--space-6);
  max-width: 460px;
}

.hero-carousel__cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 46px;
  padding: 0 32px;
  background-color: var(--color-text-artisanal);
  color: var(--color-text-primary);
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  transition: background-color var(--transition-fast), color var(--transition-fast);
}

.hero-carousel__cta:hover {
  background-color: #ffffff;
}

.hero-carousel__note {
  margin: var(--space-4) 0 0;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.72);
}

.hero-carousel__arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 3;
  width: 38px;
  height: 38px;
  border: 1px solid rgba(255, 255, 255, 0.4);
  background-color: rgba(31, 27, 31, 0.45);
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

@media (max-width: 1023px) {
  .hero-carousel__arrow {
    top: auto;
    bottom: 4px;
    transform: none;
  }
}

/* Sağ kenardaki yüzen sekmeler okun üstüne gelmesin. */
@media (min-width: 768px) {
  .hero-carousel__arrow--prev {
    left: 48px;
  }

  .hero-carousel__arrow--next {
    right: 48px;
  }
}

.hero-carousel__dots {
  position: absolute;
  bottom: 18px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
  display: flex;
  gap: 8px;
}

.hero-carousel__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  padding: 0;
  border: 1px solid #ffffff;
  background-color: transparent;
  cursor: pointer;
}

.hero-carousel__dot.is-active {
  background-color: #ffffff;
}
</style>
