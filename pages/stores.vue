<script setup lang="ts">
import { computed } from 'vue'
import { useCatalogStore } from '~/stores/catalog'
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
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

const catalog = useCatalogStore()

const {
  pending: storesLoading,
  error: storesError,
  refresh: refreshStores
} = await useAsyncData('catalog-stores', () => catalog.loadStores())

const stores = computed(() => catalog.stores)
</script>

<template>
  <DefaultPageShell>
    <div class="container stores-page">
      <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Mağazalarımız' }]" />
      <h1 class="sr-only">Mağazalarımız</h1>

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
