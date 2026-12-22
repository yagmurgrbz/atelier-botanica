<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import type { Product } from '~/types'
import AppButton from '../atoms/AppButton.vue'
import AppDivider from '../atoms/AppDivider.vue'
import AppIcon from '../atoms/AppIcon.vue'
import AppTag from '../atoms/AppTag.vue'
import ProductPrice from '../molecules/ProductPrice.vue'
import VariantSelector from '../molecules/VariantSelector.vue'
import QuantitySelector from '../molecules/QuantitySelector.vue'
import RatingSummary from '../molecules/RatingSummary.vue'
import ScentNotesList from '../molecules/ScentNotesList.vue'

interface Props {
  product: Product
  isFavorite?: boolean
  ratingOverride?: number
  reviewCountOverride?: number
}

const props = withDefaults(defineProps<Props>(), {
  isFavorite: false,
  ratingOverride: undefined,
  reviewCountOverride: undefined
})

const effectiveRating = computed(() => props.ratingOverride ?? props.product.rating)
const effectiveReviewCount = computed(() => props.reviewCountOverride ?? props.product.reviewCount)

const emit = defineEmits<{
  addToCart: [payload: { product: Product; variantId: string; quantity: number }]
  toggleFavorite: [product: Product]
}>()

const selectedVariantId = ref('')
const quantity = ref(1)
const isClientMounted = ref(false)

onMounted(() => {
  isClientMounted.value = true
})

const effectiveFavorite = computed(() => isClientMounted.value && props.isFavorite)

watch(
  () => props.product,
  (next) => {
    const inStockVariant = next.variants.find((v) => v.inStock)
    selectedVariantId.value = inStockVariant?.id ?? next.variants[0]?.id ?? ''
    quantity.value = 1
  },
  { immediate: true }
)

const activeVariant = computed(
  () =>
    props.product.variants.find((v) => v.id === selectedVariantId.value) ??
    props.product.variants[0]
)

function handleAdd(): void {
  if (!activeVariant.value) return
  emit('addToCart', {
    product: props.product,
    variantId: activeVariant.value.id,
    quantity: quantity.value
  })
}
</script>

<template>
  <div class="pd-info">
    <div class="pd-info__meta">
      <AppTag :label="product.scentFamily" />
      <RatingSummary :rating="effectiveRating" :review-count="effectiveReviewCount" />
    </div>

    <h1 class="pd-info__title">{{ product.title }}</h1>
    <p class="pd-info__subtitle">{{ product.subtitle }}</p>

    <div v-if="activeVariant" class="pd-info__price">
      <ProductPrice :price="activeVariant.price" :compare-at-price="activeVariant.compareAtPrice" />
      <span class="pd-info__sku">SKU: {{ activeVariant.sku }}</span>
    </div>

    <AppDivider />

    <div class="pd-info__variants">
      <VariantSelector v-model="selectedVariantId" :variants="product.variants" />
    </div>

    <div class="pd-info__actions">
      <QuantitySelector v-model="quantity" :min="1" :max="20" />
      <AppButton
        variant="dark"
        size="lg"
        class="pd-info__add-btn"
        :disabled="!activeVariant?.inStock"
        @click="handleAdd"
      >
        {{ activeVariant?.inStock ? 'Sepete Ekle' : 'Stokta Yok' }}
      </AppButton>
      <button
        type="button"
        class="pd-info__fav-btn"
        :aria-label="effectiveFavorite ? 'Favorilerden çıkar' : 'Favorilere ekle'"
        :aria-pressed="effectiveFavorite"
        @click="emit('toggleFavorite', product)"
      >
        <AppIcon :name="effectiveFavorite ? 'heart-filled' : 'heart'" :size="20" />
      </button>
    </div>

    <p class="pd-info__description">{{ product.description }}</p>

    <AppDivider />

    <ScentNotesList :notes="product.scentNotes" />
  </div>
</template>

<style scoped>
.pd-info {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.pd-info__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  flex-wrap: wrap;
}

.pd-info__title {
  font-size: clamp(26px, 3vw, 36px);
  color: var(--color-text-primary);
}

.pd-info__subtitle {
  font-size: var(--text-base);
  color: var(--color-text-secondary);
}

.pd-info__price {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-3);
}

.pd-info__sku {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.pd-info__actions {
  display: flex;
  align-items: stretch;
  gap: var(--space-3);
  flex-wrap: wrap;
}

.pd-info__add-btn {
  flex: 1;
  min-width: 180px;
}

.pd-info__fav-btn {
  width: 46px;
  height: 46px;
  border: 1px solid var(--color-border-strong);
  background: var(--color-bg-surface);
  color: var(--color-text-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.pd-info__description {
  font-size: var(--text-sm);
  line-height: 1.7;
  color: var(--color-text-secondary);
}
</style>
