<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { Order } from '~/types'
import { useFirestoreData } from '~/composables/useFirestoreData'
import AccountPageShell from '~/components/organisms/AccountPageShell.vue'
import OrderHistoryList from '~/components/organisms/OrderHistoryList.vue'
import AppSkeleton from '~/components/atoms/AppSkeleton.vue'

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

onMounted(async () => {
  loading.value = true
  try {
    orders.value = await fetchOrders()
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <AccountPageShell>
    <h1 class="account-orders-title">Siparişlerim</h1>
    <AppSkeleton v-if="loading" height="180px" />
    <OrderHistoryList v-else :orders="orders" />
  </AccountPageShell>
</template>

<style scoped>
.account-orders-title {
  font-size: var(--text-2xl);
  margin-bottom: var(--space-6);
}
</style>
