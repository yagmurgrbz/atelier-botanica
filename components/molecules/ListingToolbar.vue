<script setup lang="ts">
import type { ProductSortOption } from '~/types'
import AppIcon from '../atoms/AppIcon.vue'

interface Props {
  sort: ProductSortOption
  columns: 3 | 4
  showFilter?: boolean
}

withDefaults(defineProps<Props>(), { showFilter: false })

const emit = defineEmits<{
  filter: []
  sort: [event: Event]
  columns: [value: 3 | 4]
}>()
</script>

<template>
  <div class="listing-toolbar">
    <div class="listing-toolbar__left">
      <button v-if="showFilter" type="button" class="listing-toolbar__filter" @click="emit('filter')">
        Filtrele
        <AppIcon name="chevron-right" :size="12" />
      </button>
      <label>
        <span class="sr-only">Sıralama</span>
        <select :value="sort" class="listing-toolbar__sort" @change="emit('sort', $event)">
          <option value="featured">Sıralama</option>
          <option value="newest">En Yeniler</option>
          <option value="price_asc">Fiyat: Artan</option>
          <option value="price_desc">Fiyat: Azalan</option>
          <option value="rating_desc">En Çok Beğenilen</option>
        </select>
      </label>
    </div>

    <div class="listing-toolbar__views" role="group" aria-label="Görünüm">
      <button
        v-for="count in [3, 4] as const"
        :key="count"
        type="button"
        class="listing-toolbar__view"
        :class="{ 'is-active': columns === count }"
        :aria-pressed="columns === count"
        :aria-label="`${count} sütunlu görünüm`"
        @click="emit('columns', count)"
      >
        <span v-for="dot in count" :key="dot" class="listing-toolbar__dot" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.listing-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  margin: var(--space-10) 0 var(--space-6);
}

.listing-toolbar__left {
  display: flex;
  align-items: center;
  gap: var(--space-8);
}

.listing-toolbar__filter,
.listing-toolbar__sort {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  height: 34px;
  padding: 0 var(--space-4);
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
  color: var(--color-text-primary);
  font-size: var(--text-sm);
  cursor: pointer;
}

.listing-toolbar__sort {
  border-color: transparent;
}

.listing-toolbar__views {
  display: none;
  gap: var(--space-3);
}

@media (min-width: 1024px) {
  .listing-toolbar__views {
    display: flex;
  }
}

.listing-toolbar__view {
  display: inline-flex;
  gap: 2px;
  padding: 4px;
  border: 0;
  background: transparent;
  cursor: pointer;
  opacity: 0.4;
}

.listing-toolbar__view.is-active {
  opacity: 1;
}

.listing-toolbar__dot {
  width: 8px;
  height: 8px;
  border: 1px solid var(--color-text-primary);
  border-radius: 50%;
}
</style>
