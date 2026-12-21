<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { Review } from '~/types'
import { useFirestoreData } from '~/composables/useFirestoreData'
import AccountPageShell from '~/components/organisms/AccountPageShell.vue'
import UserReviewsList from '~/components/organisms/UserReviewsList.vue'
import AppSkeleton from '~/components/atoms/AppSkeleton.vue'

definePageMeta({
  layout: false,
  middleware: ['auth']
})

useSeoMeta({
  title: 'Değerlendirmelerim | Atelier Botanica',
  description: 'Ürünlere yazdığınız yorum ve değerlendirmeleri yönetin.'
})

const { fetchUserReviews, deleteReview } = useFirestoreData()
const reviews = ref<Review[]>([])
const loading = ref(true)

onMounted(async () => {
  loading.value = true
  try {
    reviews.value = await fetchUserReviews()
  } finally {
    loading.value = false
  }
})

async function handleDelete(id: string): Promise<void> {
  await deleteReview(id)
  reviews.value = reviews.value.filter((r) => r.id !== id)
}
</script>

<template>
  <AccountPageShell>
    <AppSkeleton v-if="loading" height="180px" />
    <UserReviewsList v-else :reviews="reviews" @delete-review="handleDelete" />
  </AccountPageShell>
</template>
