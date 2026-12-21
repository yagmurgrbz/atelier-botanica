<script setup lang="ts">
import type { Review } from '~/types'
import AppRating from '../atoms/AppRating.vue'
import AppButton from '../atoms/AppButton.vue'
import EmptyState from '../molecules/EmptyState.vue'

interface Props {
  reviews: Review[]
}

defineProps<Props>()

const emit = defineEmits<{
  deleteReview: [id: string]
}>()
</script>

<template>
  <section aria-label="Değerlendirmelerim">
    <h1 class="user-reviews__title">Yorumlarım ve Değerlendirmelerim</h1>

    <EmptyState
      v-if="reviews.length === 0"
      title="Henüz değerlendirmeniz bulunmuyor"
      description="Ürün detay sayfalarından deneyiminizi paylaşabilirsiniz."
    />

    <ul v-else class="user-reviews__list">
      <li v-for="rev in reviews" :key="rev.id" class="user-reviews__item">
        <div class="user-reviews__head">
          <AppRating :rating="rev.rating" />
          <span class="user-reviews__date">
            {{ new Date(rev.createdAt).toLocaleDateString('tr-TR') }}
          </span>
          <AppButton variant="ghost" size="sm" @click="emit('deleteReview', rev.id)">
            Sil
          </AppButton>
        </div>
        <p class="user-reviews__comment">{{ rev.comment }}</p>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.user-reviews__title {
  font-size: var(--text-2xl);
  margin-bottom: var(--space-6);
}

.user-reviews__list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: var(--space-3);
}

.user-reviews__item {
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
  padding: var(--space-4);
}

.user-reviews__head {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-bottom: var(--space-2);
}

.user-reviews__date {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  margin-right: auto;
}

.user-reviews__comment {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
</style>
