<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import type { Order } from '~/types'
import { useFirestoreData } from '~/composables/useFirestoreData'
import AccountPageShell from '~/components/organisms/AccountPageShell.vue'
import OrderDetailCard from '~/components/organisms/OrderDetailCard.vue'
import EmptyState from '~/components/molecules/EmptyState.vue'
import AppSkeleton from '~/components/atoms/AppSkeleton.vue'
import AppButton from '~/components/atoms/AppButton.vue'

definePageMeta({
  layout: false,
  middleware: ['auth']
})

useSeoMeta({
  title: 'Sipariş Detayı | Atelier Botanica',
  description: 'Sipariş kalemleri ve teslimat detayları.'
})

const route = useRoute()
const { fetchOrderById } = useFirestoreData()
const orderId = computed(() => String(route.params.id ?? ''))
const order = ref<Order | null>(null)
const loading = ref(true)

onMounted(async () => {
  loading.value = true
  try {
    order.value = await fetchOrderById(orderId.value)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <AccountPageShell>
    <div class="order-detail-back">
      <NuxtLink to="/account/orders">
        <AppButton variant="ghost" size="sm">← Siparişlerime Dön</AppButton>
      </NuxtLink>
    </div>

    <AppSkeleton v-if="loading" height="240px" />
    <OrderDetailCard v-else-if="order" :order="order" />
    <EmptyState
      v-else
      title="Sipariş bulunamadı"
      description="Bu sipariş kaydına erişim yetkiniz yok veya kayıt silinmiş."
    />
  </AccountPageShell>
</template>

<style scoped>
.order-detail-back {
  margin-bottom: var(--space-4);
}
</style>
