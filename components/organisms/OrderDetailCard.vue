<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { Order, OrderExtras } from '~/types'
import { readOrderExtras } from '~/utils/cartExtras'
import { formatOrderStatus, formatShippingMethod } from '~/utils/orderStatus'
import AppBadge from '../atoms/AppBadge.vue'
import AppPrice from '../atoms/AppPrice.vue'
import AppDivider from '../atoms/AppDivider.vue'

interface Props {
  order: Order
}

const props = defineProps<Props>()
const localExtras = ref<OrderExtras | null>(null)

onMounted(() => {
  localExtras.value = readOrderExtras(props.order.id)
})
</script>

<template>
  <article class="order-detail">
    <div class="order-detail__head">
      <div>
        <h1 class="order-detail__title">Sipariş #{{ order.id }}</h1>
        <p class="order-detail__date">
          {{ new Date(order.createdAt).toLocaleString('tr-TR') }}
        </p>
      </div>
      <AppBadge variant="gold">{{ formatOrderStatus(order.status) }}</AppBadge>
    </div>

    <AppDivider />

    <ul class="order-detail__items">
      <li
        v-for="item in order.items"
        :key="`${item.productId}-${item.variantId}`"
        class="order-detail__item"
      >
        <span>{{ item.title }} ({{ item.variantLabel }}) × {{ item.quantity }}</span>
        <AppPrice :amount="item.price * item.quantity" />
      </li>
    </ul>

    <AppDivider />

    <div class="order-detail__summary">
      <div>
        <span>Ara Toplam</span>
        <AppPrice :amount="order.subtotal" />
      </div>
      <div v-if="(order.discountAmount ?? localExtras?.discountAmount ?? 0) > 0">
        <span>İndirim ({{ order.couponCode ?? localExtras?.couponCode }})</span>
        <span>-<AppPrice :amount="order.discountAmount ?? localExtras?.discountAmount ?? 0" /></span>
      </div>
      <div v-if="(order.giftWrapCost ?? localExtras?.giftWrapCost ?? 0) > 0">
        <span>Hediye Paketi</span>
        <AppPrice :amount="order.giftWrapCost ?? localExtras?.giftWrapCost ?? 0" />
      </div>
      <div v-if="order.giftNote ?? localExtras?.giftNote">
        <span>Not</span>
        <span>{{ order.giftNote ?? localExtras?.giftNote }}</span>
      </div>
      <div>
        <span>Kargo ({{ formatShippingMethod(order.shippingMethod) }})</span>
        <AppPrice :amount="order.shippingCost" />
      </div>
      <div class="order-detail__total">
        <span>Genel Toplam</span>
        <AppPrice :amount="order.total" />
      </div>
    </div>
  </article>
</template>

<style scoped>
.order-detail {
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
  padding: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.order-detail__head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--space-3);
}

.order-detail__title {
  font-size: var(--text-xl);
}

.order-detail__date {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.order-detail__items {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: var(--space-2);
}

.order-detail__item,
.order-detail__summary > div {
  display: flex;
  justify-content: space-between;
  font-size: var(--text-sm);
}

.order-detail__summary {
  display: grid;
  gap: var(--space-2);
}

.order-detail__total {
  font-weight: 600;
  font-size: var(--text-base);
}
</style>
