<script setup lang="ts">
import type { Product } from '~/types'
import type { LandingBlock } from '~/utils/landingPages'
import AppIcon from '../atoms/AppIcon.vue'
import ProductCard from './ProductCard.vue'

interface Props {
  blocks: LandingBlock[]
  title: string
  tone?: 'gold'
  /** Vitrin bloğundaki ürün kartları. */
  products?: Product[]
  favoriteIds?: string[]
}

const props = withDefaults(defineProps<Props>(), { tone: undefined, products: () => [], favoriteIds: () => [] })

/** Vitrin kartı: katalog ürünü, sayfaya özel görselle gösterilir. */
function showcaseProduct(card: { id: string; image: string }): Product | undefined {
  const product = props.products.find((item) => item.id === card.id)
  return product && { ...product, images: [card.image] }
}

const emit = defineEmits<{
  addToCart: [product: Product]
  quickView: [product: Product]
  toggleFavorite: [product: Product]
}>()
</script>

<template>
  <div class="landing" :class="{ 'landing--gold': tone === 'gold' }">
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

      <section
        v-else-if="block.type === 'hero'"
        class="landing-hero"
        :class="{ 'landing-hero--light': block.light, 'landing-hero--boxed': block.boxed }"
      >
        <img :src="block.image" alt="" class="landing-hero__image" />
        <div class="landing-hero__content">
          <p v-if="block.eyebrow" class="landing-hero__eyebrow">{{ block.eyebrow }}</p>
          <h2 v-if="block.title" class="landing-hero__title">{{ block.title }}</h2>
          <p v-if="block.text" class="landing-hero__text">{{ block.text }}</p>
          <NuxtLink v-if="block.cta" :to="block.cta.to" class="landing-hero__cta">{{ block.cta.label }}</NuxtLink>
        </div>
      </section>

      <section v-else-if="block.type === 'intro'" class="container landing-intro">
        <p v-if="block.eyebrow" class="landing__eyebrow">{{ block.eyebrow }}</p>
        <h2 v-if="block.title" class="landing__heading">{{ block.title }}</h2>
        <p v-if="block.text" class="landing__text">{{ block.text }}</p>
        <NuxtLink v-if="block.cta" :to="block.cta.to" class="landing__cta">{{ block.cta.label }}</NuxtLink>
      </section>

      <section
        v-else-if="block.type === 'split'"
        class="landing-split"
        :class="[
          block.variant === 'full' || block.variant === 'band' ? '' : 'container',
          block.variant ? `landing-split--${block.variant}` : '',
          block.tone ? `landing-split--${block.tone}` : '',
          { 'landing-split--reverse': block.reverse }
        ]"
      >
        <img :src="block.image" alt="" loading="lazy" class="landing-split__image" />
        <div class="landing-split__body">
          <p v-if="block.eyebrow" class="landing__eyebrow">{{ block.eyebrow }}</p>
          <h2 class="landing__heading">{{ block.title }}</h2>
          <p class="landing__text">{{ block.text }}</p>
          <NuxtLink v-if="block.cta" :to="block.cta.to" class="landing__cta">{{ block.cta.label }}</NuxtLink>
        </div>
      </section>

      <ul
        v-else-if="block.type === 'cards'"
        class="container landing-cards"
        :class="[`landing-cards--${block.columns}`, { 'landing-cards--framed': block.framed }]"
      >
        <li v-for="card in block.items" :key="card.title" class="landing-card">
          <img :src="card.image" alt="" loading="lazy" class="landing-card__image" :style="{ aspectRatio: block.ratio }" />
          <h2 class="landing-card__title">{{ card.title }}</h2>
          <p v-if="card.text" class="landing__text">{{ card.text }}</p>
          <NuxtLink v-if="card.cta" :to="card.cta.to" class="landing__cta">{{ card.cta.label }}</NuxtLink>
        </li>
      </ul>

      <ul v-else-if="block.type === 'duo'" class="landing-duo">
        <li v-for="item in block.items" :key="item.title" class="landing-duo__item">
          <img :src="item.image" alt="" loading="lazy" />
          <div class="landing-duo__body">
            <h2>{{ item.title }}</h2>
            <p v-if="item.text">{{ item.text }}</p>
            <NuxtLink v-if="item.cta" :to="item.cta.to" class="landing-hero__cta">{{ item.cta.label }}</NuxtLink>
          </div>
        </li>
      </ul>

      <section v-else-if="block.type === 'notes'" class="landing-notes">
        <p class="landing-notes__eyebrow">{{ block.eyebrow }}</p>
        <h2>{{ block.title }}</h2>
        <ul class="container">
          <li v-for="note in block.items" :key="note.title">
            <h3>{{ note.title }}</h3>
            <p>{{ note.text }}</p>
          </li>
        </ul>
      </section>

      <section v-else-if="block.type === 'showcase'" class="landing-showcase">
        <p class="landing__eyebrow">{{ block.eyebrow }}</p>
        <h2 class="landing__heading">{{ block.title }}</h2>
        <div class="container landing-showcase__grid">
          <template v-for="(card, i) in block.cards" :key="card.id">
            <!-- Satır sırası: ürün | görsel, görsel | ürün -->
            <img v-if="i === 1" :src="block.images[1]" alt="" loading="lazy" />
            <div class="landing-showcase__product">
              <ProductCard
                v-if="showcaseProduct(card)"
                compact
                :product="(showcaseProduct(card) as Product)"
                :is-favorite="favoriteIds.includes(card.id)"
                @add-to-cart="emit('addToCart', $event)"
                @quick-view="emit('quickView', $event)"
                @toggle-favorite="emit('toggleFavorite', $event)"
              />
            </div>
            <img v-if="i === 0" :src="block.images[0]" alt="" loading="lazy" />
          </template>
        </div>
      </section>

      <ul v-else-if="block.type === 'mosaic'" class="container landing-mosaic">
        <li v-for="image in block.images" :key="image">
          <img :src="image" alt="" loading="lazy" />
        </li>
      </ul>

      <div v-else-if="block.type === 'map'" class="container">
        <div class="landing-map">
          <AppIcon name="map-pin" :size="36" />
          <p>{{ block.label }}</p>
        </div>
      </div>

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
  aspect-ratio: 2 / 1;
  object-fit: cover;
}

.landing--gold {
  padding-top: var(--space-8);
  background-color: #e3b98a;
}

.landing-hero--light {
  color: #2e1f12;
}

.landing-hero--light::after {
  display: none;
}

.landing-hero--light .landing-hero__content {
  color: #7c1a2c;
}

.landing-hero--light .landing-hero__title {
  color: #7c1a2c;
}

.landing-hero--light .landing-hero__cta {
  border-color: #1b1412;
  background-color: #1b1412;
  color: #ffffff;
}

.landing-hero--boxed {
  width: min(100% - 32px, 1326px);
  margin: var(--space-5) auto 0;
}

.landing-split--full {
  gap: 0;
}

.landing-split--full .landing-split__image {
  aspect-ratio: 1;
}

.landing-split--full + .landing-split--full {
  margin-top: calc(-1 * var(--space-12));
}

.landing-split--band {
  width: 100%;
  padding: var(--space-8) max(var(--container-padding), calc((100% - 1200px) / 2));
  background-color: #f8f7f5;
}

.landing-split--band + .landing-split--band {
  margin-top: calc(-1 * var(--space-12));
}

.landing-split--box {
  width: min(100% - 32px, 1326px);
  padding: 0;
  gap: 0;
  border: 1px solid currentColor;
}

.landing-split--box .landing-split__image {
  aspect-ratio: 3 / 2;
}

.landing-split--box .landing-split__body {
  align-items: center;
  padding: var(--space-6);
  text-align: center;
}

.landing-split--red {
  color: #8c2234;
}

.landing-split--gold {
  color: #9a7638;
}

.landing-cards--framed .landing-card {
  padding-bottom: var(--space-5);
  border: 1px solid #cbb892;
}

.landing-cards--framed .landing-card > :not(img) {
  margin-inline: var(--space-4);
}

.landing-duo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 480px), 1fr));
  padding: 0;
  margin: 0;
  list-style: none;
}

.landing-duo__item {
  position: relative;
}

.landing-duo__item img {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}

.landing-duo__body {
  position: absolute;
  inset: auto 0 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-2);
  padding: var(--space-8) var(--space-6) var(--space-6);
  background: linear-gradient(transparent, rgba(20, 12, 14, 0.85));
  color: #ffffff;
}

.landing-duo__body h2 {
  color: #ffffff;
  text-transform: uppercase;
}

.landing-duo__body p {
  margin: 0;
  font-size: var(--text-sm);
}

.landing-notes {
  padding: var(--space-10) 0;
  background-color: #2b0d14;
  color: #f1e3da;
  text-align: center;
}

.landing-notes h2 {
  margin-bottom: var(--space-6);
  color: #f1e3da;
  text-transform: uppercase;
}

.landing-notes__eyebrow {
  margin: 0 0 var(--space-2);
  font-size: var(--text-xs);
  letter-spacing: 0.2em;
}

.landing-notes ul {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: var(--space-4);
  list-style: none;
}

.landing-notes li {
  padding: var(--space-5) var(--space-3);
  border: 1px solid #8d5a48;
}

.landing-notes h3 {
  color: #f1e3da;
  font-size: var(--text-base);
}

.landing-notes li p {
  margin: var(--space-2) 0 0;
  font-size: var(--text-xs);
}

.landing-showcase {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-10) 0;
  background-color: #f8f7f5;
  text-align: center;
}

.landing-showcase__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  gap: var(--space-6);
}

.landing-showcase__grid > img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}

.landing-showcase__product {
  width: min(100%, 340px);
  justify-self: center;
}

@media (min-width: 768px) {
  .landing-showcase__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    max-width: 1000px;
  }
}

.landing-mosaic {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  list-style: none;
}

.landing-mosaic li {
  width: calc(25% - 6px);
}

.landing-mosaic img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}

.landing-map {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 400px;
  background-color: #eef0ee;
  color: var(--color-text-muted);
  font-size: var(--text-sm);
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
