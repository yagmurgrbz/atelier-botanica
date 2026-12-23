<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import type { Product } from '~/types'
import { getDefaultVariant } from '../../utils/productVariant'
import AppImage from '../atoms/AppImage.vue'
import AppBadge from '../atoms/AppBadge.vue'
import AppIcon from '../atoms/AppIcon.vue'
import AppPrice from '../atoms/AppPrice.vue'

interface Props {
  product: Product
  isFavorite?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isFavorite: false
})

const emit = defineEmits<{
  addToCart: [product: Product]
  quickView: [product: Product]
  toggleFavorite: [product: Product]
}>()

const isHovered = ref(false)
const isClientMounted = ref(false)

onMounted(() => {
  isClientMounted.value = true
})

const effectiveFavorite = computed(() => isClientMounted.value && props.isFavorite)

const primaryVariant = computed(() => getDefaultVariant(props.product))
const activeImage = computed(() => {
  if (isHovered.value && props.product.images[1]) {
    return props.product.images[1]
  }
  return props.product.images[0] ?? '/images/products/perfume-1.jpg'
})
</script>

<template>
  <article
    class="product-card"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
  >
    <div class="product-card__media">
      <NuxtLink :to="`/product/${product.id}`" class="product-card__link" :aria-label="product.title">
        <AppImage :src="activeImage" :alt="product.title" aspect-ratio="1 / 1" />
      </NuxtLink>

      <div v-if="product.badge" class="product-card__badges">
        <AppBadge variant="default">{{ product.badge }}</AppBadge>
      </div>

      <div class="product-card__actions">
        <button
          type="button"
          class="product-card__icon-action"
          :aria-label="effectiveFavorite ? 'Favorilerden çıkar' : 'Favorilere ekle'"
          @click="emit('toggleFavorite', product)"
        >
          <AppIcon :name="effectiveFavorite ? 'heart-filled' : 'heart'" :size="15" />
        </button>
        <button
          type="button"
          class="product-card__icon-action"
          aria-label="Hızlı önizleme"
          @click="emit('quickView', product)"
        >
          <AppIcon name="search" :size="15" />
        </button>
      </div>
    </div>

    <div class="product-card__body">
      <NuxtLink :to="`/product/${product.id}`" class="product-card__title">
        {{ product.title }}
      </NuxtLink>
    </div>

    <div v-if="primaryVariant" class="product-card__footer">
      <div class="product-card__price-box">
        <AppPrice
          :amount="primaryVariant.price"
          :compare-at-price="primaryVariant.compareAtPrice"
          size="md"
        />
      </div>
      <button
        type="button"
        class="product-card__add-btn"
        :disabled="!primaryVariant.inStock"
        @click="emit('addToCart', product)"
      >
        {{ primaryVariant.inStock ? 'Sepete Ekle' : 'Tükendi' }}
      </button>
    </div>
  </article>
</template>

<style scoped>
.product-card {
  display: flex;
  flex-direction: column;
  background-color: var(--color-bg-surface);
  transition: border-color var(--transition-fast);
}

.product-card__media {
  position: relative;
  overflow: hidden;
  background-color: var(--color-bg-product);
}

.product-card__badges {
  position: absolute;
  top: 10px;
  left: 10px;
}

.product-card__actions {
  position: absolute;
  top: 10px;
  right: 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.product-card__icon-action {
  width: 30px;
  height: 30px;
  border: 1px solid var(--color-border);
  background-color: rgba(255, 255, 255, 0.92);
  color: var(--color-text-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.product-card__media :deep(img) {
  transition: transform var(--transition-base);
}

.product-card:hover .product-card__media :deep(img) {
  transform: scale(1.03);
}

@media (prefers-reduced-motion: reduce) {
  .product-card:hover .product-card__media :deep(img) {
    transform: none;
  }
}

.product-card__body {
  padding: 12px 4px;
  flex: 1;
}

.product-card__title {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-family: var(--font-heading);
  font-size: 17px;
  line-height: 1.3;
  color: var(--color-text-primary);
}

@media (min-width: 768px) {
  .product-card__title {
    font-size: 20px;
  }
}

.product-card__footer {
  display: grid;
  grid-template-columns: 1fr 1fr;
  height: 42px;
  border: 1px solid var(--color-border);
}

/* Dar kartlarda indirimli fiyat bölünmesin: eski fiyat üste alınır. */
.product-card__price-box :deep(*) {
  white-space: nowrap;
}

.product-card__price-box > :deep(*) {
  flex-direction: column;
  gap: 0;
  line-height: 1.2;
}

@media (min-width: 768px) {
  .product-card__footer {
    height: 46px;
  }
}

.product-card__price-box {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
  border-right: 1px solid var(--color-border);
  min-width: 0;
}

.product-card__add-btn {
  border: 0;
  background-color: var(--color-bg-surface);
  color: var(--color-text-primary);
  font-size: 10px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 0 4px;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--transition-fast), color var(--transition-fast);
}

@media (min-width: 768px) {
  .product-card__add-btn {
    font-size: 11px;
    letter-spacing: 0.14em;
    padding: 0 8px;
  }
}

.product-card__add-btn:hover:not(:disabled) {
  background-color: var(--color-btn-dark);
  color: var(--color-text-inverse);
}

.product-card__add-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
</style>
