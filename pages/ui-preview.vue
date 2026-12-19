<script setup lang="ts">
import { ref } from 'vue'
import AppButton from '~/components/atoms/AppButton.vue'
import AppBadge from '~/components/atoms/AppBadge.vue'
import AppInput from '~/components/atoms/AppInput.vue'
import AppSpinner from '~/components/atoms/AppSpinner.vue'
import Breadcrumb from '~/components/molecules/Breadcrumb.vue'
import PaginationControls from '~/components/molecules/PaginationControls.vue'
import QuantitySelector from '~/components/molecules/QuantitySelector.vue'
import FilterDrawer from '~/components/organisms/FilterDrawer.vue'
import FilterSidebar from '~/components/organisms/FilterSidebar.vue'
import AddressModal from '~/components/organisms/AddressModal.vue'
import AuthModal from '~/components/organisms/AuthModal.vue'
import CheckoutSummary from '~/components/organisms/CheckoutSummary.vue'
import ToastContainer, { type ToastMessage } from '~/components/organisms/ToastContainer.vue'

useSeoMeta({
  title: 'UI Bileşen Önizleme (Geliştirme) | Atelier Botanica'
})

const isFilterOpen = ref(false)
const isAddressOpen = ref(false)
const isAuthOpen = ref(false)
const demoInput = ref('')
const demoQty = ref(1)
const demoPage = ref(1)
const selectedCategory = ref('')
const selectedScentFamily = ref('')
const toasts = ref<ToastMessage[]>([])

function notify(text: string): void {
  const id = `t-${Date.now()}`
  toasts.value.push({ id, type: 'success', text })
  setTimeout(() => {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }, 3000)
}
</script>

<template>
  <div class="container ui-preview">
    <header class="ui-preview__header">
      <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'UI Bileşen Önizleme' }]" />
      <h1 class="ui-preview__title">Atomic Design — Geliştirme Bileşen Önizlemesi</h1>
      <p class="ui-preview__desc">
        Ana sayfa dışı geliştirme testleri (Atom, Molecule, Modal, Drawer ve Checkout Summary).
      </p>
    </header>

    <section class="ui-preview__section">
      <h2>Atomlar</h2>
      <div class="ui-preview__row">
        <AppButton variant="primary">Primary</AppButton>
        <AppButton variant="dark">Dark</AppButton>
        <AppButton variant="outline">Outline</AppButton>
        <AppBadge variant="default">Yeni</AppBadge>
        <AppBadge variant="delivery">Aynı Gün Kargo</AppBadge>
        <AppBadge variant="gold">-%20</AppBadge>
        <AppSpinner size="sm" />
      </div>
      <div class="ui-preview__input">
        <AppInput v-model="demoInput" placeholder="Örnek input..." />
      </div>
    </section>

    <section class="ui-preview__section">
      <h2>Molecule & Ödeme Özeti</h2>
      <div class="ui-preview__row">
        <QuantitySelector v-model="demoQty" />
        <PaginationControls :page="demoPage" :total-pages="5" @change="demoPage = $event" />
      </div>
      <div class="ui-preview__summary">
        <CheckoutSummary :subtotal="2450" :shipping-cost="0" :item-count="2" />
      </div>
    </section>

    <section class="ui-preview__section">
      <h2>Drawer & Modal Testleri</h2>
      <div class="ui-preview__row">
        <AppButton variant="outline" @click="isFilterOpen = true">Filtre Drawer</AppButton>
        <AppButton variant="outline" @click="isAddressOpen = true">Adres Modalı</AppButton>
        <AppButton variant="outline" @click="isAuthOpen = true">Giriş Modalı</AppButton>
        <AppButton variant="dark" @click="notify('Toast bildirimi test edildi.')">Toast Göster</AppButton>
      </div>
    </section>

    <FilterDrawer :is-open="isFilterOpen" @close="isFilterOpen = false">
      <FilterSidebar
        v-model:selected-category="selectedCategory"
        v-model:selected-scent-family="selectedScentFamily"
        :categories="[{ label: 'Parfüm', value: 'parfum' }, { label: 'Kolonya', value: 'kolonya' }]"
        :scent-families="[{ label: 'Oryantal', value: 'Oryantal' }, { label: 'Çiçeksi', value: 'Çiçeksi' }]"
        @reset="selectedCategory = ''; selectedScentFamily = ''"
      />
    </FilterDrawer>

    <AddressModal :is-open="isAddressOpen" @close="isAddressOpen = false" @save="notify('Adres doğrulandı'); isAddressOpen = false" />
    <AuthModal :is-open="isAuthOpen" @close="isAuthOpen = false" @submit="notify('Giriş doğrulandı'); isAuthOpen = false" />
    <ToastContainer :toasts="toasts" @dismiss="toasts = toasts.filter((t) => t.id !== $event)" />
  </div>
</template>

<style scoped>
.ui-preview {
  padding-top: var(--space-8);
  padding-bottom: var(--space-12);
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
}

.ui-preview__title {
  font-size: var(--text-2xl);
  margin: var(--space-3) 0 var(--space-2);
}

.ui-preview__desc {
  margin: 0;
  color: var(--color-text-secondary);
}

.ui-preview__section {
  border: 1px solid var(--color-border);
  padding: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.ui-preview__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
}

.ui-preview__input,
.ui-preview__summary {
  max-width: 360px;
}
</style>
