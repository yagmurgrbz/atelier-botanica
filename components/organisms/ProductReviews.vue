<script setup lang="ts">
import { ref } from 'vue'
import type { Review } from '~/types'
import { formatTurkishDate } from '~/utils/dateFormat'
import AppAvatar from '../atoms/AppAvatar.vue'
import AppBadge from '../atoms/AppBadge.vue'
import AppRating from '../atoms/AppRating.vue'
import AppButton from '../atoms/AppButton.vue'
import AppTextarea from '../atoms/AppTextarea.vue'
import RatingSummary from '../molecules/RatingSummary.vue'
import EmptyState from '../molecules/EmptyState.vue'

interface Props {
  rating: number
  reviewCount: number
  reviews: Review[]
  canReview?: boolean
}

withDefaults(defineProps<Props>(), {
  canReview: false
})

const emit = defineEmits<{
  submitReview: [payload: { rating: number; comment: string }]
}>()

const newRating = ref(5)
const newComment = ref('')
const commentError = ref('')

function handleAddReview(): void {
  if (newComment.value.trim().length < 5) {
    commentError.value = 'Yorumunuz en az 5 karakter olmalıdır.'
    return
  }
  commentError.value = ''
  emit('submitReview', { rating: newRating.value, comment: newComment.value.trim() })
  newComment.value = ''
  newRating.value = 5
}
</script>

<template>
  <section class="pd-reviews" aria-label="Müşteri Değerlendirmeleri">
    <div class="pd-reviews__header">
      <h2 class="pd-reviews__title">Değerlendirmeler</h2>
      <RatingSummary :rating="rating" :review-count="reviewCount" />
    </div>

    <form v-if="canReview" class="pd-reviews__form" @submit.prevent="handleAddReview">
      <div class="pd-reviews__form-row">
        <label for="rev-rating">Puanınız:</label>
        <select id="rev-rating" v-model.number="newRating" class="pd-reviews__select">
          <option :value="5">5 Yıldız</option>
          <option :value="4">4 Yıldız</option>
          <option :value="3">3 Yıldız</option>
          <option :value="2">2 Yıldız</option>
          <option :value="1">1 Yıldız</option>
        </select>
      </div>
      <AppTextarea v-model="newComment" placeholder="Ürün hakkındaki deneyiminizi yazın..." :rows="3" />
      <p v-if="commentError" class="pd-reviews__err">{{ commentError }}</p>
      <AppButton type="submit" variant="outline" size="sm">Yorumu Gönder</AppButton>
    </form>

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
            <p class="pd-reviews__name">
              {{ review.userName }}
              <AppBadge v-if="review.isDemo" variant="outline" class="pd-reviews__demo-badge">
                Demo
              </AppBadge>
            </p>
            <p class="pd-reviews__date">{{ formatTurkishDate(review.createdAt) }}</p>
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
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-text-primary);
}

.pd-reviews__demo-badge {
  font-size: 10px;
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

.pd-reviews__form {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  margin-bottom: var(--space-6);
  padding: var(--space-4);
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
  align-items: flex-start;
}

.pd-reviews__form-row {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-sm);
}

.pd-reviews__select {
  height: 34px;
  padding: 0 var(--space-2);
  border: 1px solid var(--color-border-strong);
}

.pd-reviews__err {
  font-size: var(--text-xs);
  color: var(--color-danger);
}
</style>
