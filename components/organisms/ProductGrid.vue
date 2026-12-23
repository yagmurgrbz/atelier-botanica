<script setup lang="ts">
import type { Product } from '~/types'
import AppSkeleton from '../atoms/AppSkeleton.vue'
import EmptyState from '../molecules/EmptyState.vue'
import ProductCard from './ProductCard.vue'

interface Props {
  products: Product[]
  loading?: boolean
  columns?: 3 | 4
  favoriteIds?: string[]
}

withDefaults(defineProps<Props>(), {
  loading: false,
  columns: 4,
  favoriteIds: () => []
})

const emit = defineEmits<{
  addToCart: [product: Product]
  quickView: [product: Product]
  toggleFavorite: [product: Product]
}>()
</script>

<template>
  <div>
    <div v-if="loading" class="product-grid" :class="`product-grid--${columns}`">
      <div v-for="n in 4" :key="n" class="product-grid__skeleton">
        <AppSkeleton height="260px" />
        <AppSkeleton height="16px" width="70%" />
        <AppSkeleton height="20px" width="90%" />
      </div>
    </div>

    <EmptyState
      v-else-if="products.length === 0"
      title="Ürün bulunamadı"
      description="Seçtiğiniz filtrelere uygun ürün bulunamadı. Filtreleri temizleyerek tekrar deneyebilirsiniz."
    />

    <div v-else class="product-grid" :class="`product-grid--${columns}`">
      <ProductCard
        v-for="(product, index) in products"
        :key="product.id"
        :product="product"
        :priority="index < 2"
        :is-favorite="favoriteIds.includes(product.id)"
        @add-to-cart="emit('addToCart', $event)"
        @quick-view="emit('quickView', $event)"
        @toggle-favorite="emit('toggleFavorite', $event)"
      />
    </div>
  </div>
</template>

<style scoped>
.product-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

@media (min-width: 768px) {
  .product-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
  }
}

@media (min-width: 1024px) {
  .product-grid.product-grid--4 {
    grid-template-columns: repeat(4, 1fr);
  }
  .product-grid.product-grid--3 {
    grid-template-columns: repeat(3, 1fr);
  }
}

.product-grid__skeleton {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}
</style>
