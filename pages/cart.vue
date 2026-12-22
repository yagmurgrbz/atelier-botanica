<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useCart } from '~/composables/useCart'
import { GIFT_WRAP_COST, validateCoupon } from '~/utils/cartExtras'
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import CartList from '~/components/organisms/CartList.vue'
import CheckoutSummary from '~/components/organisms/CheckoutSummary.vue'
import Breadcrumb from '~/components/molecules/Breadcrumb.vue'
import AppButton from '~/components/atoms/AppButton.vue'
import AppCheckbox from '~/components/atoms/AppCheckbox.vue'
import AppInput from '~/components/atoms/AppInput.vue'
import AppTextarea from '~/components/atoms/AppTextarea.vue'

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
  couponCode,
  giftWrap,
  giftNote,
  discountAmount,
  giftWrapCost,
  shippingCost,
  isEmpty,
  updateCartQuantity,
  removeFromCart,
  applyCoupon,
  removeCoupon,
  setGiftOptions,
  clearCart
} = useCart()

const couponInput = ref(couponCode.value)
const couponFeedback = ref('')
const couponIsError = ref(false)
const localGiftWrap = ref(giftWrap.value)
const localGiftNote = ref(giftNote.value)

watch(couponCode, (next) => {
  couponInput.value = next
})

watch([giftWrap, giftNote], ([w, n]) => {
  localGiftWrap.value = w
  localGiftNote.value = n
})

function handleApplyCoupon(): void {
  const check = validateCoupon(couponInput.value, subtotal.value)
  couponFeedback.value = check.message
  couponIsError.value = !check.valid
  if (check.valid) {
    applyCoupon(couponInput.value)
  }
}

function handleRemoveCoupon(): void {
  removeCoupon()
  couponInput.value = ''
  couponFeedback.value = ''
  couponIsError.value = false
}

function handleGiftChange(): void {
  setGiftOptions(localGiftWrap.value, localGiftNote.value)
}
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
        <div class="cart-page__left">
          <CartList
            :items="items"
            @update-quantity="updateCartQuantity($event.productId, $event.variantId, $event.quantity)"
            @remove="removeFromCart($event.productId, $event.variantId)"
          />

          <div v-if="!isEmpty" class="cart-page__extras">
            <div class="cart-page__gift-box">
              <AppCheckbox
                v-model="localGiftWrap"
                :label="`Hediye Paketi İstiyorum (+${GIFT_WRAP_COST.toFixed(2).replace('.', ',')} TL)`"
                @update:model-value="handleGiftChange"
              />
              <div v-if="localGiftWrap" class="cart-page__gift-note">
                <label for="cart-gift-note" class="cart-page__gift-label">
                  Hediye Notu (İsteğe Bağlı)
                </label>
                <AppTextarea
                  id="cart-gift-note"
                  v-model="localGiftNote"
                  :rows="2"
                  placeholder="Sevdiklerinize özel notunuzu yazın..."
                  @update:model-value="handleGiftChange"
                />
              </div>
            </div>
          </div>
        </div>

        <div v-if="!isEmpty" class="cart-page__summary">
          <div class="cart-page__coupon-box">
            <label for="cart-coupon-input" class="cart-page__coupon-label">
              İndirim Kuponu (Örn: BOTANICA10, TANISMA10)
            </label>
            <form class="cart-page__coupon-form" @submit.prevent="handleApplyCoupon">
              <AppInput
                id="cart-coupon-input"
                v-model="couponInput"
                placeholder="Kupon kodunuzu girin"
                :disabled="Boolean(couponCode)"
              />
              <AppButton v-if="!couponCode" type="submit" variant="outline">Uygula</AppButton>
              <AppButton v-else type="button" variant="ghost" @click="handleRemoveCoupon">
                Kaldır
              </AppButton>
            </form>
            <p
              v-if="couponFeedback"
              class="cart-page__coupon-msg"
              :class="{ 'is-error': couponIsError }"
              role="status"
            >
              {{ couponFeedback }}
            </p>
          </div>

          <CheckoutSummary
            :subtotal="subtotal"
            :coupon-code="couponCode"
            :discount-amount="discountAmount"
            :gift-wrap="giftWrap"
            :gift-wrap-cost="giftWrapCost"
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

.cart-page__left {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.cart-page__extras,
.cart-page__coupon-box {
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
  padding: var(--space-4);
}

.cart-page__gift-note {
  margin-top: var(--space-3);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.cart-page__gift-label,
.cart-page__coupon-label {
  display: block;
  font-size: var(--text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-text-secondary);
  margin-bottom: var(--space-2);
}

.cart-page__coupon-box {
  margin-bottom: var(--space-4);
}

.cart-page__coupon-form {
  display: flex;
  gap: var(--space-2);
}

.cart-page__coupon-msg {
  font-size: var(--text-xs);
  color: var(--color-accent-primary);
  margin: var(--space-2) 0 0;
}

.cart-page__coupon-msg.is-error {
  color: var(--color-danger);
}

.cart-page__checkout-btn {
  margin-top: var(--space-4);
}
</style>
