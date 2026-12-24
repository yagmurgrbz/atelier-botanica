<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import type { GuestOrder, Order, OrderExtras } from '~/types'
import { useAuth } from '~/composables/useAuth'
import { useFirestoreData } from '~/composables/useFirestoreData'
import { findGuestOrderById, readOrderExtras } from '~/utils/cartExtras'
import OrderConfirmationCard from '~/components/organisms/OrderConfirmationCard.vue'
import EmptyState from '~/components/molecules/EmptyState.vue'
import AppSkeleton from '~/components/atoms/AppSkeleton.vue'
import AppButton from '~/components/atoms/AppButton.vue'

definePageMeta({
  layout: false
})

useSeoMeta({
  title: 'Sipariş Onayı | Atelier Botanica',
  description: 'Sipariş özeti ve onay bilgileri.'
})

const route = useRoute()
const { isAuthenticated, waitForAuthReady } = useAuth()
const { fetchOrderById } = useFirestoreData()

const orderId = computed(() => String(route.params.id ?? ''))
const order = ref<Order | GuestOrder | null>(null)
const orderExtras = ref<OrderExtras | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)

async function loadOrder(): Promise<void> {
  loading.value = true
  error.value = null
  try {
    const guestMatch = findGuestOrderById(orderId.value)
    if (guestMatch) {
      order.value = guestMatch
      return
    }

    // Sayfa yenilendiğinde oturum henüz yüklenmemiş olabilir.
    await waitForAuthReady()
    if (isAuthenticated.value) {
      const cloudOrder = await fetchOrderById(orderId.value)
      if (cloudOrder) {
        order.value = cloudOrder
        orderExtras.value = readOrderExtras(cloudOrder.id)
        return
      }
    }

    order.value = null
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Sipariş bilgisi alınırken bir hata oluştu.'
  } finally {
    loading.value = false
  }
}

onMounted(loadOrder)
</script>

<template>
  <div class="page-root">
    <!-- Sayfa geçişi tek bir öğe kök ister; NuxtLayout tek başına Suspense döndürür. -->
    <NuxtLayout name="checkout" :active-step="3">
      <div v-if="loading" class="order-confirm-skeleton">
        <AppSkeleton height="320px" />
      </div>

      <div v-else-if="error" role="alert">
        <EmptyState title="Sipariş bilgisi yüklenemedi" :description="error">
          <template #action>
            <AppButton variant="outline" @click="loadOrder">Tekrar Dene</AppButton>
          </template>
        </EmptyState>
      </div>

      <OrderConfirmationCard v-else-if="order" :order="order" :extras="orderExtras" />

      <EmptyState
        v-else
        title="Sipariş bulunamadı"
        description="Bu sipariş numarasına erişim yetkiniz yok veya kayıt bulunamadı."
      >
        <template #action>
          <NuxtLink to="/">
            <AppButton variant="dark">Ana Sayfaya Dön</AppButton>
          </NuxtLink>
        </template>
      </EmptyState>
    </NuxtLayout>
  </div>
</template>

<style scoped>
.order-confirm-skeleton {
  max-width: 640px;
  margin: 0 auto;
}
</style>
