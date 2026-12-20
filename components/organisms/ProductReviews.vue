<script setup lang="ts">
import type { Review } from '~/types'
import AppAvatar from '../atoms/AppAvatar.vue'
import AppRating from '../atoms/AppRating.vue'
import RatingSummary from '../molecules/RatingSummary.vue'
import EmptyState from '../molecules/EmptyState.vue'

interface Props {
  rating: number
  reviewCount: number
  reviews: Review[]
}

defineProps<Props>()
</script>

<template>
  <section class="pd-reviews" aria-label="Müşteri Değerlendirmeleri">
    <div class="pd-reviews__header">
      <h2 class="pd-reviews__title">Değerlendirmeler</h2>
      <RatingSummary :rating="rating" :review-count="reviewCount" />
    </div>

    <EmptyState
      v-if="reviews.length === 0"
      title="Henüz yorum eklenmemiş"
      description="Bu ürün için ilk değerlendirmeyi yapan siz olun."
    />

    <ul v-else class="pd-reviews__list">
      <li v-for="review in reviews" :key="review.id" class="pd-reviews__item">
        <div class="pd-reviews__user">
          <AppAvatar :name="review.userName" size="sm" />
          <div>
            <p class="pd-reviews__name">{{ review.userName }}</p>
            <p class="pd-reviews__date">{{ review.createdAt }}</p>
          </div>
          <AppRating :rating="review.rating" class="pd-reviews__stars" />
        </div>
        <p class="pd-reviews__comment">{{ review.comment }}</p>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.pd-reviews {
  padding-top: var(--space-8);
  padding-bottom: var(--space-8);
  border-top: 1px solid var(--color-border);
}

.pd-reviews__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-4);
  margin-bottom: var(--space-6);
}

.pd-reviews__title {
  font-size: var(--text-2xl);
  color: var(--color-text-primary);
}

.pd-reviews__list {
  display: grid;
  gap: var(--space-4);
  list-style: none;
  padding: 0;
  margin: 0;
}

.pd-reviews__item {
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
  padding: var(--space-4);
}

.pd-reviews__user {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-bottom: var(--space-2);
}

.pd-reviews__name {
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-text-primary);
}

.pd-reviews__date {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.pd-reviews__stars {
  margin-left: auto;
}

.pd-reviews__comment {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.6;
}
</style>
