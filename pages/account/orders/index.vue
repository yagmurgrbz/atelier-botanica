<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { Order } from '~/types'
import { useFirestoreData } from '~/composables/useFirestoreData'
import AccountPageShell from '~/components/organisms/AccountPageShell.vue'
import OrderHistoryList from '~/components/organisms/OrderHistoryList.vue'
import EmptyState from '~/components/molecules/EmptyState.vue'
import AppSkeleton from '~/components/atoms/AppSkeleton.vue'
import AppButton from '~/components/atoms/AppButton.vue'

definePageMeta({
  layout: false,
  middleware: ['auth']
})

useSeoMeta({
  title: 'Siparişlerim | Atelier Botanica',
  description: 'Geçmiş siparişlerinizi ve durumlarını görüntüleyin.'
})

const { fetchOrders } = useFirestoreData()
const orders = ref<Order[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

async function loadOrders(): Promise<void> {
  loading.value = true
  error.value = null
  try {
    orders.value = await fetchOrders()
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Siparişler yüklenirken bir hata oluştu.'
  } finally {
    loading.value = false
  }
}

onMounted(loadOrders)
</script>

<template>
  <AccountPageShell>
    <h1 class="account-orders-title">Siparişlerim</h1>
    <AppSkeleton v-if="loading" height="180px" />
    <div v-else-if="error" role="alert">
      <EmptyState title="Siparişler yüklenemedi" :description="error">
        <template #action>
          <AppButton variant="outline" @click="loadOrders">Tekrar Dene</AppButton>
        </template>
      </EmptyState>
    </div>
    <OrderHistoryList v-else :orders="orders" />
  </AccountPageShell>
</template>

<style scoped>
.account-orders-title {
  font-size: var(--text-2xl);
  margin-bottom: var(--space-6);
}
</style>
