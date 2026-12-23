<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { Product } from '~/types'
import { getDefaultVariant } from '../../utils/productVariant'
import { useFocusTrap } from '~/utils/focusTrap'
import AppButton from '../atoms/AppButton.vue'
import AppIcon from '../atoms/AppIcon.vue'
import AppImage from '../atoms/AppImage.vue'
import ProductPrice from '../molecules/ProductPrice.vue'
import VariantSelector from '../molecules/VariantSelector.vue'
import ScentNotesList from '../molecules/ScentNotesList.vue'
import RatingSummary from '../molecules/RatingSummary.vue'

interface Props {
  product: Product | null
}

const props = defineProps<Props>()

const emit = defineEmits<{
  close: []
  addToCart: [payload: { product: Product; variantId: string }]
}>()

const selectedVariantId = ref('')

watch(
  () => props.product,
  (next) => {
    selectedVariantId.value = (next ? getDefaultVariant(next)?.id : undefined) ?? ''
  },
  { immediate: true }
)

const activeVariant = computed(() =>
  props.product?.variants.find((v) => v.id === selectedVariantId.value) ?? props.product?.variants[0]
)

const dialogRef = ref<HTMLElement | null>(null)
useFocusTrap(
  dialogRef,
  computed(() => Boolean(props.product)),
  () => emit('close')
)
</script>

<template>
  <Teleport to="body">
    <div v-if="product" class="modal-backdrop" @click.self="emit('close')">
      <div ref="dialogRef" tabindex="-1" class="quick-view" role="dialog" aria-modal="true" :aria-label="product.title">
        <button type="button" class="quick-view__close" aria-label="Önizlemeyi kapat" @click="emit('close')">
          <AppIcon name="close" :size="20" />
        </button>

        <div class="quick-view__grid">
          <div class="quick-view__media">
            <AppImage
              :src="product.images[0] ?? '/images/placeholders/product-1.svg'"
              :alt="product.title"
              aspect-ratio="1 / 1"
            />
          </div>
          <div class="quick-view__content">
            <p class="quick-view__sub">{{ product.subtitle }}</p>
            <h2 class="quick-view__title">{{ product.title }}</h2>
            <RatingSummary :rating="product.rating" :review-count="product.reviewCount" />
            <div v-if="activeVariant" class="quick-view__price">
              <ProductPrice
                :price="activeVariant.price"
                :compare-at-price="activeVariant.compareAtPrice"
                size="lg"
              />
            </div>
            <p class="quick-view__desc">{{ product.description }}</p>

            <VariantSelector
              v-model="selectedVariantId"
              :variants="product.variants"
            />

            <div class="quick-view__notes">
              <ScentNotesList :notes="product.scentNotes" />
            </div>

            <div class="quick-view__actions">
              <AppButton
                variant="dark"
                size="lg"
                block
                :disabled="!activeVariant?.inStock"
                @click="activeVariant && emit('addToCart', { product, variantId: activeVariant.id })"
              >
                {{ activeVariant?.inStock ? 'Sepete Ekle' : 'Stokta Yok' }}
              </AppButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: var(--z-modal);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
}

.quick-view {
  position: relative;
  width: 100%;
  max-width: 820px;
  max-height: 90vh;
  overflow-y: auto;
  background-color: var(--color-bg-surface);
  padding: var(--space-6);
}

.quick-view__close {
  position: absolute;
  top: 14px;
  right: 14px;
  border: 0;
  background: transparent;
  cursor: pointer;
}

.quick-view__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-6);
}

@media (min-width: 768px) {
  .quick-view__grid {
    grid-template-columns: 1fr 1.2fr;
  }
}

.quick-view__sub {
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-secondary);
  margin: 0 0 4px;
}

.quick-view__title {
  font-size: var(--text-2xl);
  margin-bottom: var(--space-2);
}

.quick-view__price {
  margin: var(--space-3) 0;
}

.quick-view__desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin: 0 0 var(--space-4);
}

.quick-view__notes {
  margin: var(--space-4) 0;
}

.quick-view__actions {
  margin-top: var(--space-5);
}
</style>
