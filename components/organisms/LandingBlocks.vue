<script setup lang="ts">
import type { LandingBlock } from '~/utils/landingPages'
import AppIcon from '../atoms/AppIcon.vue'

interface Props {
  blocks: LandingBlock[]
  title: string
}

defineProps<Props>()
</script>

<template>
  <div class="landing">
    <h1 class="sr-only">{{ title }}</h1>

    <template v-for="(block, index) in blocks" :key="index">
      <section v-if="block.type === 'quote'" class="container">
        <div class="landing-quote">
          <AppIcon name="bag" :size="34" />
          <p class="landing__eyebrow">{{ block.eyebrow }}</p>
          <p class="landing-quote__text">{{ block.quote }}</p>
          <p class="landing-quote__author">{{ block.author }}</p>
          <img :src="block.image" alt="" class="landing-quote__image" />
        </div>
      </section>

      <section v-else-if="block.type === 'hero'" class="landing-hero">
        <img :src="block.image" alt="" class="landing-hero__image" />
        <div class="landing-hero__content">
          <p v-if="block.eyebrow" class="landing-hero__eyebrow">{{ block.eyebrow }}</p>
          <h2 class="landing-hero__title">{{ block.title }}</h2>
          <p v-if="block.text" class="landing-hero__text">{{ block.text }}</p>
          <NuxtLink v-if="block.cta" :to="block.cta.to" class="landing-hero__cta">{{ block.cta.label }}</NuxtLink>
        </div>
      </section>

      <section v-else-if="block.type === 'intro'" class="container landing-intro">
        <p v-if="block.eyebrow" class="landing__eyebrow">{{ block.eyebrow }}</p>
        <h2 class="landing__heading">{{ block.title }}</h2>
        <p v-if="block.text" class="landing__text">{{ block.text }}</p>
      </section>

      <section
        v-else-if="block.type === 'split'"
        class="container landing-split"
        :class="{ 'landing-split--reverse': block.reverse }"
      >
        <img :src="block.image" alt="" loading="lazy" class="landing-split__image" />
        <div class="landing-split__body">
          <h2 class="landing__heading">{{ block.title }}</h2>
          <p class="landing__text">{{ block.text }}</p>
          <NuxtLink v-if="block.cta" :to="block.cta.to" class="landing__cta">{{ block.cta.label }}</NuxtLink>
        </div>
      </section>

      <ul
        v-else-if="block.type === 'cards'"
        class="container landing-cards"
        :class="`landing-cards--${block.columns}`"
      >
        <li v-for="card in block.items" :key="card.title" class="landing-card">
          <img :src="card.image" alt="" loading="lazy" class="landing-card__image" :style="{ aspectRatio: block.ratio }" />
          <h2 class="landing-card__title">{{ card.title }}</h2>
          <p v-if="card.text" class="landing__text">{{ card.text }}</p>
          <NuxtLink v-if="card.cta" :to="card.cta.to" class="landing__cta">{{ card.cta.label }}</NuxtLink>
        </li>
      </ul>

      <div v-else-if="block.type === 'banner'" class="container landing-banner">
        <img :src="block.image" :alt="block.alt" loading="lazy" />
      </div>

      <section v-else-if="block.type === 'timeline'" class="container landing-timeline">
        <h2 class="landing-timeline__title">{{ block.title }}</h2>
        <ol class="landing-timeline__list">
          <li v-for="item in block.items" :key="item.year" class="landing-timeline__item">
            <div class="landing-timeline__body">
              <h3>{{ item.title }}</h3>
              <p class="landing__text">{{ item.text }}</p>
            </div>
            <p class="landing-timeline__year">
              <strong>{{ item.year }}</strong>
              <span>{{ item.label }}</span>
            </p>
            <img :src="item.image" alt="" loading="lazy" class="landing-timeline__image" />
          </li>
        </ol>
      </section>
    </template>
  </div>
</template>

<style scoped>
.landing {
  display: flex;
  flex-direction: column;
  gap: var(--space-12);
  padding-bottom: var(--space-12);
}

.landing__eyebrow {
  margin: 0;
  font-size: var(--text-xs);
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--color-text-secondary);
}

.landing__heading {
  font-size: clamp(22px, 2.6vw, 34px);
  font-weight: 500;
}

.landing__text {
  margin: 0;
  font-size: var(--text-sm);
  line-height: 1.8;
  color: var(--color-text-secondary);
}

.landing__cta {
  display: inline-block;
  padding: 10px 20px;
  border: 1px solid var(--color-text-primary);
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.landing__cta:hover {
  background-color: var(--color-text-primary);
  color: var(--color-text-inverse);
}

.landing-quote {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-12) var(--space-5) 0;
  background-color: #dcdcdc;
  text-align: center;
}

.landing-quote__text {
  margin: 0;
  font-family: var(--font-heading);
  font-size: clamp(20px, 2.4vw, 30px);
}

.landing-quote__author {
  margin: 0;
  font-size: var(--text-sm);
}

.landing-quote__image {
  width: 100%;
  max-height: 712px;
  object-fit: cover;
}

.landing-hero {
  position: relative;
  display: flex;
  align-items: center;
  min-height: clamp(360px, 42vw, 580px);
}

.landing-hero__image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.landing-hero::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(20, 12, 14, 0.82) 0%, rgba(20, 12, 14, 0.35) 60%, transparent 100%);
}

.landing-hero__content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
  max-width: 520px;
  margin-left: clamp(16px, 7vw, 110px);
  padding: var(--space-6);
  color: #ffffff;
  text-align: center;
}

.landing-hero__eyebrow {
  margin: 0;
  font-family: var(--font-heading);
  font-size: clamp(22px, 3vw, 38px);
  font-style: italic;
}

.landing-hero__title {
  color: #ffffff;
  font-size: clamp(28px, 4vw, 52px);
}

.landing-hero__text {
  margin: 0;
  font-size: var(--text-sm);
}

.landing-hero__cta {
  padding: 10px 22px;
  border: 1px solid #ffffff;
  font-size: var(--text-xs);
  text-transform: uppercase;
}

.landing-intro {
  max-width: 820px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
  padding-top: var(--space-6);
  text-align: center;
}

.landing-split {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  gap: var(--space-6);
}

.landing-split__image {
  width: 100%;
  aspect-ratio: 5 / 4;
  object-fit: cover;
}

.landing-split__body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-4);
  padding: 0 clamp(0px, 4vw, 60px);
}

@media (min-width: 768px) {
  .landing-split {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .landing-split--reverse .landing-split__image {
    order: 2;
  }
}

.landing-cards {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-5);
  list-style: none;
}

@media (min-width: 640px) {
  .landing-cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .landing-cards--3 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .landing-cards--4 {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.landing-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
  text-align: center;
}

.landing-card__image {
  width: 100%;
  object-fit: cover;
}

.landing-card__title {
  font-size: var(--text-lg);
  text-transform: uppercase;
}

.landing-banner img {
  width: 100%;
  aspect-ratio: 16 / 5;
  object-fit: cover;
}

.landing-timeline__title {
  margin-bottom: var(--space-8);
  text-align: center;
}

.landing-timeline__list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.landing-timeline__item {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-5);
  padding-bottom: var(--space-10);
}

.landing-timeline__year {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0;
}

.landing-timeline__year strong {
  font-family: var(--font-heading);
  font-size: 34px;
  font-weight: 400;
}

.landing-timeline__image {
  width: 100%;
  max-width: 390px;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

@media (min-width: 768px) {
  .landing-timeline__item {
    grid-template-columns: minmax(0, 1fr) 200px minmax(0, 1fr);
  }

  .landing-timeline__year {
    border-inline: 1px solid var(--color-border);
    justify-content: center;
  }
}
</style>
