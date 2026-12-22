<script setup lang="ts">
import { computed } from 'vue'
import AppDivider from '../atoms/AppDivider.vue'
import AppPrice from '../atoms/AppPrice.vue'

interface Props {
  subtotal: number
  shippingCost: number
  itemCount: number
  couponCode?: string
  discountAmount?: number
  giftWrap?: boolean
  giftWrapCost?: number
}

const props = withDefaults(defineProps<Props>(), {
  couponCode: '',
  discountAmount: 0,
  giftWrap: false,
  giftWrapCost: 0
})

const total = computed(
  () =>
    Math.max(0, props.subtotal - props.discountAmount) + props.giftWrapCost + props.shippingCost
)
</script>

<template>
  <aside class="checkout-summary" aria-label="Sipariş Özeti">
    <h2 class="checkout-summary__title">Sipariş Özeti</h2>
    <div class="checkout-summary__row">
      <span>Ürünler ({{ itemCount }} adet)</span>
      <AppPrice :amount="subtotal" size="sm" />
    </div>
    <div v-if="discountAmount > 0" class="checkout-summary__row checkout-summary__discount">
      <span>İndirim ({{ couponCode }})</span>
      <span>-<AppPrice :amount="discountAmount" size="sm" /></span>
    </div>
    <div v-if="giftWrap && giftWrapCost > 0" class="checkout-summary__row">
      <span>Hediye Paketi</span>
      <AppPrice :amount="giftWrapCost" size="sm" />
    </div>
    <div class="checkout-summary__row">
      <span>Kargo</span>
      <span v-if="shippingCost === 0" class="checkout-summary__free">Ücretsiz</span>
      <AppPrice v-else :amount="shippingCost" size="sm" />
    </div>
    <AppDivider />
    <div class="checkout-summary__total">
      <span>Toplam</span>
      <AppPrice :amount="total" size="lg" />
    </div>
  </aside>
</template>

<style scoped>
.checkout-summary {
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
  padding: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.checkout-summary__title {
  font-size: var(--text-xl);
  margin-bottom: var(--space-2);
}

.checkout-summary__row,
.checkout-summary__total {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: var(--text-sm);
}

.checkout-summary__discount {
  color: var(--color-accent-primary);
  font-weight: 500;
}

.checkout-summary__free {
  color: var(--color-accent-primary);
  font-weight: 500;
}

.checkout-summary__total {
  padding-top: var(--space-2);
  font-weight: 600;
}
</style>
