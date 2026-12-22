<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import type { Product } from '~/types'
import { useUiStore } from '~/stores/ui'
import { useCart } from '~/composables/useCart'
import { useFavorites } from '~/composables/useFavorites'
import { useProducts } from '~/composables/useProducts'
import AccountPageShell from '~/components/organisms/AccountPageShell.vue'
import ProductGrid from '~/components/organisms/ProductGrid.vue'
import EmptyState from '~/components/molecules/EmptyState.vue'
import AppButton from '~/components/atoms/AppButton.vue'

definePageMeta({
  layout: false,
  middleware: ['auth']
})

useSeoMeta({
  title: 'Favorilerim | Atelier Botanica',
  description: 'Beğendiğiniz ve kaydettiğiniz ürünleri görüntüleyin.'
})

const uiStore = useUiStore()
const { addToCart } = useCart()
const { favoriteIds, toggleFavorite } = useFavorites()
const { fetchProductById } = useProducts()

const products = ref<Product[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

async function loadFavoriteProducts(): Promise<void> {
  if (favoriteIds.value.length === 0) {
    products.value = []
    error.value = null
    loading.value = false
    return
  }
  loading.value = true
  error.value = null
  try {
    products.value = await Promise.all(
      favoriteIds.value.map((id) => fetchProductById(id))
    )
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Favori ürünler yüklenemedi.'
  } finally {
    loading.value = false
  }
}

onMounted(loadFavoriteProducts)
watch(favoriteIds, loadFavoriteProducts, { deep: true })
</script>

<template>
  <AccountPageShell>
    <h1 class="account-fav-title">Favorilerim</h1>

    <div v-if="error" role="alert">
      <EmptyState title="Favoriler yüklenemedi" :description="error">
        <template #action>
          <AppButton variant="outline" @click="loadFavoriteProducts">Tekrar Dene</AppButton>
        </template>
      </EmptyState>
    </div>

    <EmptyState
      v-else-if="!loading && products.length === 0"
      title="Favori listeniz boş"
      description="Beğendiğiniz ürünleri kalp ikonuna tıklayarak favorilerinize ekleyebilirsiniz."
    >
      <template #action>
        <NuxtLink to="/category/parfum">
          <AppButton variant="dark">Ürünleri Keşfet</AppButton>
        </NuxtLink>
      </template>
    </EmptyState>

    <ProductGrid
      v-else
      :products="products"
      :loading="loading"
      :columns="3"
      :favorite-ids="favoriteIds"
      @add-to-cart="addToCart($event)"
      @quick-view="uiStore.openQuickView($event)"
      @toggle-favorite="toggleFavorite($event.id, $event.title)"
    />
  </AccountPageShell>
</template>

<style scoped>
.account-fav-title {
  font-size: var(--text-2xl);
  margin-bottom: var(--space-6);
}
</style>
