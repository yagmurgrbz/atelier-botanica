<script setup lang="ts">
import { ref } from 'vue'
import type { ProductSortOption } from '~/types'
import { SORT_CHOICES } from '~/utils/listingQuery'
import AppIcon from '../atoms/AppIcon.vue'

interface Props {
  sort: ProductSortOption
  columns: 3 | 4
  showFilter?: boolean
}

withDefaults(defineProps<Props>(), { showFilter: false })

const emit = defineEmits<{
  filter: []
  sort: [value: ProductSortOption]
  columns: [value: 3 | 4]
}>()

const isSortOpen = ref(false)

function choose(value: ProductSortOption): void {
  isSortOpen.value = false
  emit('sort', value)
}

function closeOnLeave(event: FocusEvent): void {
  const wrapper = event.currentTarget as HTMLElement
  if (!wrapper.contains(event.relatedTarget as Node | null)) isSortOpen.value = false
}
</script>

<template>
  <div class="listing-toolbar">
    <div class="listing-toolbar__left">
      <button v-if="showFilter" type="button" class="listing-toolbar__filter" @click="emit('filter')">
        Filtrele
        <AppIcon name="chevron-down" :size="12" />
      </button>
      <div class="listing-toolbar__sorting" @focusout="closeOnLeave" @keydown.esc="isSortOpen = false">
        <button
          type="button"
          class="listing-toolbar__sort"
          :aria-expanded="isSortOpen"
          @click="isSortOpen = !isSortOpen"
        >
          Sıralama
          <AppIcon name="chevron-down" :size="14" />
        </button>
        <ul v-if="isSortOpen" class="listing-toolbar__menu">
          <li v-for="choice in SORT_CHOICES" :key="choice.value">
            <button
              type="button"
              class="listing-toolbar__choice"
              :class="{ 'is-active': choice.value === sort }"
              :aria-pressed="choice.value === sort"
              @click="choose(choice.value)"
            >
              {{ choice.label }}
            </button>
          </li>
        </ul>
      </div>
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

.listing-toolbar__sorting {
  position: relative;
}

.listing-toolbar__menu {
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 20;
  min-width: 160px;
  margin: 0;
  padding: var(--space-2) 0;
  list-style: none;
  background-color: var(--color-bg-surface);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

.listing-toolbar__choice {
  width: 100%;
  padding: var(--space-2) var(--space-4);
  border: 0;
  background: transparent;
  color: var(--color-text-primary);
  font-size: var(--text-sm);
  text-align: left;
  cursor: pointer;
}

.listing-toolbar__choice.is-active {
  color: #d9534f;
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
