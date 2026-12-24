<script setup lang="ts">
import { formatLira } from '../../utils/formatPrice'
import { computed, ref } from 'vue'
import type { CartItem } from '~/types'
import { useFocusTrap } from '~/utils/focusTrap'
import AppButton from '../atoms/AppButton.vue'
import AppIcon from '../atoms/AppIcon.vue'
import AppPrice from '../atoms/AppPrice.vue'
import CartItemRow from '../molecules/CartItemRow.vue'
import QuantitySelector from '../molecules/QuantitySelector.vue'
import EmptyState from '../molecules/EmptyState.vue'

interface Props {
  isOpen: boolean
  items: CartItem[]
  freeShippingThreshold?: number
}

const props = withDefaults(defineProps<Props>(), {
  freeShippingThreshold: 1500
})

const emit = defineEmits<{
  close: []
  updateQuantity: [payload: { productId: string; variantId: string; quantity: number }]
  remove: [payload: { productId: string; variantId: string }]
  goToCart: []
  checkout: []
}>()

const subtotal = computed(() =>
  props.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
)

const totalCount = computed(() =>
  props.items.reduce((sum, item) => sum + item.quantity, 0)
)

const remainingForFreeShipping = computed(() =>
  Math.max(0, props.freeShippingThreshold - subtotal.value)
)

const progressPercent = computed(() =>
  Math.min(100, Math.round((subtotal.value / props.freeShippingThreshold) * 100))
)

const dialogRef = ref<HTMLElement | null>(null)
useFocusTrap(
  dialogRef,
  computed(() => props.isOpen),
  () => emit('close')
)
</script>

<template>
  <Teleport to="body">
    <div v-if="isOpen" class="drawer-backdrop" @click.self="emit('close')">
      <aside ref="dialogRef" tabindex="-1" class="mini-cart" role="dialog" aria-modal="true" aria-label="Sepetim">
        <header class="mini-cart__header">
          <h2 class="mini-cart__title">Sepetim ({{ totalCount }} ürün)</h2>
          <button type="button" class="mini-cart__close" aria-label="Sepeti kapat" @click="emit('close')">
            <AppIcon name="close" :size="20" />
          </button>
        </header>

        <div class="mini-cart__shipping">
          <p v-if="remainingForFreeShipping > 0" class="mini-cart__shipping-text">
            Ücretsiz kargo için <strong>{{ formatLira(remainingForFreeShipping) }}</strong> daha ekleyin.
          </p>
          <p v-else class="mini-cart__shipping-text is-unlocked">
            Tebrikler! Ücretsiz kargo hakkı kazandınız.
          </p>
          <div class="mini-cart__progress">
            <div class="mini-cart__progress-bar" :style="{ width: `${progressPercent}%` }" />
          </div>
        </div>

        <div class="mini-cart__body">
          <EmptyState
            v-if="items.length === 0"
            icon="bag"
            title="Sepetiniz Boş"
            description="Favori kokularınızı sepetinize ekleyerek alışverişe başlayabilirsiniz."
          />
          <CartItemRow
            v-for="item in items"
            :key="`${item.productId}-${item.variantId}`"
            :item="item"
            @remove="emit('remove', { productId: item.productId, variantId: item.variantId })"
          >
            <template #quantity>
              <QuantitySelector
                :model-value="item.quantity"
                @update:model-value="emit('updateQuantity', { productId: item.productId, variantId: item.variantId, quantity: $event })"
              />
            </template>
          </CartItemRow>
        </div>

        <footer v-if="items.length > 0" class="mini-cart__footer">
          <div class="mini-cart__subtotal">
            <span>Ara Toplam</span>
            <AppPrice :amount="subtotal" size="lg" />
          </div>
          <div class="mini-cart__actions">
            <AppButton variant="outline" block @click="emit('goToCart')">Sepeti Görüntüle</AppButton>
            <AppButton variant="dark" block @click="emit('checkout')">Ödemeye Geç</AppButton>
          </div>
        </footer>
      </aside>
    </div>
  </Teleport>
</template>

<style scoped>
.drawer-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.45);
  z-index: var(--z-drawer);
  display: flex;
  justify-content: flex-end;
}

.mini-cart {
  width: 100%;
  max-width: 360px;
  height: 100%;
  background-color: var(--color-bg-surface);
  display: flex;
  flex-direction: column;
}

.mini-cart__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-4) var(--space-5);
  border-bottom: 1px solid var(--color-border);
}

.mini-cart__title {
  font-size: var(--text-lg);
}

.mini-cart__close {
  border: 0;
  background: transparent;
  cursor: pointer;
  padding: 4px;
}

.mini-cart__shipping {
  padding: var(--space-3) var(--space-5);
  background-color: var(--color-bg-subtle);
  border-bottom: 1px solid var(--color-border);
}

.mini-cart__shipping-text {
  margin: 0 0 6px;
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}

.mini-cart__shipping-text.is-unlocked {
  color: var(--color-accent-primary);
  font-weight: 500;
}

.mini-cart__progress {
  height: 4px;
  background-color: var(--color-border);
}

.mini-cart__progress-bar {
  height: 100%;
  background-color: var(--color-accent-gold);
  transition: width var(--transition-base);
}

.mini-cart__body {
  flex: 1;
  overflow-y: auto;
  padding: var(--space-4) var(--space-5);
}

.mini-cart__footer {
  padding: var(--space-4) var(--space-5);
  border-top: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
}

.mini-cart__subtotal {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-3);
  font-size: var(--text-sm);
}

.mini-cart__actions {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}
</style>
