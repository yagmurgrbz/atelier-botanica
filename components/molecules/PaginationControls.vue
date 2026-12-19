<script setup lang="ts">
import AppButton from '../atoms/AppButton.vue'
import AppIcon from '../atoms/AppIcon.vue'

interface Props {
  page: number
  totalPages: number
}

defineProps<Props>()

const emit = defineEmits<{
  change: [page: number]
}>()
</script>

<template>
  <nav v-if="totalPages > 1" class="pagination" aria-label="Sayfalama">
    <AppButton
      variant="outline"
      size="sm"
      :disabled="page <= 1"
      aria-label="Önceki sayfa"
      @click="emit('change', page - 1)"
    >
      <AppIcon name="chevron-left" :size="14" />
    </AppButton>
    <span class="pagination__info">Sayfa {{ page }} / {{ totalPages }}</span>
    <AppButton
      variant="outline"
      size="sm"
      :disabled="page >= totalPages"
      aria-label="Sonraki sayfa"
      @click="emit('change', page + 1)"
    >
      <AppIcon name="chevron-right" :size="14" />
    </AppButton>
  </nav>
</template>

<style scoped>
.pagination {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
}

.pagination__info {
  font-size: var(--text-xs);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text-secondary);
}
</style>
