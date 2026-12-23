<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useCart } from '~/composables/useCart'
import { GIFT_WRAP_COST, validateCoupon } from '~/utils/cartExtras'
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import CartList from '~/components/organisms/CartList.vue'
import CheckoutSummary from '~/components/organisms/CheckoutSummary.vue'
import ProductCard from '~/components/organisms/ProductCard.vue'
import { useFavorites } from '~/composables/useFavorites'
import { useUiStore } from '~/stores/ui'
import type { ApiResponse, PaginatedResponse, Product } from '~/types'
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
  addToCart,
  updateCartQuantity,
  removeFromCart,
  applyCoupon,
  removeCoupon,
  setGiftOptions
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
const apiBase = useRuntimeConfig().public.apiBaseUrl
const uiStore = useUiStore()
const { favoriteIds, toggleFavorite } = useFavorites()

/** Sepetin altındaki iki öneri sekmesi. */
const tab = ref<'suggested' | 'collection'>('suggested')
const start = ref(0)
const suggested = ref<Product[]>([])
const sameCollection = ref<Product[]>([])

const inCart = computed(() => new Set(items.value.map((item) => item.productId)))
const pool = computed(() =>
  (tab.value === 'suggested' ? suggested.value : sameCollection.value).filter((p) => !inCart.value.has(p.id))
)
const visible = computed(() => pool.value.slice(start.value, start.value + 3))
const refill = computed(() => suggested.value.filter((p) => !inCart.value.has(p.id)).at(-1))

function selectTab(next: 'suggested' | 'collection'): void {
  tab.value = next
  start.value = 0
}

function slide(direction: 1 | -1): void {
  const length = Math.max(pool.value.length, 1)
  start.value = (start.value + direction * 3 + length) % length
}

async function loadSuggestions(productId: string | undefined): Promise<void> {
  try {
    const list = (query: Record<string, string | number>) =>
      $fetch<PaginatedResponse<Product>>(`${apiBase}/products`, { query: { limit: 12, ...query } })
    suggested.value = (await list({ sort: 'rating_desc' })).data
    if (!productId) return
    const product = (await $fetch<ApiResponse<Product>>(`${apiBase}/products/${productId}`)).data
    sameCollection.value = product.collectionSlug
      ? (await list({ collection: product.collectionSlug })).data
      : []
  } catch {
    // Öneriler yüklenemezse sepet yine kullanılabilir.
  }
}

if (import.meta.client) {
  watch(() => items.value[0]?.productId, loadSuggestions, { immediate: true })
}
</script>

<template>
  <DefaultPageShell>
    <div v-if="isEmpty" class="container cart-empty">
      <h1>Alışveriş sepetiniz boş!</h1>
      <p>Sepetiniz şu anda boş.<br />Alışverişe devam etmek için ürünleri sepetinize ekleyebilirsiniz.</p>
      <NuxtLink to="/category/parfum" class="cart-empty__btn">Alışverişe Başla</NuxtLink>
    </div>

    <div v-else class="container cart-page">
      <div class="cart-page__left">
        <h1 class="cart-page__title">Sepetim</h1>
        <p class="cart-page__count">{{ totalCount }} Ürün</p>

        <CartList
          :items="items"
          @update-quantity="updateCartQuantity($event.productId, $event.variantId, $event.quantity)"
          @remove="removeFromCart($event.productId, $event.variantId)"
        />

        <div class="cart-page__extras">
          <NuxtLink to="/" class="cart-page__continue">Alışverişe Devam Et</NuxtLink>
          <AppCheckbox
            v-model="localGiftWrap"
            :label="`Hediye Paketi İstiyorum (+${GIFT_WRAP_COST.toFixed(2).replace('.', ',')} TL)`"
            @update:model-value="handleGiftChange"
          />
          <div v-if="localGiftWrap" class="cart-page__gift-note">
            <label for="cart-gift-note">Hediye Notu (İsteğe Bağlı)</label>
            <AppTextarea
              id="cart-gift-note"
              v-model="localGiftNote"
              :rows="2"
              placeholder="Sevdiklerinize özel notunuzu yazın..."
              @update:model-value="handleGiftChange"
            />
          </div>
        </div>

        <div class="cart-page__tabs">
          <button type="button" :class="{ 'is-active': tab === 'suggested' }" :aria-pressed="tab === 'suggested'" @click="selectTab('suggested')">
            İlginizi Çekebilecek Ürünler
          </button>
          <button type="button" :class="{ 'is-active': tab === 'collection' }" :aria-pressed="tab === 'collection'" @click="selectTab('collection')">
            Koleksiyonu Tamamlayan Seçimler
          </button>
        </div>

        <div v-if="visible.length" class="cart-page__slider">
          <button type="button" class="cart-page__arrow" aria-label="Önceki ürünler" @click="slide(-1)">‹</button>
          <div class="cart-page__suggestions">
            <ProductCard
              v-for="product in visible"
              :key="product.id"
              compact
              :product="product"
              :is-favorite="favoriteIds.includes(product.id)"
              @add-to-cart="addToCart($event)"
              @quick-view="uiStore.openQuickView($event)"
              @toggle-favorite="toggleFavorite($event.id, $event.title)"
            />
          </div>
          <button type="button" class="cart-page__arrow" aria-label="Sonraki ürünler" @click="slide(1)">›</button>
        </div>
        <p v-else class="cart-page__none">Bu sekmede gösterilecek ürün yok.</p>
      </div>

      <aside class="cart-page__summary">
        <CheckoutSummary
          :subtotal="subtotal"
          :coupon-code="couponCode"
          :discount-amount="discountAmount"
          :gift-wrap="giftWrap"
          :gift-wrap-cost="giftWrapCost"
          :shipping-cost="shippingCost"
          :item-count="totalCount"
        />

        <label for="cart-coupon-input" class="cart-page__coupon-label">Kupon kodunuzu bu alana girin</label>
        <form class="cart-page__coupon-form" @submit.prevent="handleApplyCoupon">
          <AppInput id="cart-coupon-input" v-model="couponInput" placeholder="Kupon kodu" :disabled="Boolean(couponCode)" />
          <AppButton v-if="!couponCode" type="submit" variant="outline" aria-label="Kuponu uygula">›</AppButton>
          <AppButton v-else type="button" variant="ghost" @click="handleRemoveCoupon">Kaldır</AppButton>
        </form>
        <p v-if="couponFeedback" class="cart-page__coupon-msg" :class="{ 'is-error': couponIsError }" role="status">
          {{ couponFeedback }}
        </p>

        <AppButton variant="dark" size="lg" block @click="router.push('/checkout')">Ödeme Adımına Geç</AppButton>

        <div v-if="refill" class="cart-page__refill">
          <h2>Favori Kokunuz Hiç Bitmesin</h2>
          <ProductCard
            compact
            :product="refill"
            :is-favorite="favoriteIds.includes(refill.id)"
            @add-to-cart="addToCart($event)"
            @quick-view="uiStore.openQuickView($event)"
            @toggle-favorite="toggleFavorite($event.id, $event.title)"
          />
        </div>
      </aside>
    </div>
  </DefaultPageShell>
</template>

<style scoped>
.cart-empty {
  padding-top: var(--space-6);
  padding-bottom: 120px;
  text-align: center;
}

.cart-empty h1 {
  margin-bottom: var(--space-4);
  font-family: var(--font-body);
  font-size: var(--text-xl);
  font-weight: 300;
  color: #c0504d;
}

.cart-empty__btn {
  display: inline-block;
  margin-top: var(--space-3);
  padding: var(--space-3) var(--space-8);
  background-color: var(--color-btn-dark);
  color: var(--color-text-inverse);
  font-size: var(--text-xs);
  font-weight: 700;
  text-transform: uppercase;
}

.cart-page {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-8);
  padding-top: var(--space-6);
  padding-bottom: var(--space-12);
}

@media (min-width: 1024px) {
  .cart-page {
    grid-template-columns: minmax(0, 3fr) minmax(0, 1fr);
    align-items: start;
  }
}

.cart-page__title {
  display: inline-block;
  padding-bottom: 6px;
  border-bottom: 3px solid #b5a294;
  font-size: var(--text-lg);
  text-transform: uppercase;
}

.cart-page__count {
  font-size: var(--text-sm);
  font-weight: 700;
}

.cart-page__extras {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding: var(--space-4) 0;
  border-block: 1px solid var(--color-border);
}

.cart-page__continue {
  font-size: var(--text-xs);
  text-transform: uppercase;
}

.cart-page__gift-note {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  font-size: var(--text-xs);
}

.cart-page__tabs {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-3);
  margin: var(--space-4) 0;
}

.cart-page__tabs button {
  padding: var(--space-3) var(--space-5);
  border: 1px solid #963041;
  background: #ffffff;
  color: #963041;
  font-size: var(--text-xs);
  font-weight: 700;
  text-transform: uppercase;
  cursor: pointer;
}

.cart-page__tabs button.is-active {
  background: #963041;
  color: #ffffff;
}

.cart-page__slider {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.cart-page__arrow {
  border: 0;
  background: transparent;
  font-size: 32px;
  cursor: pointer;
}

.cart-page__suggestions {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: var(--space-3);
}

.cart-page__none {
  text-align: center;
  font-size: var(--text-sm);
}

.cart-page__summary {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.cart-page__coupon-label {
  font-size: var(--text-xs);
}

.cart-page__coupon-form {
  display: flex;
  gap: var(--space-2);
}

.cart-page__coupon-msg {
  margin: 0;
  font-size: var(--text-xs);
  color: var(--color-accent-primary);
}

.cart-page__coupon-msg.is-error {
  color: var(--color-danger);
}

.cart-page__refill {
  text-align: center;
}

.cart-page__refill h2 {
  margin: var(--space-4) 0;
  font-size: var(--text-lg);
}
</style>
