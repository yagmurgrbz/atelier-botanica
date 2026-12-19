<script setup lang="ts">
import type { CartItem } from '~/types'
import AppImage from '../atoms/AppImage.vue'
import AppPrice from '../atoms/AppPrice.vue'
import AppIcon from '../atoms/AppIcon.vue'
import QuantitySelector from './QuantitySelector.vue'

interface Props {
  item: CartItem
}

defineProps<Props>()

const emit = defineEmits<{
  updateQuantity: [quantity: number]
  remove: []
}>()
</script>

<template>
  <article class="cart-item">
    <div class="cart-item__thumb">
      <AppImage :src="item.image" :alt="item.title" aspect-ratio="1 / 1" />
    </div>
    <div class="cart-item__info">
      <div class="cart-item__top">
        <div>
          <h4 class="cart-item__title">{{ item.title }}</h4>
          <p class="cart-item__variant">{{ item.variantLabel }}</p>
        </div>
        <button
          type="button"
          class="cart-item__remove"
          aria-label="Ürünü sepetten çıkar"
          @click="emit('remove')"
        >
          <AppIcon name="trash" :size="15" />
        </button>
      </div>
      <div class="cart-item__bottom">
        <QuantitySelector
          :model-value="item.quantity"
          @update:model-value="emit('updateQuantity', $event)"
        />
        <AppPrice :amount="item.price * item.quantity" size="sm" />
      </div>
    </div>
  </article>
</template>

<style scoped>
.cart-item {
  display: grid;
  grid-template-columns: 76px 1fr;
  gap: var(--space-3);
  padding: var(--space-4) 0;
  border-bottom: 1px solid var(--color-border);
}

.cart-item__thumb {
  width: 76px;
}

.cart-item__info {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--space-2);
}

.cart-item__top {
  display: flex;
  justify-content: space-between;
  gap: var(--space-2);
}

.cart-item__title {
  margin: 0;
  font-size: var(--text-sm);
  font-family: var(--font-body);
  font-weight: 500;
}

.cart-item__variant {
  margin: 2px 0 0;
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}

.cart-item__remove {
  border: 0;
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
  padding: 2px;
}

.cart-item__remove:hover {
  color: var(--color-danger);
}

.cart-item__bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
