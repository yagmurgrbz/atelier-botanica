<script setup lang="ts">
import { computed } from 'vue'
import type { ApiResponse, StoreLocation } from '~/types'
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import CollectionHero from '~/components/organisms/CollectionHero.vue'
import StoreLocatorList from '~/components/organisms/StoreLocatorList.vue'
import Breadcrumb from '~/components/molecules/Breadcrumb.vue'
import EmptyState from '~/components/molecules/EmptyState.vue'
import AppButton from '~/components/atoms/AppButton.vue'
import AppSkeleton from '~/components/atoms/AppSkeleton.vue'

definePageMeta({
  layout: false
})

useSeoMeta({
  title: 'Mağazalarımız | Atelier Botanica',
  description: 'Atelier Botanica mağaza adresleri, telefon bilgileri ve çalışma saatleri.',
  ogTitle: 'Mağazalarımız | Atelier Botanica',
  ogDescription: 'Atelier Botanica mağaza adresleri, telefon bilgileri ve çalışma saatleri.',
  ogType: 'website',
  ogImage: '/images/banners/hero-1.jpg'
})

const config = useRuntimeConfig()
const apiBase = config.public.apiBaseUrl

const {
  data: storesRes,
  pending: storesLoading,
  error: storesError,
  refresh: refreshStores
} = await useAsyncData('stores-list', () => $fetch<ApiResponse<StoreLocation[]>>(`${apiBase}/stores`))

const stores = computed(() => storesRes.value?.data ?? [])
</script>

<template>
  <DefaultPageShell>
    <CollectionHero
      eyebrow="Butiklerimiz"
      title="Mağazalarımız"
      description="Koku danışmanlarımızla tanışmak ve koleksiyonlarımızı deneyimlemek için en yakın mağazamızı ziyaret edin."
    />

    <div class="container stores-page">
      <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Mağazalarımız' }]" />

      <div class="stores-page__content">
        <div v-if="storesLoading" class="stores-page__skeleton">
          <AppSkeleton height="180px" />
          <AppSkeleton height="180px" />
          <AppSkeleton height="180px" />
        </div>

        <div v-else-if="storesError" role="alert">
          <EmptyState
            title="Mağaza bilgileri yüklenemedi"
            description="Sunucu ile bağlantı kurulurken bir sorun oluştu."
          >
            <template #action>
              <AppButton variant="outline" @click="refreshStores()">Tekrar Dene</AppButton>
            </template>
          </EmptyState>
        </div>

        <StoreLocatorList v-else :stores="stores" />
      </div>
    </div>
  </DefaultPageShell>
</template>

<style scoped>
.stores-page {
  padding-top: var(--space-6);
  padding-bottom: var(--space-12);
}

.stores-page__content {
  margin-top: var(--space-6);
}

.stores-page__skeleton {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: var(--space-4);
}
</style>
