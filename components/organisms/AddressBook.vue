<script setup lang="ts">
import type { Address } from '~/types'
import AppButton from '../atoms/AppButton.vue'
import AppBadge from '../atoms/AppBadge.vue'
import EmptyState from '../molecules/EmptyState.vue'

interface Props {
  addresses: Address[]
}

defineProps<Props>()

const emit = defineEmits<{
  addNew: []
  editAddress: [address: Address]
  deleteAddress: [id: string]
}>()
</script>

<template>
  <section aria-label="Adres Defteri">
    <div class="addr-book__head">
      <h1 class="addr-book__title">Adreslerim</h1>
      <AppButton variant="dark" size="sm" @click="emit('addNew')">+ Yeni Adres</AppButton>
    </div>

    <EmptyState
      v-if="addresses.length === 0"
      title="Kayıtlı adresiniz yok"
      description="Hızlı teslimat için adres defterinize yeni bir adres ekleyin."
    >
      <template #action>
        <AppButton variant="dark" @click="emit('addNew')">Adres Ekle</AppButton>
      </template>
    </EmptyState>

    <div v-else class="addr-book__grid">
      <article v-for="addr in addresses" :key="addr.id" class="addr-book__card">
        <div class="addr-book__card-head">
          <h2>{{ addr.title }}</h2>
          <AppBadge v-if="addr.isDefault" variant="gold">Varsayılan</AppBadge>
        </div>
        <p>{{ addr.fullName }}<span v-if="addr.phone"> · {{ addr.phone }}</span></p>
        <p>{{ addr.addressLine }}</p>
        <p>{{ addr.district }} / {{ addr.city }} <span v-if="addr.postalCode">{{ addr.postalCode }}</span></p>
        <div class="addr-book__actions">
          <AppButton variant="outline" size="sm" @click="emit('editAddress', addr)">
            Düzenle
          </AppButton>
          <AppButton variant="ghost" size="sm" @click="emit('deleteAddress', addr.id)">
            Sil
          </AppButton>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.addr-book__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-3);
  margin-bottom: var(--space-6);
}

.addr-book__title {
  font-size: var(--text-2xl);
}

.addr-book__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);
}

@media (min-width: 768px) {
  .addr-book__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.addr-book__card {
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}

.addr-book__card-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: var(--color-text-primary);
  margin-bottom: var(--space-1);
}

.addr-book__actions {
  margin-top: var(--space-2);
}
</style>
