<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import type { Address, ShippingMethod } from '~/types'
import { useCart } from '~/composables/useCart'
import { useFirestoreData, type AddressInput } from '~/composables/useFirestoreData'
import { useUiStore } from '~/stores/ui'
import CheckoutStepper from '~/components/organisms/CheckoutStepper.vue'
import AddressSelector from '~/components/organisms/AddressSelector.vue'
import PaymentSimulationForm from '~/components/organisms/PaymentSimulationForm.vue'
import CheckoutSummary from '~/components/organisms/CheckoutSummary.vue'
import AddressModal from '~/components/organisms/AddressModal.vue'
import EmptyState from '~/components/molecules/EmptyState.vue'
import AppButton from '~/components/atoms/AppButton.vue'
import AppPrice from '~/components/atoms/AppPrice.vue'

definePageMeta({
  layout: false,
  middleware: ['auth', 'cart-not-empty']
})

useSeoMeta({
  title: 'Ödeme | Atelier Botanica',
  description: 'Teslimat adresi, kargo ve ödeme simülasyonu adımları.'
})

const router = useRouter()
const uiStore = useUiStore()
const { items, totalCount, subtotal } = useCart()
const { fetchAddresses, addAddress, createOrder, isPlacingOrder } = useFirestoreData()

const step = ref<1 | 2 | 3>(1)
const addresses = ref<Address[]>([])
const loadingAddresses = ref(true)
const addressError = ref<string | null>(null)
const selectedAddressId = ref('')
const shippingMethod = ref<ShippingMethod>('standard')
const isAddressModalOpen = ref(false)

const effectiveShippingCost = computed(() => {
  if (shippingMethod.value === 'express') return 149.9
  return subtotal.value >= 1500 ? 0 : 89.9
})

const grandTotal = computed(() => subtotal.value + effectiveShippingCost.value)

async function loadAddresses(): Promise<void> {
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

async function handleSaveAddress(draft: AddressInput): Promise<void> {
  const created = await addAddress(draft)
  if (created) {
    addresses.value.push(created)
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

async function handleConfirmOrder(): Promise<void> {
  if (isPlacingOrder.value) return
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
    total: grandTotal.value
  })

  if (order) {
    await router.push(`/order-confirmation/${order.id}`)
  }
}
</script>

<template>
  <NuxtLayout name="checkout" :active-step="step">
    <CheckoutStepper :current-step="step" />

    <div class="checkout-page__grid">
      <div class="checkout-page__main">
        <template v-if="step === 1">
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

        <template v-else-if="step === 2">
          <section class="shipping-step" aria-label="Kargo Yöntemi Seçimi">
            <h2 class="shipping-step__title">Kargo Yöntemi Seçin</h2>

            <label class="shipping-option" :class="{ 'is-selected': shippingMethod === 'standard' }">
              <input v-model="shippingMethod" type="radio" value="standard" />
              <div class="shipping-option__info">
                <strong>Standart Kargo (1–3 İş Günü)</strong>
                <span>1.500 TL üzeri siparişlerde ücretsiz</span>
              </div>
              <AppPrice :amount="subtotal >= 1500 ? 0 : 89.9" size="sm" />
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
              <AppButton variant="outline" @click="step = 1">Adres Seçimine Dön</AppButton>
              <AppButton variant="dark" @click="step = 3">Ödeme Adımına Geç</AppButton>
            </div>
          </section>
        </template>

        <template v-else>
          <PaymentSimulationForm
            :submitting="isPlacingOrder"
            @back="step = 2"
            @confirm-order="handleConfirmOrder"
          />
        </template>
      </div>

      <CheckoutSummary
        :subtotal="subtotal"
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
</template>

<style scoped>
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
