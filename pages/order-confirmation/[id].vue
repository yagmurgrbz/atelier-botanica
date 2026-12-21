<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import type { Order } from '~/types'
import { useFirestoreData } from '~/composables/useFirestoreData'
import OrderConfirmationCard from '~/components/organisms/OrderConfirmationCard.vue'
import EmptyState from '~/components/molecules/EmptyState.vue'
import AppSkeleton from '~/components/atoms/AppSkeleton.vue'
import AppButton from '~/components/atoms/AppButton.vue'

definePageMeta({
  layout: false,
  middleware: ['auth']
})

useSeoMeta({
  title: 'Sipariş Onayı | Atelier Botanica',
  description: 'Sipariş özeti ve onay bilgileri.'
})

const route = useRoute()
const { fetchOrderById } = useFirestoreData()

const orderId = computed(() => String(route.params.id ?? ''))
const order = ref<Order | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)

async function loadOrder(): Promise<void> {
  loading.value = true
  error.value = null
  try {
    order.value = await fetchOrderById(orderId.value)
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Sipariş bilgisi alınırken bir hata oluştu.'
  } finally {
    loading.value = false
  }
}

onMounted(loadOrder)
</script>

<template>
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

    <OrderConfirmationCard v-else-if="order" :order="order" />

    <EmptyState
      v-else
      title="Sipariş bulunamadı"
      description="Bu sipariş numarasına erişim yetkiniz yok veya kayıt bulunamadı."
    >
      <template #action>
        <NuxtLink to="/account/orders">
          <AppButton variant="dark">Siparişlerime Git</AppButton>
        </NuxtLink>
      </template>
    </EmptyState>
  </NuxtLayout>
</template>

<style scoped>
.order-confirm-skeleton {
  max-width: 640px;
  margin: 0 auto;
}
</style>
