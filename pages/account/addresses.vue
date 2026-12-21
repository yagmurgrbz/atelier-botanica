<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { Address } from '~/types'
import { useFirestoreData, type AddressInput } from '~/composables/useFirestoreData'
import AccountPageShell from '~/components/organisms/AccountPageShell.vue'
import AddressBook from '~/components/organisms/AddressBook.vue'
import AddressModal from '~/components/organisms/AddressModal.vue'
import EmptyState from '~/components/molecules/EmptyState.vue'
import AppSkeleton from '~/components/atoms/AppSkeleton.vue'
import AppButton from '~/components/atoms/AppButton.vue'

definePageMeta({
  layout: false,
  middleware: ['auth']
})

useSeoMeta({
  title: 'Adreslerim | Atelier Botanica',
  description: 'Teslimat adreslerinizi ekleyin ve yönetin.'
})

const { fetchAddresses, addAddress, deleteAddress } = useFirestoreData()
const addresses = ref<Address[]>([])
const loading = ref(true)
const error = ref<string | null>(null)
const isModalOpen = ref(false)

async function loadAddresses(): Promise<void> {
  loading.value = true
  error.value = null
  try {
    addresses.value = await fetchAddresses()
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Adresler yüklenirken bir hata oluştu.'
  } finally {
    loading.value = false
  }
}

onMounted(loadAddresses)

async function handleSave(draft: AddressInput): Promise<void> {
  const created = await addAddress(draft)
  if (created) {
    addresses.value.push(created)
    isModalOpen.value = false
  }
}

async function handleDelete(id: string): Promise<void> {
  await deleteAddress(id)
  addresses.value = addresses.value.filter((a) => a.id !== id)
}
</script>

<template>
  <AccountPageShell>
    <AppSkeleton v-if="loading" height="200px" />
    <div v-else-if="error" role="alert">
      <EmptyState title="Adresler yüklenemedi" :description="error">
        <template #action>
          <AppButton variant="outline" @click="loadAddresses">Tekrar Dene</AppButton>
        </template>
      </EmptyState>
    </div>
    <AddressBook
      v-else
      :addresses="addresses"
      @add-new="isModalOpen = true"
      @delete-address="handleDelete"
    />
    <AddressModal :is-open="isModalOpen" @close="isModalOpen = false" @save="handleSave" />
  </AccountPageShell>
</template>
