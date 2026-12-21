<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useCart } from '~/composables/useCart'
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import CartList from '~/components/organisms/CartList.vue'
import CheckoutSummary from '~/components/organisms/CheckoutSummary.vue'
import Breadcrumb from '~/components/molecules/Breadcrumb.vue'
import AppButton from '~/components/atoms/AppButton.vue'

definePageMeta({
  layout: false
})

useSeoMeta({
  title: 'Sepetim | Atelier Botanica',
  description: 'Alışveriş sepetinizi inceleyin ve ödeme adımına geçin.'
})

const router = useRouter()
const {
  items,
  totalCount,
  subtotal,
  shippingCost,
  isEmpty,
  updateCartQuantity,
  removeFromCart,
  clearCart
} = useCart()
</script>

<template>
  <DefaultPageShell>
    <div class="container cart-page">
      <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Sepetim' }]" />

      <div class="cart-page__head">
        <h1 class="cart-page__title">Alışveriş Sepetim ({{ totalCount }} ürün)</h1>
        <AppButton v-if="!isEmpty" variant="ghost" size="sm" @click="clearCart">
          Sepeti Temizle
        </AppButton>
      </div>

      <div class="cart-page__grid" :class="{ 'is-empty': isEmpty }">
        <CartList
          :items="items"
          @update-quantity="updateCartQuantity($event.productId, $event.variantId, $event.quantity)"
          @remove="removeFromCart($event.productId, $event.variantId)"
        />

        <div v-if="!isEmpty" class="cart-page__summary">
          <CheckoutSummary
            :subtotal="subtotal"
            :shipping-cost="shippingCost"
            :item-count="totalCount"
          />
          <AppButton
            variant="dark"
            size="lg"
            block
            class="cart-page__checkout-btn"
            @click="router.push('/checkout')"
          >
            Ödemeye Geç
          </AppButton>
        </div>
      </div>
    </div>
  </DefaultPageShell>
</template>

<style scoped>
.cart-page {
  padding-top: var(--space-6);
  padding-bottom: var(--space-12);
}

.cart-page__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin: var(--space-4) 0 var(--space-6);
}

.cart-page__title {
  font-size: clamp(24px, 3vw, 34px);
}

.cart-page__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-8);
}

@media (min-width: 1024px) {
  .cart-page__grid:not(.is-empty) {
    grid-template-columns: 1.5fr 1fr;
    align-items: start;
  }
}

.cart-page__checkout-btn {
  margin-top: var(--space-4);
}
</style>
