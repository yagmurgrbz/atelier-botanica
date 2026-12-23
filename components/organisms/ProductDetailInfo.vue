<script setup lang="ts">
import { getDefaultVariant } from '../../utils/productVariant'
import { computed, onMounted, ref, watch } from 'vue'
import type { Product, ProductVariant } from '~/types'
import {
  getProductFaqs,
  getProductIngredients,
  getProductUsage,
  getScentPerformance
} from '~/utils/productDetails'
import AppBadge from '../atoms/AppBadge.vue'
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
  variantChange: [payload: { variant: ProductVariant; index: number }]
  openFindInStore: [variantLabel: string]
}>()

const selectedVariantId = ref('')
const quantity = ref(1)
const isClientMounted = ref(false)
type AccordionKey = 'description' | 'ingredients' | 'usage' | 'faq'
const openAccordion = ref<AccordionKey | null>('description')

onMounted(() => {
  isClientMounted.value = true
})

const effectiveFavorite = computed(() => isClientMounted.value && props.isFavorite)

watch(
  () => props.product,
  (next) => {
    const preferred = getDefaultVariant(next)
    const initial = preferred?.inStock ? preferred : (next.variants.find((v) => v.inStock) ?? preferred)
    selectedVariantId.value = initial?.id ?? ''
    quantity.value = 1
    openAccordion.value = 'description'
  },
  { immediate: true }
)

const activeVariantIndex = computed(() => {
  const idx = props.product.variants.findIndex((v) => v.id === selectedVariantId.value)
  return idx >= 0 ? idx : 0
})

const activeVariant = computed(
  () => props.product.variants[activeVariantIndex.value] ?? props.product.variants[0]
)

watch(
  activeVariant,
  (next) => {
    if (next) {
      emit('variantChange', { variant: next, index: activeVariantIndex.value })
    }
  },
  { immediate: true }
)

const scentPerformance = computed(() => getScentPerformance(props.product))
const ingredientsText = computed(() => getProductIngredients(props.product))
const usageText = computed(() => getProductUsage(props.product))
const faqList = computed(() => getProductFaqs(props.product))

function toggleAccordion(key: AccordionKey): void {
  openAccordion.value = openAccordion.value === key ? null : key
}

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
      <div class="pd-info__tags">
        <AppTag :label="product.scentFamily" />
        <AppBadge v-if="activeVariant" :variant="activeVariant.inStock ? 'default' : 'outline'">
          {{ activeVariant.inStock ? 'Stokta Var' : 'Stokta Yok' }}
        </AppBadge>
      </div>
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

    <button
      type="button"
      class="pd-info__store-btn"
      @click="emit('openFindInStore', activeVariant?.label ?? '')"
    >
      <AppIcon name="map-pin" :size="16" />
      <span>Mağazada Bul</span>
    </button>

    <div v-if="scentPerformance" class="pd-info__performance">
      <div class="pd-info__perf-row">
        <span class="pd-info__perf-label">Kalıcılık</span>
        <div class="pd-info__perf-dots" :aria-label="scentPerformance.longevityLabel">
          <span
            v-for="dot in 5"
            :key="`lon-${dot}`"
            class="pd-info__dot"
            :class="{ 'is-filled': dot <= scentPerformance.longevityLevel }"
          />
          <span class="pd-info__perf-text">{{ scentPerformance.longevityLabel }}</span>
        </div>
      </div>
      <div class="pd-info__perf-row">
        <span class="pd-info__perf-label">Yayılma</span>
        <div class="pd-info__perf-dots" :aria-label="scentPerformance.sillageLabel">
          <span
            v-for="dot in 5"
            :key="`sil-${dot}`"
            class="pd-info__dot"
            :class="{ 'is-filled': dot <= scentPerformance.sillageLevel }"
          />
          <span class="pd-info__perf-text">{{ scentPerformance.sillageLabel }}</span>
        </div>
      </div>
    </div>

    <AppDivider />

    <ScentNotesList :notes="product.scentNotes" />

    <AppDivider />

    <div class="pd-info__accordions">
      <div class="pd-info__acc-item">
        <button
          type="button"
          class="pd-info__acc-trigger"
          :aria-expanded="openAccordion === 'description'"
          @click="toggleAccordion('description')"
        >
          <span>Açıklama</span>
          <AppIcon
            name="chevron-right"
            :size="16"
            class="pd-info__acc-icon"
            :class="{ 'is-open': openAccordion === 'description' }"
          />
        </button>
        <div v-if="openAccordion === 'description'" class="pd-info__acc-body">
          <p>{{ product.description }}</p>
          <p v-if="activeVariant" class="pd-info__acc-code">Ürün Kodu: {{ activeVariant.sku }}</p>
        </div>
      </div>

      <div class="pd-info__acc-item">
        <button
          type="button"
          class="pd-info__acc-trigger"
          :aria-expanded="openAccordion === 'ingredients'"
          @click="toggleAccordion('ingredients')"
        >
          <span>Ürün İçeriği</span>
          <AppIcon
            name="chevron-right"
            :size="16"
            class="pd-info__acc-icon"
            :class="{ 'is-open': openAccordion === 'ingredients' }"
          />
        </button>
        <div v-if="openAccordion === 'ingredients'" class="pd-info__acc-body">
          <p>{{ ingredientsText }}</p>
        </div>
      </div>

      <div class="pd-info__acc-item">
        <button
          type="button"
          class="pd-info__acc-trigger"
          :aria-expanded="openAccordion === 'usage'"
          @click="toggleAccordion('usage')"
        >
          <span>Kullanım</span>
          <AppIcon
            name="chevron-right"
            :size="16"
            class="pd-info__acc-icon"
            :class="{ 'is-open': openAccordion === 'usage' }"
          />
        </button>
        <div v-if="openAccordion === 'usage'" class="pd-info__acc-body">
          <p>{{ usageText }}</p>
        </div>
      </div>

      <div class="pd-info__acc-item">
        <button
          type="button"
          class="pd-info__acc-trigger"
          :aria-expanded="openAccordion === 'faq'"
          @click="toggleAccordion('faq')"
        >
          <span>Sıkça Sorulan Sorular</span>
          <AppIcon
            name="chevron-right"
            :size="16"
            class="pd-info__acc-icon"
            :class="{ 'is-open': openAccordion === 'faq' }"
          />
        </button>
        <div v-if="openAccordion === 'faq'" class="pd-info__acc-body">
          <div v-for="faq in faqList" :key="faq.question" class="pd-info__faq-row">
            <p class="pd-info__faq-q">{{ faq.question }}</p>
            <p class="pd-info__faq-a">{{ faq.answer }}</p>
          </div>
        </div>
      </div>
    </div>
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

.pd-info__tags {
  display: flex;
  align-items: center;
  gap: var(--space-2);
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

.pd-info__store-btn {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border: 1px solid var(--color-border-strong);
  background-color: var(--color-bg-surface);
  color: var(--color-text-primary);
  font-size: var(--text-xs);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  cursor: pointer;
}

.pd-info__store-btn:hover {
  border-color: var(--color-text-primary);
}

.pd-info__performance {
  background-color: var(--color-bg-subtle);
  padding: var(--space-3) var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.pd-info__perf-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  flex-wrap: wrap;
}

.pd-info__perf-label {
  font-size: var(--text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-primary);
}

.pd-info__perf-dots {
  display: flex;
  align-items: center;
  gap: 5px;
}

.pd-info__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: 1px solid var(--color-text-primary);
}

.pd-info__dot.is-filled {
  background-color: var(--color-text-primary);
}

.pd-info__perf-text {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  margin-left: 6px;
}

.pd-info__accordions {
  display: flex;
  flex-direction: column;
}

.pd-info__acc-item {
  border-bottom: 1px solid var(--color-border);
}

.pd-info__acc-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-3) 0;
  border: 0;
  background: transparent;
  font-size: var(--text-sm);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-text-primary);
  cursor: pointer;
}

.pd-info__acc-icon {
  transition: transform var(--transition-fast);
}

.pd-info__acc-icon.is-open {
  transform: rotate(90deg);
}

.pd-info__acc-body {
  padding-bottom: var(--space-4);
  font-size: var(--text-sm);
  line-height: 1.7;
  color: var(--color-text-secondary);
}

.pd-info__acc-code {
  margin-top: var(--space-2);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.pd-info__faq-row + .pd-info__faq-row {
  margin-top: var(--space-3);
}

.pd-info__faq-q {
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 0 0 2px;
}

.pd-info__faq-a {
  margin: 0;
}
</style>
