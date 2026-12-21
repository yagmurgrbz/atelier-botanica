<script setup lang="ts">
import type { Order } from '~/types'
import { formatOrderStatus } from '~/utils/orderStatus'
import AppBadge from '../atoms/AppBadge.vue'
import AppPrice from '../atoms/AppPrice.vue'
import AppButton from '../atoms/AppButton.vue'
import EmptyState from '../molecules/EmptyState.vue'

interface Props {
  orders: Order[]
}

defineProps<Props>()
</script>

<template>
  <section aria-label="Sipariş Geçmişi">
    <EmptyState
      v-if="orders.length === 0"
      title="Henüz siparişiniz bulunmuyor"
      description="İlk siparişinizi oluşturmak için koleksiyonlarımızı keşfedin."
    >
      <template #action>
        <NuxtLink to="/category/parfum">
          <AppButton variant="dark">Alışverişe Başla</AppButton>
        </NuxtLink>
      </template>
    </EmptyState>

    <div v-else class="order-list">
      <article v-for="order in orders" :key="order.id" class="order-card">
        <div class="order-card__head">
          <div>
            <p class="order-card__id">Sipariş #{{ order.id }}</p>
            <p class="order-card__date">{{ new Date(order.createdAt).toLocaleDateString('tr-TR') }}</p>
          </div>
          <AppBadge variant="gold">{{ formatOrderStatus(order.status) }}</AppBadge>
        </div>

        <div class="order-card__foot">
          <p class="order-card__count">{{ order.items.length }} kalem ürün</p>
          <AppPrice :amount="order.total" />
          <NuxtLink :to="`/account/orders/${order.id}`">
            <AppButton variant="outline" size="sm">Detay</AppButton>
          </NuxtLink>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.order-list {
  display: grid;
  gap: var(--space-4);
}

.order-card {
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.order-card__head,
.order-card__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-3);
}

.order-card__id {
  font-weight: 600;
  font-size: var(--text-sm);
}

.order-card__date,
.order-card__count {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}
</style>
