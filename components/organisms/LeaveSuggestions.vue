<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { Product } from '~/types'
import { useCart } from '~/composables/useCart'
import { useFavorites } from '~/composables/useFavorites'
import { useProducts } from '~/composables/useProducts'
import { useUiStore } from '~/stores/ui'
import { useFocusTrap } from '~/utils/focusTrap'
import AppIcon from '../atoms/AppIcon.vue'
import ProductCarousel from './ProductCarousel.vue'

/** "Çıkmadan Önce Bir Göz At" öneri penceresi. */
interface Props {
  isOpen: boolean
}

const props = defineProps<Props>()
const emit = defineEmits<{ close: [] }>()

const uiStore = useUiStore()
const { addToCart } = useCart()
const { favoriteIds, toggleFavorite } = useFavorites()
const { fetchFeaturedProducts } = useProducts()

const products = ref<Product[]>([])
const dialogRef = ref<HTMLElement | null>(null)
const visible = computed(() => props.isOpen && products.value.length > 0)

watch(
  () => props.isOpen,
  async (open) => {
    if (!open || products.value.length > 0) return
    try {
      const featured = await fetchFeaturedProducts()
      products.value = featured.filter((item) => item.variants.some((variant) => variant.inStock)).slice(0, 9)
    } catch {
      // Öneriler alınamazsa pencere açılmaz.
      emit('close')
    }
  }
)

function handleAdd(product: Product): void {
  emit('close')
  addToCart(product)
}

function handleQuickView(product: Product): void {
  emit('close')
  uiStore.openQuickView(product)
}

useFocusTrap(dialogRef, visible, () => emit('close'))
</script>

<template>
  <div v-if="visible" class="leave" @click.self="emit('close')">
    <div ref="dialogRef" class="leave__box" role="dialog" aria-modal="true" aria-labelledby="leave-title">
      <button type="button" class="leave__close" aria-label="Kapat" @click="emit('close')">
        <AppIcon name="close" :size="22" />
      </button>
      <h2 id="leave-title" class="leave__title">Çıkmadan Önce Bir Göz At</h2>
      <ProductCarousel
        title="Önerilen ürünler"
        hide-title
        three
        :products="products"
        :favorite-ids="favoriteIds"
        @add-to-cart="handleAdd"
        @quick-view="handleQuickView"
        @toggle-favorite="toggleFavorite($event.id, $event.title)"
      />
    </div>
  </div>
</template>

<style scoped>
.leave {
  position: fixed;
  inset: 0;
  z-index: 250;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
  background: rgba(0, 0, 0, 0.45);
}

.leave__box {
  position: relative;
  width: min(1056px, 100%);
  max-height: 100%;
  overflow-y: auto;
  padding: var(--space-8) var(--space-2) 0;
  border-radius: 4px;
  background: #ffffff;
}

.leave__close {
  position: absolute;
  top: 6px;
  right: 6px;
  border: 0;
  background: transparent;
  cursor: pointer;
}

.leave__title {
  margin: 0 var(--space-8) var(--space-6);
  font-family: var(--font-body);
  font-size: 24px;
  font-weight: 700;
  text-align: center;
}
</style>
