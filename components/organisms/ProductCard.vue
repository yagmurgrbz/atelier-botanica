<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Product } from '~/types'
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

const primaryVariant = computed(() => props.product.variants[0])
const activeImage = computed(() => {
  if (isHovered.value && props.product.images[1]) {
    return props.product.images[1]
  }
  return props.product.images[0] ?? '/images/placeholders/product-1.svg'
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

      <div class="product-card__badges">
        <AppBadge v-if="product.badge" variant="default">{{ product.badge }}</AppBadge>
        <AppBadge v-if="product.isFeatured" variant="delivery">Aynı Gün Kargo</AppBadge>
      </div>

      <div class="product-card__actions">
        <button
          type="button"
          class="product-card__icon-action"
          :aria-label="isFavorite ? 'Favorilerden çıkar' : 'Favorilere ekle'"
          @click="emit('toggleFavorite', product)"
        >
          <AppIcon :name="isFavorite ? 'heart-filled' : 'heart'" :size="16" />
        </button>
        <button
          type="button"
          class="product-card__icon-action"
          aria-label="Hızlı önizleme"
          @click="emit('quickView', product)"
        >
          <AppIcon name="search" :size="16" />
        </button>
      </div>
    </div>

    <div class="product-card__body">
      <p class="product-card__subtitle">{{ product.subtitle }}</p>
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
  border: 1px solid transparent;
  transition: border-color var(--transition-fast);
}

.product-card:hover {
  border-color: var(--color-border-strong);
}

.product-card__media {
  position: relative;
  background-color: var(--color-bg-product);
}

.product-card__badges {
  position: absolute;
  top: 10px;
  left: 10px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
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
  width: 32px;
  height: 32px;
  border: 1px solid var(--color-border);
  background-color: rgba(255, 255, 255, 0.92);
  color: var(--color-text-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.product-card__icon-action:hover {
  border-color: var(--color-text-primary);
}

.product-card__body {
  padding: 12px 10px;
  flex: 1;
}

.product-card__subtitle {
  margin: 0 0 4px;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-text-secondary);
}

.product-card__title {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-family: var(--font-heading);
  font-size: 18px;
  line-height: 1.25;
  color: var(--color-text-primary);
}

.product-card__footer {
  display: grid;
  grid-template-columns: 1fr 1fr;
  height: 46px;
  border-top: 1px solid var(--color-border-strong);
}

.product-card__price-box {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 8px;
  border-right: 1px solid var(--color-border-strong);
}

.product-card__add-btn {
  border: 0;
  background-color: var(--color-bg-surface);
  color: var(--color-text-primary);
  font-size: 11px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  cursor: pointer;
  transition: background-color var(--transition-fast), color var(--transition-fast);
}

.product-card__add-btn:hover:not(:disabled) {
  background-color: var(--color-text-primary);
  color: var(--color-text-inverse);
}

.product-card__add-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
</style>
