<script setup lang="ts">
import type { Address } from '~/types'
import AppButton from '../atoms/AppButton.vue'
import EmptyState from '../molecules/EmptyState.vue'

interface Props {
  addresses: Address[]
  selectedId: string
  loading?: boolean
}

withDefaults(defineProps<Props>(), {
  loading: false
})

const emit = defineEmits<{
  'update:selectedId': [id: string]
  addNew: []
}>()
</script>

<template>
  <section class="addr-selector" aria-label="Teslimat Adresi Seçimi">
    <div class="addr-selector__head">
      <h2 class="addr-selector__title">Teslimat Adresi Seçin</h2>
      <AppButton variant="outline" size="sm" @click="emit('addNew')">+ Yeni Adres Ekle</AppButton>
    </div>

    <EmptyState
      v-if="!loading && addresses.length === 0"
      title="Kayıtlı adresiniz bulunmuyor"
      description="Siparişinizi tamamlamak için yeni bir teslimat adresi ekleyin."
    >
      <template #action>
        <AppButton variant="dark" @click="emit('addNew')">Adres Ekle</AppButton>
      </template>
    </EmptyState>

    <div v-else class="addr-selector__grid">
      <label
        v-for="addr in addresses"
        :key="addr.id"
        class="addr-card"
        :class="{ 'is-selected': selectedId === addr.id }"
      >
        <input
          type="radio"
          name="shippingAddress"
          :value="addr.id"
          :checked="selectedId === addr.id"
          class="addr-card__radio"
          @change="emit('update:selectedId', addr.id)"
        />
        <div class="addr-card__body">
          <p class="addr-card__title">{{ addr.title }}</p>
          <p class="addr-card__name">{{ addr.fullName }} · {{ addr.phone }}</p>
          <p class="addr-card__line">{{ addr.addressLine }}</p>
          <p class="addr-card__city">{{ addr.district }} / {{ addr.city }} {{ addr.postalCode }}</p>
        </div>
      </label>
    </div>
  </section>
</template>

<style scoped>
.addr-selector__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  margin-bottom: var(--space-4);
}

.addr-selector__title {
  font-size: var(--text-xl);
  color: var(--color-text-primary);
}

.addr-selector__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-3);
}

@media (min-width: 768px) {
  .addr-selector__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.addr-card {
  display: flex;
  gap: var(--space-3);
  padding: var(--space-4);
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
  cursor: pointer;
}

.addr-card.is-selected {
  border-color: var(--color-text-primary);
  background-color: var(--color-bg-subtle);
}

.addr-card__title {
  font-weight: 600;
  font-size: var(--text-sm);
  color: var(--color-text-primary);
  margin-bottom: var(--space-1);
}

.addr-card__name,
.addr-card__line,
.addr-card__city {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  line-height: 1.5;
}
</style>
