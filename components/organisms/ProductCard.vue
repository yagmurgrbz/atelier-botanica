<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import type { Product } from '~/types'
import { getDefaultVariant } from '../../utils/productVariant'
import { productSrcset } from '../../utils/imageSrcset'
import AppImage from '../atoms/AppImage.vue'
import AppBadge from '../atoms/AppBadge.vue'
import AppIcon from '../atoms/AppIcon.vue'
import AppPrice from '../atoms/AppPrice.vue'

interface Props {
  product: Product
  isFavorite?: boolean
  compact?: boolean
  /** Ana sayfa şeridi: çerçeveli fiyat ve düğme. */
  boxed?: boolean
  /** İlk ekranda görünen kartın görseli beklemeden yüklenir. */
  priority?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isFavorite: false,
  compact: false,
  boxed: false,
  priority: false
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
    :class="{ 'product-card--compact': compact, 'product-card--boxed': boxed }"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
  >
    <div class="product-card__media">
      <NuxtLink :to="`/product/${product.id}`" class="product-card__link" :aria-label="product.title">
        <AppImage :src="activeImage" :alt="product.title" aspect-ratio="1 / 1" :loading="priority ? 'eager' : 'lazy'"
          :srcset="productSrcset(activeImage)"
          sizes="(min-width: 1024px) 25vw, 50vw"
        />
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
  height: 100%;
  background-color: var(--color-bg-surface);
}

.product-card__media {
  position: relative;
}

.product-card__badges {
  position: absolute;
  top: 16px;
  left: 16px;
}

.product-card__badges :deep(*) {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  padding: 4px;
  border-radius: 50%;
  background-color: #000000;
  color: #ffffff;
  font-size: 9px;
  line-height: 1.2;
  text-align: center;
}

.product-card__actions {
  position: absolute;
  top: 16px;
  right: 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

@media (hover: hover) {
  .product-card__actions {
    opacity: 0;
    transition: opacity var(--transition-fast);
  }

  .product-card:hover .product-card__actions,
  .product-card:focus-within .product-card__actions {
    opacity: 1;
  }
}

.product-card__icon-action {
  width: 32px;
  height: 32px;
  border: 0;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.92);
  color: var(--color-text-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.product-card__body {
  padding: var(--space-6) var(--space-2) var(--space-4);
  flex: 1;
}

.product-card__title {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-family: var(--font-heading);
  font-size: 16px;
  line-height: 1.35;
  color: var(--color-text-primary);
}

@media (min-width: 768px) {
  .product-card__title {
    font-size: 19px;
  }
}

.product-card__footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  padding: 0 var(--space-2) var(--space-8);
}

.product-card__price-box :deep(*) {
  white-space: nowrap;
}

.product-card__add-btn {
  height: 38px;
  min-width: 124px;
  padding: 0 var(--space-4);
  border: 0;
  background-color: var(--color-btn-dark);
  color: var(--color-text-inverse);
  font-size: 12px;
  white-space: nowrap;
  cursor: pointer;
}

.product-card__add-btn:hover:not(:disabled) {
  opacity: 0.85;
}

.product-card__add-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

/* Ürün sayfasındaki öneri şeritleri: ortalı metin, tam genişlik bordo düğme. */
.product-card--compact .product-card__body,
.product-card--compact .product-card__footer {
  flex-direction: column;
  text-align: center;
  padding: var(--space-2) 0;
}

.product-card--compact .product-card__title {
  font-family: var(--font-body);
  font-size: 14px;
  color: var(--color-text-secondary);
}

.product-card--compact .product-card__price-box {
  font-size: 16px;
  font-weight: 700;
}

.product-card--compact .product-card__price-box :deep(*) {
  font-size: 16px;
}

.product-card--compact .product-card__add-btn {
  width: 100%;
  height: 40px;
  min-width: 0;
  background-color: var(--color-btn-wine);
  text-transform: uppercase;
  font-weight: 600;
}

.product-card--boxed .product-card__body {
  padding: var(--space-4) 0 var(--space-3);
}

.product-card--boxed .product-card__title {
  font-family: var(--font-body);
  font-size: 13px;
}

.product-card--boxed .product-card__footer {
  display: grid;
  grid-template-columns: 1fr;
  gap: 6px;
  padding: 0;
}

.product-card--boxed .product-card__price-box,
.product-card--boxed .product-card__add-btn {
  display: flex;
  align-items: center;
  height: 36px;
  min-width: 0;
  padding: 0 var(--space-3);
  border: 1px solid var(--color-text-primary);
}

.product-card--boxed .product-card__add-btn {
  justify-content: center;
  background-color: transparent;
  color: var(--color-text-primary);
  text-transform: uppercase;
}

@media (min-width: 1280px) {
  .product-card--boxed .product-card__footer {
    grid-template-columns: 1fr auto;
  }
}
</style>
