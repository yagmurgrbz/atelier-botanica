<script setup lang="ts">
import { computed } from 'vue'
import AppIcon from '../atoms/AppIcon.vue'
import { pageItems } from '../../utils/pageItems'

interface Props {
  page: number
  totalPages: number
}

const props = defineProps<Props>()

const emit = defineEmits<{
  change: [page: number]
}>()

const items = computed(() => pageItems(props.page, props.totalPages))
</script>

<template>
  <nav v-if="totalPages > 1" class="pagination" aria-label="Sayfalama">
    <button v-if="page > 1" type="button" class="pagination__step" aria-label="Önceki sayfa" @click="emit('change', page - 1)">
      <AppIcon name="chevron-left" :size="14" />
      Geri
    </button>
    <template v-for="(item, index) in items" :key="index">
      <span v-if="item === null" class="pagination__gap">...</span>
      <button
        v-else
        type="button"
        class="pagination__page"
        :class="{ 'is-active': item === page }"
        :aria-current="item === page ? 'page' : undefined"
        :aria-label="`Sayfa ${item}`"
        @click="item !== page && emit('change', item)"
      >
        {{ item }}
      </button>
    </template>
    <button v-if="page < totalPages" type="button" class="pagination__step" aria-label="Sonraki sayfa" @click="emit('change', page + 1)">
      İleri
      <AppIcon name="chevron-right" :size="14" />
    </button>
  </nav>
</template>

<style scoped>
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-top: var(--space-8);
}

.pagination__page,
.pagination__step {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-1);
  min-width: 36px;
  height: 36px;
  border: 0;
  border-bottom: 2px solid transparent;
  background: transparent;
  font-size: var(--text-sm);
  cursor: pointer;
  color: var(--color-text-secondary);
}

.pagination__page.is-active {
  border-bottom-color: currentColor;
  color: #000000;
  font-weight: 600;
}
</style>
