<script setup lang="ts">
import { computed } from 'vue'
import type { GuestOrder, Order, OrderExtras } from '~/types'
import AppButton from '../atoms/AppButton.vue'
import AppPrice from '../atoms/AppPrice.vue'
import AppDivider from '../atoms/AppDivider.vue'

interface Props {
  order: Order | GuestOrder
  extras?: OrderExtras | null
}

const props = withDefaults(defineProps<Props>(), {
  extras: null
})

const isGuestOrder = computed(() => 'isGuest' in props.order && props.order.isGuest === true)
const guestOrder = computed(() => (isGuestOrder.value ? (props.order as GuestOrder) : null))

const effectiveCoupon = computed(
  () => guestOrder.value?.couponCode ?? props.extras?.couponCode ?? ''
)
const effectiveDiscount = computed(
  () => guestOrder.value?.discountAmount ?? props.extras?.discountAmount ?? 0
)
const effectiveGiftWrap = computed(
  () => guestOrder.value?.giftWrap ?? props.extras?.giftWrap ?? false
)
const effectiveGiftWrapCost = computed(
  () => guestOrder.value?.giftWrapCost ?? props.extras?.giftWrapCost ?? 0
)
const effectiveGiftNote = computed(
  () => guestOrder.value?.giftNote ?? props.extras?.giftNote ?? ''
)
</script>

<template>
  <article class="order-confirm">
    <p class="order-confirm__eyebrow">
      {{ isGuestOrder ? 'Misafir Sipariş Onayı' : 'Sipariş Onayı' }}
    </p>
    <h1 class="order-confirm__title">Teşekkürler, Siparişiniz Alındı</h1>
    <p class="order-confirm__code">Sipariş Numarası: <strong>{{ order.id }}</strong></p>

    <div v-if="guestOrder" class="order-confirm__guest-box">
      <p><strong>İletişim:</strong> {{ guestOrder.guestEmail }} · {{ guestOrder.guestPhone }}</p>
      <p>
        <strong>Teslimat:</strong> {{ guestOrder.shippingAddress.fullName }} —
        {{ guestOrder.shippingAddress.addressLine }}, {{ guestOrder.shippingAddress.district }} /
        {{ guestOrder.shippingAddress.city }}
        <span v-if="guestOrder.shippingAddress.postalCode">
          {{ guestOrder.shippingAddress.postalCode }}
        </span>
      </p>
    </div>

    <AppDivider />

    <ul class="order-confirm__items">
      <li
        v-for="item in order.items"
        :key="`${item.productId}-${item.variantId}`"
        class="order-confirm__item"
      >
        <span>{{ item.title }} ({{ item.variantLabel }}) × {{ item.quantity }}</span>
        <AppPrice :amount="item.price * item.quantity" />
      </li>
    </ul>

    <AppDivider />

    <div v-if="effectiveDiscount > 0" class="order-confirm__item order-confirm__discount">
      <span>İndirim ({{ effectiveCoupon }})</span>
      <span>-<AppPrice :amount="effectiveDiscount" /></span>
    </div>

    <div v-if="effectiveGiftWrap && effectiveGiftWrapCost > 0" class="order-confirm__item">
      <span>Hediye Paketi</span>
      <AppPrice :amount="effectiveGiftWrapCost" />
    </div>

    <p v-if="effectiveGiftNote" class="order-confirm__note">
      <strong>Hediye Notu:</strong> {{ effectiveGiftNote }}
    </p>

    <div class="order-confirm__item">
      <span>Kargo</span>
      <span v-if="order.shippingCost === 0">Ücretsiz</span>
      <AppPrice v-else :amount="order.shippingCost" />
    </div>

    <div class="order-confirm__total">
      <span>Toplam Tutar</span>
      <AppPrice :amount="order.total" />
    </div>

    <div class="order-confirm__actions">
      <NuxtLink v-if="!isGuestOrder" to="/account/orders">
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

.order-confirm__guest-box {
  background-color: var(--color-bg-subtle);
  padding: var(--space-3) var(--space-4);
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.order-confirm__guest-box p {
  margin: 0;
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

.order-confirm__discount {
  color: var(--color-accent-primary);
  font-weight: 500;
}

.order-confirm__note {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  margin: 0;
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
