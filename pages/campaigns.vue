<script setup lang="ts">
import { computed } from 'vue'
import type { ApiResponse, Product } from '~/types'
import { useUiStore } from '~/stores/ui'
import { useCatalogStore } from '~/stores/catalog'
import { useCart } from '~/composables/useCart'
import { useFavorites } from '~/composables/useFavorites'
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import CollectionHero from '~/components/organisms/CollectionHero.vue'
import CampaignGrid from '~/components/organisms/CampaignGrid.vue'
import ProductGrid from '~/components/organisms/ProductGrid.vue'
import Breadcrumb from '~/components/molecules/Breadcrumb.vue'
import EmptyState from '~/components/molecules/EmptyState.vue'
import AppButton from '~/components/atoms/AppButton.vue'
import AppSkeleton from '~/components/atoms/AppSkeleton.vue'

definePageMeta({
  layout: false
})

useSeoMeta({
  title: 'Kampanyalar ve Sezon Fırsatları | Atelier Botanica',
  description: 'Atelier Botanica sezon kampanyaları, hediye seti fırsatları ve özel avantajlar.',
  ogTitle: 'Kampanyalar ve Sezon Fırsatları | Atelier Botanica',
  ogDescription: 'Atelier Botanica sezon kampanyaları, hediye seti fırsatları ve özel avantajlar.',
  ogType: 'website',
  ogImage: '/images/banners/hero-2.jpg'
})

const config = useRuntimeConfig()
const apiBase = config.public.apiBaseUrl

const uiStore = useUiStore()
const { addToCart } = useCart()
const { favoriteIds, toggleFavorite } = useFavorites()

const catalog = useCatalogStore()

const {
  pending: campaignsLoading,
  error: campaignsError,
  refresh: refreshCampaigns
} = await useAsyncData('catalog-campaigns', () => catalog.loadCampaigns())

const {
  data: featuredRes,
  pending: featuredLoading,
  error: featuredError,
  refresh: refreshFeatured
} = await useAsyncData('campaigns-featured-products', () =>
  $fetch<ApiResponse<Product[]>>(`${apiBase}/products/featured`)
)

const campaigns = computed(() => catalog.campaigns)
const featuredProducts = computed(() => (featuredRes.value?.data ?? []).slice(0, 4))
</script>

<template>
  <DefaultPageShell>
    <CollectionHero
      eyebrow="Sezon Özel"
      title="Kampanyalar ve Fırsatlar"
      description="İmza kokular, refill avantajları ve özel tasarım hediye setlerindeki güncel kampanyaları keşfedin."
    />

    <div class="container campaigns-page">
      <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Kampanyalar' }]" />

      <section class="campaigns-page__section">
        <div v-if="campaignsLoading" class="campaigns-page__skeleton">
          <AppSkeleton height="280px" />
          <AppSkeleton height="280px" />
        </div>

        <div v-else-if="campaignsError" role="alert">
          <EmptyState
            title="Kampanyalar yüklenemedi"
            description="Sunucudan kampanya bilgileri alınamadı."
          >
            <template #action>
              <AppButton variant="outline" @click="refreshCampaigns()">Tekrar Dene</AppButton>
            </template>
          </EmptyState>
        </div>

        <EmptyState
          v-else-if="campaigns.length === 0"
          title="Aktif kampanya bulunamadı"
          description="Yeni sezon fırsatları için yakında tekrar kontrol edin."
        />

        <CampaignGrid v-else :campaigns="campaigns" />
      </section>

      <section class="campaigns-page__featured">
        <h2 class="campaigns-page__subtitle">Kampanyaya Dahil Öne Çıkan Ürünler</h2>

        <div v-if="featuredError" role="alert">
          <EmptyState
            title="Öne çıkan ürünler yüklenemedi"
            description="Ürün listesi alınırken bir hata oluştu."
          >
            <template #action>
              <AppButton variant="outline" @click="refreshFeatured()">Tekrar Dene</AppButton>
            </template>
          </EmptyState>
        </div>

        <ProductGrid
          v-else
          :products="featuredProducts"
          :loading="featuredLoading"
          :columns="4"
          :favorite-ids="favoriteIds"
          @add-to-cart="addToCart($event)"
          @quick-view="uiStore.openQuickView($event)"
          @toggle-favorite="toggleFavorite($event.id, $event.title)"
        />
      </section>
    </div>
  </DefaultPageShell>
</template>

<style scoped>
.campaigns-page {
  padding-top: var(--space-6);
  padding-bottom: var(--space-12);
}

.campaigns-page__section {
  margin-top: var(--space-4);
  margin-bottom: var(--space-12);
}

.campaigns-page__skeleton {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-6);
}

@media (min-width: 768px) {
  .campaigns-page__skeleton {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.campaigns-page__featured {
  padding-top: var(--space-8);
  border-top: 1px solid var(--color-border);
}

.campaigns-page__subtitle {
  font-size: var(--text-2xl);
  color: var(--color-text-primary);
  margin-bottom: var(--space-6);
}
</style>
