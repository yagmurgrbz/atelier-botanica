<script setup lang="ts">
import type { CartItem } from '~/types'
import CartItemRow from '../molecules/CartItemRow.vue'
import QuantitySelector from '../molecules/QuantitySelector.vue'
import EmptyState from '../molecules/EmptyState.vue'
import AppButton from '../atoms/AppButton.vue'

interface Props {
  items: CartItem[]
}

defineProps<Props>()

const emit = defineEmits<{
  updateQuantity: [payload: { productId: string; variantId: string; quantity: number }]
  remove: [payload: { productId: string; variantId: string }]
}>()
</script>

<template>
  <section class="cart-list" aria-label="Sepet Ürünleri">
    <EmptyState
      v-if="items.length === 0"
      title="Sepetiniz şu anda boş"
      description="İmza parfümlerimiz ve ev kokularımız arasından seçim yapabilirsiniz."
    >
      <template #action>
        <NuxtLink to="/category/parfum">
          <AppButton variant="dark">Alışverişe Başla</AppButton>
        </NuxtLink>
      </template>
    </EmptyState>

    <div v-else class="cart-list__items">
      <CartItemRow
        v-for="item in items"
        :key="`${item.productId}-${item.variantId}`"
        :item="item"
        @remove="emit('remove', { productId: item.productId, variantId: item.variantId })"
      >
        <template #quantity>
          <QuantitySelector
            :model-value="item.quantity"
            @update:model-value="
              emit('updateQuantity', {
                productId: item.productId,
                variantId: item.variantId,
                quantity: $event
              })
            "
          />
        </template>
      </CartItemRow>
    </div>
  </section>
</template>

<style scoped>
.cart-list__items {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
</style>
