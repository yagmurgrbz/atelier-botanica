<script setup lang="ts">
import AppImage from '../atoms/AppImage.vue'

interface Props {
  eyebrow?: string
  title: string
  paragraphs: string[]
  image?: string
}

withDefaults(defineProps<Props>(), {
  eyebrow: '',
  image: ''
})
</script>

<template>
  <section class="editorial-sec" :aria-label="title">
    <div class="editorial-sec__grid">
      <div class="editorial-sec__content">
        <p v-if="eyebrow" class="editorial-sec__eyebrow">{{ eyebrow }}</p>
        <h2 class="editorial-sec__title">{{ title }}</h2>
        <p v-for="(p, idx) in paragraphs" :key="idx" class="editorial-sec__p">{{ p }}</p>
      </div>
      <div v-if="image" class="editorial-sec__media">
        <AppImage :src="image" :alt="title" aspect-ratio="4 / 3" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.editorial-sec {
  padding-top: var(--space-8);
  padding-bottom: var(--space-8);
}

.editorial-sec__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-8);
  align-items: center;
}

@media (min-width: 1024px) {
  .editorial-sec__grid {
    grid-template-columns: 1fr 1fr;
  }
}

.editorial-sec__eyebrow {
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--color-accent-gold);
  margin-bottom: var(--space-2);
}

.editorial-sec__title {
  font-size: clamp(24px, 2.8vw, 34px);
  color: var(--color-text-primary);
  margin-bottom: var(--space-4);
}

.editorial-sec__p {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.75;
  margin-bottom: var(--space-3);
}
</style>
