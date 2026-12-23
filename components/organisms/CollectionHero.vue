<script setup lang="ts">
import AppImage from '../atoms/AppImage.vue'

interface Props {
  title: string
  subtitle?: string
  description?: string
  image?: string
  eyebrow?: string
}

withDefaults(defineProps<Props>(), {
  subtitle: '',
  description: '',
  image: '',
  eyebrow: ''
})
</script>

<template>
  <section class="collection-hero" :aria-label="title">
    <div v-if="image" class="collection-hero__media">
      <AppImage :src="image" :alt="title" aspect-ratio="16 / 5" />
      <div class="collection-hero__overlay" aria-hidden="true" />
    </div>
    <div class="container collection-hero__content" :class="{ 'has-image': Boolean(image) }">
      <p v-if="eyebrow" class="collection-hero__eyebrow">{{ eyebrow }}</p>
      <h1 class="collection-hero__title">{{ title }}</h1>
      <p v-if="subtitle" class="collection-hero__subtitle">{{ subtitle }}</p>
      <p v-if="description" class="collection-hero__desc">{{ description }}</p>
    </div>
  </section>
</template>

<style scoped>
.collection-hero {
  position: relative;
  background-color: var(--color-bg-subtle);
  border-bottom: 1px solid var(--color-border);
}

.collection-hero__media {
  position: relative;
  max-height: 320px;
  overflow: hidden;
}

.collection-hero__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(20, 20, 20, 0.28) 0%, rgba(20, 20, 20, 0.58) 100%);
}

.collection-hero__content {
  padding-top: var(--space-8);
  padding-bottom: var(--space-8);
  text-align: center;
}

.collection-hero__content.has-image {
  position: relative;
  z-index: 2;
  background-color: var(--color-bg-subtle);
  margin-top: -40px;
  padding: var(--space-6) var(--space-6);
  max-width: 760px;
  border: 1px solid var(--color-border);
}

.collection-hero__eyebrow {
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.16em;
  color: var(--color-accent-gold-text);
  margin-bottom: var(--space-2);
}

.collection-hero__title {
  font-size: clamp(28px, 3.2vw, 42px);
  color: var(--color-text-primary);
  margin-bottom: var(--space-2);
}

.collection-hero__title::after {
  content: '';
  display: block;
  width: 48px;
  height: 1px;
  margin: var(--space-3) auto 0;
  background-color: var(--color-accent-gold);
}

.collection-hero__subtitle {
  font-size: var(--text-base);
  color: var(--color-text-secondary);
  margin-bottom: var(--space-2);
}

.collection-hero__desc {
  max-width: 620px;
  margin: 0 auto;
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  line-height: 1.6;
}
</style>
