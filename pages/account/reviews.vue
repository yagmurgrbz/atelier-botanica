<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { Review } from '~/types'
import { useFirestoreData } from '~/composables/useFirestoreData'
import AccountPageShell from '~/components/organisms/AccountPageShell.vue'
import UserReviewsList from '~/components/organisms/UserReviewsList.vue'
import EmptyState from '~/components/molecules/EmptyState.vue'
import AppSkeleton from '~/components/atoms/AppSkeleton.vue'
import AppButton from '~/components/atoms/AppButton.vue'

definePageMeta({
  layout: false,
  middleware: ['auth']
})

useSeoMeta({
  title: 'Değerlendirmelerim | Atelier Botanica',
  description: 'Ürünlere yazdığınız yorum ve değerlendirmeleri yönetin.'
})

const { fetchUserReviews, updateReview, deleteReview } = useFirestoreData()
const reviews = ref<Review[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

async function loadReviews(): Promise<void> {
  loading.value = true
  error.value = null
  try {
    reviews.value = await fetchUserReviews()
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Değerlendirmeler yüklenemedi.'
  } finally {
    loading.value = false
  }
}

onMounted(loadReviews)

async function handleUpdate(payload: { id: string; rating: number; comment: string }): Promise<void> {
  await updateReview(payload.id, { rating: payload.rating, comment: payload.comment })
  reviews.value = reviews.value.map((r) =>
    r.id === payload.id ? { ...r, rating: payload.rating, comment: payload.comment } : r
  )
}

async function handleDelete(id: string): Promise<void> {
  await deleteReview(id)
  reviews.value = reviews.value.filter((r) => r.id !== id)
}
</script>

<template>
  <AccountPageShell>
    <AppSkeleton v-if="loading" height="180px" />
    <div v-else-if="error" role="alert">
      <EmptyState title="Değerlendirmeler yüklenemedi" :description="error">
        <template #action>
          <AppButton variant="outline" @click="loadReviews">Tekrar Dene</AppButton>
        </template>
      </EmptyState>
    </div>
    <UserReviewsList
      v-else
      :reviews="reviews"
      @update-review="handleUpdate"
      @delete-review="handleDelete"
    />
  </AccountPageShell>
</template>
