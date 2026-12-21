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
const error = ref<string | null>(null)

async function loadOrder(): Promise<void> {
  loading.value = true
  error.value = null
  try {
    order.value = await fetchOrderById(orderId.value)
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Sipariş detayı yüklenemedi.'
  } finally {
    loading.value = false
  }
}

onMounted(loadOrder)
</script>

<template>
  <AccountPageShell>
    <div class="order-detail-back">
      <NuxtLink to="/account/orders">
        <AppButton variant="ghost" size="sm">← Siparişlerime Dön</AppButton>
      </NuxtLink>
    </div>

    <AppSkeleton v-if="loading" height="240px" />
    <div v-else-if="error" role="alert">
      <EmptyState title="Sipariş detayı yüklenemedi" :description="error">
        <template #action>
          <AppButton variant="outline" @click="loadOrder">Tekrar Dene</AppButton>
        </template>
      </EmptyState>
    </div>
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
