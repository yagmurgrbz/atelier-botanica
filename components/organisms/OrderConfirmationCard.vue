<script setup lang="ts">
import type { Order } from '~/types'
import AppButton from '../atoms/AppButton.vue'
import AppPrice from '../atoms/AppPrice.vue'
import AppDivider from '../atoms/AppDivider.vue'

interface Props {
  order: Order
}

defineProps<Props>()
</script>

<template>
  <article class="order-confirm">
    <p class="order-confirm__eyebrow">Sipariş Onayı</p>
    <h1 class="order-confirm__title">Teşekkürler, Siparişiniz Alındı</h1>
    <p class="order-confirm__code">Sipariş Numarası: <strong>{{ order.id }}</strong></p>

    <AppDivider />

    <ul class="order-confirm__items">
      <li v-for="item in order.items" :key="`${item.productId}-${item.variantId}`" class="order-confirm__item">
        <span>{{ item.title }} ({{ item.variantLabel }}) × {{ item.quantity }}</span>
        <AppPrice :amount="item.price * item.quantity" />
      </li>
    </ul>

    <AppDivider />

    <div class="order-confirm__total">
      <span>Toplam Tutar</span>
      <AppPrice :amount="order.total" />
    </div>

    <div class="order-confirm__actions">
      <NuxtLink to="/account/orders">
        <AppButton variant="dark">Siparişlerime Git</AppButton>
      </NuxtLink>
      <NuxtLink to="/">
        <AppButton variant="outline">Alışverişe Devam Et</AppButton>
      </NuxtLink>
    </div>
  </article>
</template>

<style scoped>
.order-confirm {
  max-width: 640px;
  margin: 0 auto;
  padding: var(--space-8);
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.order-confirm__eyebrow {
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--color-accent-gold);
}

.order-confirm__title {
  font-size: clamp(24px, 3vw, 32px);
  color: var(--color-text-primary);
}

.order-confirm__code {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}

.order-confirm__items {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: var(--space-2);
}

.order-confirm__item,
.order-confirm__total {
  display: flex;
  justify-content: space-between;
  gap: var(--space-3);
  font-size: var(--text-sm);
}

.order-confirm__total {
  font-weight: 600;
  font-size: var(--text-base);
}

.order-confirm__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-2);
}
</style>
