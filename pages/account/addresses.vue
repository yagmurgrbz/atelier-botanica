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
  description: 'Teslimat adreslerinizi ekleyin, düzenleyin ve yönetin.'
})

const { fetchAddresses, addAddress, updateAddress, deleteAddress } = useFirestoreData()
const addresses = ref<Address[]>([])
const loading = ref(true)
const error = ref<string | null>(null)
const isModalOpen = ref(false)
const editingAddress = ref<Address | null>(null)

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

function openAddModal(): void {
  editingAddress.value = null
  isModalOpen.value = true
}

function openEditModal(address: Address): void {
  editingAddress.value = address
  isModalOpen.value = true
}

async function handleSave(draft: AddressInput): Promise<void> {
  if (editingAddress.value) {
    const targetId = editingAddress.value.id
    await updateAddress(targetId, draft)
    addresses.value = addresses.value.map((a) =>
      a.id === targetId ? { ...a, ...draft } : a
    )
    editingAddress.value = null
    isModalOpen.value = false
    return
  }

  const created = await addAddress(draft)
  if (created) {
    // Liste, kayıt beklerken yüklendiyse adres zaten içindedir.
    addresses.value = [...addresses.value.filter((a) => a.id !== created.id), created]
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
      @add-new="openAddModal"
      @edit-address="openEditModal"
      @delete-address="handleDelete"
    />
    <AddressModal
      :is-open="isModalOpen"
      :initial-address="editingAddress"
      @close="isModalOpen = false"
      @save="handleSave"
    />
  </AccountPageShell>
</template>
