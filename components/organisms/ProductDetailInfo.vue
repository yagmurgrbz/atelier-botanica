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
import AppIcon from '../atoms/AppIcon.vue'
import AppRating from '../atoms/AppRating.vue'
import ProductPrice from '../molecules/ProductPrice.vue'
import VariantSelector from '../molecules/VariantSelector.vue'
import QuantitySelector from '../molecules/QuantitySelector.vue'
import ScentNotesList from '../molecules/ScentNotesList.vue'

interface Props {
  product: Product
  isFavorite?: boolean
  rating?: number
  reviewCount?: number
}

const props = withDefaults(defineProps<Props>(), {
  isFavorite: false,
  rating: 0,
  reviewCount: 0
})

const emit = defineEmits<{
  addToCart: [payload: { product: Product; variantId: string; quantity: number }]
  toggleFavorite: [product: Product]
  variantChange: [payload: { variant: ProductVariant; index: number }]
  openFindInStore: [variantLabel: string]
}>()

const selectedVariantId = ref('')
const quantity = ref(1)
const isClientMounted = ref(false)
type TabKey = 'description' | 'ingredients' | 'usage' | 'faq' | 'reviews'
const activeTab = ref<TabKey>('description')
const tabs: { key: TabKey; label: string }[] = [
  { key: 'description', label: 'Açıklama' },
  { key: 'ingredients', label: 'Ürün İçeriği' },
  { key: 'usage', label: 'Kullanım' },
  { key: 'faq', label: 'Sıkça Sorulan Sorular' }
]

const tabsRef = ref<HTMLElement | null>(null)

function showReviews(): void {
  activeTab.value = 'reviews'
  tabsRef.value?.scrollIntoView({ behavior: 'smooth' })
}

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
    activeTab.value = 'description'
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

const expertNote = computed(() => {
  const { top, heart, base } = props.product.scentNotes
  return `${top.join(' ve ')} ile açılan koku, kalpte ${heart.join(', ')} notalarına, ardından ${base.join(', ')} izlerine bırakıyor.`
})

async function shareProduct(): Promise<void> {
  if (navigator.share) {
    await navigator.share({ title: props.product.title, url: window.location.href }).catch(() => undefined)
  } else {
    await navigator.clipboard?.writeText(window.location.href)
  }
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
    <div class="pd-info__top">
      <div class="pd-info__gallery">
        <slot name="gallery" />
      </div>

      <div class="pd-info__panel">
        <div class="pd-info__heading">
          <h1 class="pd-info__title">{{ product.title }}</h1>
          <button
            type="button"
            class="pd-info__icon-btn"
            :aria-label="effectiveFavorite ? 'Favorilerden çıkar' : 'Favorilere ekle'"
            :aria-pressed="effectiveFavorite"
            @click="emit('toggleFavorite', product)"
          >
            <AppIcon :name="effectiveFavorite ? 'heart-filled' : 'heart'" :size="20" />
          </button>
          <button type="button" class="pd-info__icon-btn" aria-label="Ürünü paylaş" @click="shareProduct">
            <AppIcon name="bag" :size="20" />
          </button>
        </div>

        <button v-if="reviewCount > 0" type="button" class="pd-info__rating" @click="showReviews">
          <span>{{ rating.toFixed(1) }}</span>
          <AppRating :rating="rating" />
          <span>{{ reviewCount }} Değerlendirme</span>
        </button>

        <VariantSelector v-model="selectedVariantId" :variants="product.variants" :image="product.images[0]" />

        <dl class="pd-info__performance">
          <div class="pd-info__chip">
            <dt>Koku Karakteri</dt>
            <dd>{{ product.scentFamily }}</dd>
          </div>
          <template v-if="scentPerformance">
            <div class="pd-info__chip">
              <dt>Yayılma</dt>
              <dd>{{ scentPerformance.sillageLabel }}</dd>
            </div>
            <div class="pd-info__chip">
              <dt>Kalıcılık Seviyesi</dt>
              <dd>{{ scentPerformance.longevityLabel }}</dd>
            </div>
          </template>
        </dl>

        <div class="pd-info__expert">
          <p class="pd-info__expert-title">Koku Uzmanı Notu</p>
          <p class="pd-info__expert-text">{{ expertNote }}</p>
        </div>

        <div v-if="activeVariant" class="pd-info__price">
          <ProductPrice :price="activeVariant.price" :compare-at-price="activeVariant.compareAtPrice" symbol-after />
          <AppBadge v-if="!activeVariant.inStock" variant="outline">Stokta Yok</AppBadge>
        </div>

        <NuxtLink
          v-if="product.collectionSlug"
          :to="`/collections/${product.collectionSlug}`"
          class="pd-info__collection-link"
        >
          Koleksiyonun Diğer Ürünleri
        </NuxtLink>

        <div class="pd-info__actions">
          <AppButton
            variant="dark"
            size="lg"
            class="pd-info__add-btn"
            :disabled="!activeVariant?.inStock"
            @click="handleAdd"
          >
            {{ activeVariant?.inStock ? 'Sepete Ekle' : 'Stokta Yok' }}
          </AppButton>
          <QuantitySelector v-model="quantity" :min="1" :max="20" />
        </div>

        <button
          type="button"
          class="pd-info__store-btn"
          @click="emit('openFindInStore', activeVariant?.label ?? '')"
        >
          <AppIcon name="map-pin" :size="16" />
          <span>Mağazada Bul</span>
        </button>

        <NuxtLink to="/gift-finder" class="pd-info__finder">
          <strong>Aradığınız koku bu değil mi?</strong>
          <span>Birkaç soruyla size en uygun kokuyu bulalım.</span>
        </NuxtLink>
      </div>
    </div>

    <div ref="tabsRef" class="pd-info__tabs" role="tablist" aria-label="Ürün bilgileri">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        type="button"
        role="tab"
        class="pd-info__tab pd-info__acc-trigger"
        :class="{ 'is-active': activeTab === tab.key }"
        :aria-selected="activeTab === tab.key"
        @click="activeTab = tab.key"
      >
        {{ tab.label }}
      </button>
      <button
        v-if="$slots.reviews"
        type="button"
        role="tab"
        class="pd-info__tab"
        :class="{ 'is-active': activeTab === 'reviews' }"
        :aria-selected="activeTab === 'reviews'"
        @click="activeTab = 'reviews'"
      >
        Yorumlar
      </button>
    </div>

    <div class="pd-info__acc-body" role="tabpanel">
      <template v-if="activeTab === 'description'">
        <p><strong>{{ product.title }}</strong></p>
        <p>{{ product.description }}</p>
        <ScentNotesList :notes="product.scentNotes" />
        <p v-if="activeVariant" class="pd-info__acc-code">Ürün Kodu: {{ activeVariant.sku }}</p>
      </template>
      <p v-else-if="activeTab === 'ingredients'">{{ ingredientsText }}</p>
      <p v-else-if="activeTab === 'usage'">{{ usageText }}</p>
      <template v-else-if="activeTab === 'faq'">
        <div v-for="faq in faqList" :key="faq.question" class="pd-info__faq-row">
          <p class="pd-info__faq-q">{{ faq.question }}</p>
          <p class="pd-info__faq-a">{{ faq.answer }}</p>
        </div>
      </template>
      <slot v-else name="reviews" />
    </div>

    <ul class="pd-info__benefits">
      <li><AppIcon name="bag" :size="24" />1.500 TL ve üzeri ücretsiz teslimat</li>
      <li><AppIcon name="heart" :size="24" />Ücretsiz hediye paketi</li>
      <li><AppIcon name="map-pin" :size="24" />Mağazadan teslim seçeneği</li>
    </ul>
  </div>
</template>

<style scoped>
.pd-info__rating {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: var(--space-2);
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-text-secondary);
  font-size: var(--text-sm);
  cursor: pointer;
}

.pd-info__top {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-8);
  margin: var(--space-8) 0 var(--space-12);
}

@media (min-width: 1024px) {
  .pd-info__top {
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
    gap: var(--space-16);
  }
}

.pd-info__panel {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-5);
  max-width: 560px;
}

.pd-info__heading {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  width: 100%;
}

.pd-info__title {
  flex: 1;
  font-size: clamp(24px, 2.4vw, 30px);
  font-weight: 600;
}

.pd-info__icon-btn {
  padding: 6px;
  border: 0;
  background: transparent;
  color: var(--color-text-primary);
  cursor: pointer;
}

.pd-info__performance {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0;
}

.pd-info__chip {
  display: flex;
  border: 1px solid var(--color-btn-dark);
  font-size: var(--text-xs);
}

.pd-info__chip dt {
  padding: 3px 8px;
  background-color: var(--color-btn-dark);
  color: var(--color-text-inverse);
  font-weight: 600;
}

.pd-info__chip dd {
  margin: 0;
  padding: 3px 8px;
}

.pd-info__expert {
  width: 100%;
  padding: var(--space-3) 0;
  border-block: 1px solid var(--color-border);
}

.pd-info__expert-title {
  margin: 0 0 4px;
  font-size: var(--text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.pd-info__expert-text {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}

.pd-info__price {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  font-size: var(--text-xl);
}

.pd-info__collection-link {
  padding: 6px 12px;
  background-color: var(--color-btn-dark);
  color: var(--color-text-inverse);
  font-size: var(--text-xs);
}

.pd-info__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  width: 100%;
}

.pd-info__add-btn {
  min-width: 190px;
}

.pd-info__store-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0;
  border: 0;
  background: transparent;
  font-size: var(--text-xs);
  font-weight: 600;
  cursor: pointer;
}

.pd-info__finder {
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: var(--space-3) var(--space-5);
  background-color: #f3e3d3;
  font-size: var(--text-sm);
}

.pd-info__tabs {
  display: flex;
  justify-content: space-between;
  gap: var(--space-6);
  overflow-x: auto;
  border-bottom: 1px solid var(--color-border);
}

.pd-info__tab {
  padding: var(--space-3) var(--space-3);
  border: 0;
  border-bottom: 2px solid transparent;
  background: transparent;
  font-family: var(--font-heading);
  font-size: var(--text-sm);
  text-transform: uppercase;
  white-space: nowrap;
  color: var(--color-text-secondary);
  cursor: pointer;
}

.pd-info__tab.is-active {
  border-bottom-color: #6b4f3a;
  color: var(--color-text-primary);
  font-weight: 600;
}

.pd-info__acc-body {
  padding: var(--space-6) 0;
  font-size: var(--text-sm);
  line-height: 1.7;
}

.pd-info__acc-code {
  margin-top: var(--space-3);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.pd-info__faq-row + .pd-info__faq-row {
  margin-top: var(--space-3);
}

.pd-info__faq-q {
  font-weight: 600;
  margin: 0 0 2px;
}

.pd-info__faq-a {
  margin: 0;
}

.pd-info__benefits {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: var(--space-4);
  margin: 0 0 var(--space-10);
  padding: var(--space-6) 0;
  border-block: 1px solid var(--color-border);
  list-style: none;
  font-size: var(--text-sm);
}

.pd-info__benefits li {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-3);
}
</style>
