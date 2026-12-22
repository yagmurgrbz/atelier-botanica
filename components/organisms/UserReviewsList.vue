<script setup lang="ts">
import { ref } from 'vue'
import type { Review } from '~/types'
import { formatTurkishDate } from '~/utils/dateFormat'
import AppRating from '../atoms/AppRating.vue'
import AppButton from '../atoms/AppButton.vue'
import AppTextarea from '../atoms/AppTextarea.vue'
import EmptyState from '../molecules/EmptyState.vue'

interface Props {
  reviews: Review[]
}

defineProps<Props>()

const emit = defineEmits<{
  updateReview: [payload: { id: string; rating: number; comment: string }]
  deleteReview: [id: string]
}>()

const editingId = ref<string | null>(null)
const editRating = ref(5)
const editComment = ref('')
const editError = ref('')

function startEdit(rev: Review): void {
  editingId.value = rev.id
  editRating.value = rev.rating
  editComment.value = rev.comment
  editError.value = ''
}

function cancelEdit(): void {
  editingId.value = null
  editError.value = ''
}

function saveEdit(id: string): void {
  const trimmed = editComment.value.trim()
  if (trimmed.length < 5) {
    editError.value = 'Yorumunuz en az 5 karakter olmalıdır.'
    return
  }
  emit('updateReview', { id, rating: editRating.value, comment: trimmed })
  editingId.value = null
  editError.value = ''
}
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
            {{ formatTurkishDate(rev.createdAt) }}
          </span>
          <AppButton
            v-if="editingId !== rev.id"
            variant="ghost"
            size="sm"
            @click="startEdit(rev)"
          >
            Düzenle
          </AppButton>
          <AppButton variant="ghost" size="sm" @click="emit('deleteReview', rev.id)">
            Sil
          </AppButton>
        </div>

        <form v-if="editingId === rev.id" class="user-reviews__edit" @submit.prevent="saveEdit(rev.id)">
          <label class="user-reviews__rating-label">
            <span>Puan:</span>
            <select v-model.number="editRating" class="user-reviews__select">
              <option :value="5">5 Yıldız</option>
              <option :value="4">4 Yıldız</option>
              <option :value="3">3 Yıldız</option>
              <option :value="2">2 Yıldız</option>
              <option :value="1">1 Yıldız</option>
            </select>
          </label>
          <AppTextarea v-model="editComment" :rows="3" />
          <p v-if="editError" class="user-reviews__err">{{ editError }}</p>
          <div class="user-reviews__edit-actions">
            <AppButton type="submit" variant="dark" size="sm">Kaydet</AppButton>
            <AppButton type="button" variant="outline" size="sm" @click="cancelEdit">İptal</AppButton>
          </div>
        </form>

        <p v-else class="user-reviews__comment">{{ rev.comment }}</p>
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
  gap: var(--space-2);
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

.user-reviews__edit {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin-top: var(--space-2);
}

.user-reviews__rating-label {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-sm);
}

.user-reviews__select {
  height: 32px;
  padding: 0 var(--space-2);
  border: 1px solid var(--color-border-strong);
}

.user-reviews__err {
  font-size: var(--text-xs);
  color: var(--color-danger);
}

.user-reviews__edit-actions {
  display: flex;
  gap: var(--space-2);
}
</style>
