<script setup lang="ts">
import { ref } from 'vue'
import type { Product } from '~/types'
import AppIcon from '../atoms/AppIcon.vue'
import ProductCard from './ProductCard.vue'

interface Props {
  title: string
  products: Product[]
  favoriteIds?: string[]
  /** Başlık dışarıda verildiğinde yalnızca erişilebilir ad olarak kullanılır. */
  hideTitle?: boolean
  /** Masaüstünde beş yerine dört ürün gösterir. */
  wide?: boolean
  /** Ürün kartlarını çerçeveli düğmeyle gösterir. */
  boxed?: boolean
  /** Öneri penceresi: masaüstünde üç ürün. */
  three?: boolean
}

withDefaults(defineProps<Props>(), { favoriteIds: () => [], hideTitle: false, wide: false, boxed: false, three: false })

const emit = defineEmits<{
  addToCart: [product: Product]
  quickView: [product: Product]
  toggleFavorite: [product: Product]
}>()

const track = ref<HTMLElement | null>(null)

function scroll(direction: 1 | -1): void {
  track.value?.scrollBy({ left: direction * track.value.clientWidth, behavior: 'smooth' })
}
</script>

<template>
  <section class="product-carousel" :class="{ 'is-wide': wide, 'is-three': three }" :aria-label="title">
    <h2 v-if="!hideTitle" class="product-carousel__title">{{ title }}</h2>
    <div class="product-carousel__wrap">
      <button type="button" class="product-carousel__nav" aria-label="Önceki ürünler" @click="scroll(-1)">
        <AppIcon name="chevron-left" :size="32" />
      </button>
      <div ref="track" class="product-carousel__track">
        <div v-for="product in products" :key="product.id" class="product-carousel__item">
          <ProductCard
            :compact="!boxed"
            :boxed="boxed"
            :product="product"
            :is-favorite="favoriteIds.includes(product.id)"
            @add-to-cart="emit('addToCart', $event)"
            @quick-view="emit('quickView', $event)"
            @toggle-favorite="emit('toggleFavorite', $event)"
          />
        </div>
      </div>
      <button type="button" class="product-carousel__nav" aria-label="Sonraki ürünler" @click="scroll(1)">
        <AppIcon name="chevron-right" :size="32" />
      </button>
    </div>
  </section>
</template>

<style scoped>
.product-carousel {
  margin-bottom: var(--space-12);
}

.product-carousel__title {
  margin-bottom: var(--space-6);
  font-family: var(--font-body);
  font-size: 24px;
  font-weight: 700;
  text-align: center;
}

.product-carousel__wrap {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.product-carousel__track {
  display: grid;
  flex: 1;
  grid-auto-flow: column;
  grid-auto-columns: calc((100% - 12px) / 2);
  gap: 12px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}

@media (min-width: 1024px) {
  .product-carousel__track {
    grid-auto-columns: calc((100% - 48px) / 5);
  }

  .is-wide .product-carousel__track {
    grid-auto-columns: calc((100% - 36px) / 4);
  }

  .is-three .product-carousel__track {
    grid-auto-columns: calc((100% - 44px) / 3);
    gap: 22px;
  }
}

.product-carousel__item {
  scroll-snap-align: start;
  min-width: 0;
}

.product-carousel__nav {
  flex: 0 0 auto;
  padding: 4px;
  border: 0;
  background: transparent;
  cursor: pointer;
}
</style>
