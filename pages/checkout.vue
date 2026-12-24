<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import type { Address, GuestOrder, ShippingMethod } from '~/types'
import { useAuth } from '~/composables/useAuth'
import { useCart } from '~/composables/useCart'
import { useFirestoreData, type AddressInput } from '~/composables/useFirestoreData'
import { useUiStore } from '~/stores/ui'
import { saveGuestOrder, saveOrderExtras } from '~/utils/cartExtras'
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import CheckoutGate from '~/components/organisms/CheckoutGate.vue'
import CheckoutStepper from '~/components/organisms/CheckoutStepper.vue'
import AddressSelector from '~/components/organisms/AddressSelector.vue'
import GuestCheckoutForm, { type GuestCheckoutPayload } from '~/components/organisms/GuestCheckoutForm.vue'
import PaymentSimulationForm from '~/components/organisms/PaymentSimulationForm.vue'
import CheckoutSummary from '~/components/organisms/CheckoutSummary.vue'
import AddressModal from '~/components/organisms/AddressModal.vue'
import EmptyState from '~/components/molecules/EmptyState.vue'
import AppButton from '~/components/atoms/AppButton.vue'
import AppPrice from '~/components/atoms/AppPrice.vue'

definePageMeta({
  layout: false,
  middleware: ['cart-not-empty']
})

useSeoMeta({
  title: 'Ödeme | Atelier Botanica',
  description: 'Teslimat adresi, kargo ve ödeme simülasyonu adımları.'
})

const router = useRouter()
const uiStore = useUiStore()
const { isAuthenticated, authReady, login, loading: authLoading } = useAuth()

/** Misafirin ilk ekranda verdiği iletişim bilgileri. */
const guestContact = ref<{ email: string; phone: string } | null>(null)
const showGate = computed(() => !isAuthenticated.value && !guestContact.value)

async function handleGateLogin(payload: { email: string; password: string }): Promise<void> {
  await login(payload.email, payload.password)
}
const {
  items,
  totalCount,
  subtotal,
  couponCode,
  giftWrap,
  giftNote,
  discountAmount,
  giftWrapCost,
  clearCart
} = useCart()
const { fetchAddresses, addAddress, createOrder, isPlacingOrder } = useFirestoreData()

const step = ref<1 | 2 | 3>(1)
const addresses = ref<Address[]>([])
const loadingAddresses = ref(false)
const addressError = ref<string | null>(null)
const selectedAddressId = ref('')
const shippingMethod = ref<ShippingMethod>('standard')
const isAddressModalOpen = ref(false)
const guestCheckoutData = ref<GuestCheckoutPayload | null>(null)
const isPlacingGuestOrder = ref(false)

const discountedSubtotal = computed(() => Math.max(0, subtotal.value - discountAmount.value))

const effectiveShippingCost = computed(() => {
  if (shippingMethod.value === 'express') return 149.9
  return discountedSubtotal.value >= 1500 ? 0 : 89.9
})

const grandTotal = computed(
  () => discountedSubtotal.value + giftWrapCost.value + effectiveShippingCost.value
)

async function loadAddresses(): Promise<void> {
  if (!isAuthenticated.value) {
    addresses.value = []
    loadingAddresses.value = false
    return
  }
  loadingAddresses.value = true
  addressError.value = null
  try {
    addresses.value = await fetchAddresses()
    const def = addresses.value.find((a) => a.isDefault) ?? addresses.value[0]
    if (def) {
      selectedAddressId.value = def.id
    }
  } catch (err) {
    addressError.value = err instanceof Error ? err.message : 'Adresler yüklenemedi.'
  } finally {
    loadingAddresses.value = false
  }
}

onMounted(loadAddresses)
watch(isAuthenticated, (authed) => {
  if (authed) {
    void loadAddresses()
  }
})

async function handleSaveAddress(draft: AddressInput): Promise<void> {
  const created = await addAddress(draft)
  if (created) {
    // Liste, kayıt beklerken yüklendiyse adres zaten içindedir.
    addresses.value = [...addresses.value.filter((a) => a.id !== created.id), created]
    selectedAddressId.value = created.id
    isAddressModalOpen.value = false
  }
}

function goToShipping(): void {
  if (!selectedAddressId.value) {
    uiStore.addToast('Lütfen bir teslimat adresi seçin veya ekleyin.', 'warning')
    return
  }
  step.value = 2
}

function handleGuestStepSubmit(payload: GuestCheckoutPayload): void {
  guestCheckoutData.value = payload
  step.value = 2
}

async function handleConfirmOrder(paymentPayload: { paymentLabel: string; note: string }): Promise<void> {
  if (isPlacingOrder.value || isPlacingGuestOrder.value) return

  const orderExtras = {
    couponCode: couponCode.value || undefined,
    discountAmount: discountAmount.value > 0 ? discountAmount.value : undefined,
    giftWrap: giftWrap.value || undefined,
    giftWrapCost: giftWrapCost.value > 0 ? giftWrapCost.value : undefined,
    giftNote: giftNote.value || paymentPayload.note || undefined
  }

  if (isAuthenticated.value) {
    if (!selectedAddressId.value) {
      uiStore.addToast('Teslimat adresi seçilmedi.', 'error')
      return
    }

    const order = await createOrder({
      shippingAddressId: selectedAddressId.value,
      shippingMethod: shippingMethod.value,
      items: items.value,
      subtotal: subtotal.value,
      shippingCost: effectiveShippingCost.value,
      total: grandTotal.value,
      extras: orderExtras
    })

    if (order) {
      saveOrderExtras(order.id, orderExtras)
      await router.push(`/order-confirmation/${order.id}`)
    }
    return
  }

  if (!guestCheckoutData.value) {
    uiStore.addToast('Lütfen misafir iletişim ve teslimat bilgilerini doldurun.', 'warning')
    step.value = 1
    return
  }

  isPlacingGuestOrder.value = true
  try {
    const id = `GST-${Date.now().toString().slice(-6)}-${Math.random().toString(36).slice(2, 5).toUpperCase()}`
    const guestOrder: GuestOrder = {
      id,
      isGuest: true,
      guestEmail: guestCheckoutData.value.email,
      guestPhone: guestCheckoutData.value.phone,
      shippingAddress: { ...guestCheckoutData.value.address },
      items: items.value.map((item) => ({ ...item })),
      shippingMethod: shippingMethod.value,
      subtotal: subtotal.value,
      shippingCost: effectiveShippingCost.value,
      total: grandTotal.value,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      ...orderExtras
    }
    saveGuestOrder(guestOrder)
    clearCart()
    uiStore.addToast('Misafir siparişiniz başarıyla oluşturuldu.', 'success')
    await router.push(`/order-confirmation/${guestOrder.id}`)
  } finally {
    isPlacingGuestOrder.value = false
  }
}
</script>

<template>
  <div class="page-root">
    <!-- Sayfa geçişi tek bir öğe kök ister; NuxtLayout tek başına Suspense döndürür. -->
    <DefaultPageShell v-if="showGate">
      <p v-if="!authReady" class="container checkout-page__wait" role="status">Yükleniyor...</p>
      <CheckoutGate v-else :loading="authLoading" @login="handleGateLogin" @guest="guestContact = $event" />
    </DefaultPageShell>

    <NuxtLayout v-else name="checkout" :active-step="step">
      <CheckoutStepper :current-step="step" />

      <div class="checkout-page__grid">
        <div class="checkout-page__main">
          <template v-if="step === 1">
            <template v-if="isAuthenticated">
              <div v-if="addressError" role="alert">
                <EmptyState title="Teslimat adresleri yüklenemedi" :description="addressError">
                  <template #action>
                    <AppButton variant="outline" @click="loadAddresses">Tekrar Dene</AppButton>
                  </template>
                </EmptyState>
              </div>
              <AddressSelector
                v-else
                v-model:selected-id="selectedAddressId"
                :addresses="addresses"
                :loading="loadingAddresses"
                @add-new="isAddressModalOpen = true"
              />
              <div class="checkout-page__nav">
                <NuxtLink to="/cart">
                  <AppButton variant="outline">Sepete Dön</AppButton>
                </NuxtLink>
                <AppButton variant="dark" @click="goToShipping">Kargo Adımına Geç</AppButton>
              </div>
            </template>

            <GuestCheckoutForm
              v-else
              :initial-email="guestContact?.email"
              :initial-phone="guestContact?.phone"
              initial-consent
              @submit="handleGuestStepSubmit"
              @back-to-cart="router.push('/cart')"
            />
          </template>

          <template v-else-if="step === 2">
            <section class="shipping-step" aria-label="Kargo Yöntemi Seçimi">
              <h2 class="shipping-step__title">Kargo Yöntemi Seçin</h2>

              <label class="shipping-option" :class="{ 'is-selected': shippingMethod === 'standard' }">
                <input v-model="shippingMethod" type="radio" value="standard" />
                <div class="shipping-option__info">
                  <strong>Standart Kargo (1–3 İş Günü)</strong>
                  <span>1.500 TL üzeri siparişlerde ücretsiz</span>
                </div>
                <AppPrice :amount="discountedSubtotal >= 1500 ? 0 : 89.9" size="sm" />
              </label>

              <label class="shipping-option" :class="{ 'is-selected': shippingMethod === 'express' }">
                <input v-model="shippingMethod" type="radio" value="express" />
                <div class="shipping-option__info">
                  <strong>Aynı Gün / Ekspres Kurye</strong>
                  <span>Seçili bölgelerde aynı gün teslimat</span>
                </div>
                <AppPrice :amount="149.9" size="sm" />
              </label>

              <div class="checkout-page__nav">
                <AppButton variant="outline" @click="step = 1">Adres Bilgilerine Dön</AppButton>
                <AppButton variant="dark" @click="step = 3">Ödeme Adımına Geç</AppButton>
              </div>
            </section>
          </template>

          <template v-else>
            <PaymentSimulationForm
              :submitting="isPlacingOrder || isPlacingGuestOrder"
              @back="step = 2"
              @confirm-order="handleConfirmOrder"
            />
          </template>
        </div>

        <CheckoutSummary
          :subtotal="subtotal"
          :coupon-code="couponCode"
          :discount-amount="discountAmount"
          :gift-wrap="giftWrap"
          :gift-wrap-cost="giftWrapCost"
          :shipping-cost="effectiveShippingCost"
          :item-count="totalCount"
        />
      </div>

      <AddressModal
        :is-open="isAddressModalOpen"
        @close="isAddressModalOpen = false"
        @save="handleSaveAddress"
      />
    </NuxtLayout>
  </div>
</template>

<style scoped>
.checkout-page__wait {
  padding-block: var(--space-12);
  text-align: center;
}

.checkout-page__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-8);
}

@media (min-width: 1024px) {
  .checkout-page__grid {
    grid-template-columns: 1.5fr 1fr;
    align-items: start;
  }
}

.checkout-page__nav {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-6);
}

.shipping-step {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.shipping-step__title {
  font-size: var(--text-xl);
  margin-bottom: var(--space-2);
}

.shipping-option {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-4);
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
  cursor: pointer;
}

.shipping-option.is-selected {
  border-color: var(--color-text-primary);
  background-color: var(--color-bg-subtle);
}

.shipping-option__info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: var(--text-sm);
}

.shipping-option__info span {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}
</style>
