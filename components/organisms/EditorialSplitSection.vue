<script setup lang="ts">
import AppButton from '../atoms/AppButton.vue'

interface Props {
  title: string
  description: string
  image: string
  ctaLabel?: string
  ctaLink: string
  reverse?: boolean
}

withDefaults(defineProps<Props>(), {
  ctaLabel: 'Keşfet',
  reverse: false
})
</script>

<template>
  <section class="container editorial-split">
    <div class="editorial-split__grid" :class="{ 'is-reversed': reverse }">
      <div class="editorial-split__media">
        <img :src="image" :alt="title" class="editorial-split__img">
      </div>
      <div class="editorial-split__content">
        <h2 class="editorial-split__title">{{ title }}</h2>
        <p class="editorial-split__desc">{{ description }}</p>
        <NuxtLink :to="ctaLink">
          <AppButton variant="primary" size="lg">{{ ctaLabel }}</AppButton>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.editorial-split {
  margin-top: var(--space-8);
  margin-bottom: var(--space-8);
}

.editorial-split__grid {
  display: grid;
  grid-template-columns: 1fr;
  align-items: center;
}

@media (min-width: 768px) {
  .editorial-split__grid {
    grid-template-columns: 1fr 1fr;
  }

  .editorial-split__grid.is-reversed .editorial-split__media {
    order: 2;
  }

  .editorial-split__grid.is-reversed .editorial-split__content {
    order: 1;
  }
}

.editorial-split__media {
  order: 2;
  aspect-ratio: 4 / 5;
  background-color: var(--color-bg-product);
  overflow: hidden;
}

@media (min-width: 768px) {
  .editorial-split__media {
    order: 1;
  }
}

.editorial-split__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.editorial-split__content {
  order: 1;
  padding: var(--space-6) var(--space-4);
}

@media (min-width: 768px) {
  .editorial-split__content {
    order: 2;
    padding: var(--space-12);
  }
}

.editorial-split__title {
  font-size: 38px;
  margin-bottom: var(--space-4);
}

@media (min-width: 1024px) {
  .editorial-split__title {
    font-size: 54px;
  }
}

.editorial-split__desc {
  font-size: 16px;
  line-height: 1.6;
  color: var(--color-text-secondary);
  margin: 0 0 var(--space-6);
}

@media (min-width: 1024px) {
  .editorial-split__desc {
    font-size: 18px;
  }
}
</style>
