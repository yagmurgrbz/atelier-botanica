<script setup lang="ts">
import { ref } from 'vue'
import type { FacetGroup, FacetKey, FacetSelection } from '~/types'
import AppIcon from '../atoms/AppIcon.vue'
import FilterDrawer from './FilterDrawer.vue'

interface CategoryChoice {
  value: string
  label: string
}

interface Props {
  isOpen: boolean
  total: number
  groups: FacetGroup[]
  selection: FacetSelection
  categories?: CategoryChoice[]
  selectedCategory?: string
  categoryName?: string
  hiddenKeys?: FacetKey[]
}

withDefaults(defineProps<Props>(), {
  categories: () => [],
  selectedCategory: '',
  categoryName: '',
  hiddenKeys: () => []
})

const emit = defineEmits<{
  close: []
  toggle: [key: FacetKey, value: string]
  category: [value: string]
  reset: []
}>()

const openKey = ref('')

function flip(key: string): void {
  openKey.value = openKey.value === key ? '' : key
}

function summary(group: FacetGroup, selection: FacetSelection): string {
  const selected = selection[group.key] ?? []
  return group.options.filter((o) => selected.includes(o.value)).map((o) => o.label).join(', ')
}
</script>

<template>
  <FilterDrawer
    :is-open="isOpen"
    :action-label="`${total} Ürünü Görüntüle`"
    clear-label="Tüm Filtreleri Temizle"
    @close="emit('close')"
    @clear="emit('reset')"
  >
    <p class="facet__total" aria-live="polite">{{ total }} Sonuç</p>

    <div v-if="categories.length > 0" class="facet">
      <button type="button" class="facet__head" :aria-expanded="openKey === 'category'" @click="flip('category')">
        <span>
          Kategoriler
          <small v-if="categoryName" class="facet__summary">{{ categoryName }}</small>
        </span>
        <AppIcon name="chevron-down" :size="16" />
      </button>
      <ul v-if="openKey === 'category'" class="facet__list">
        <li v-for="category in categories" :key="category.value">
          <button
            type="button"
            class="facet__link"
            :class="{ 'is-active': category.value === selectedCategory }"
            @click="emit('category', category.value)"
          >
            {{ category.label }}
          </button>
        </li>
      </ul>
    </div>

    <template v-for="group in groups" :key="group.key">
      <div v-if="!hiddenKeys.includes(group.key)" class="facet">
        <button type="button" class="facet__head" :aria-expanded="openKey === group.key" @click="flip(group.key)">
          <span>
            {{ group.title }}
            <small v-if="summary(group, selection)" class="facet__summary">{{ summary(group, selection) }}</small>
          </span>
          <AppIcon name="chevron-down" :size="16" />
        </button>
        <ul v-if="openKey === group.key" class="facet__list">
          <li v-for="option in group.options" :key="option.value">
            <label class="facet__option">
              <input
                type="checkbox"
                :value="option.value"
                :checked="selection[group.key]?.includes(option.value) ?? false"
                @change="emit('toggle', group.key, option.value)"
              />
              <span>{{ option.label }} ({{ option.count }})</span>
            </label>
          </li>
        </ul>
      </div>
    </template>
  </FilterDrawer>
</template>

<style scoped>
.facet__total {
  margin: 0 0 var(--space-3);
  font-size: var(--text-sm);
}

.facet {
  border-bottom: 1px solid var(--color-border);
}

.facet__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 52px;
  padding: var(--space-2) 0;
  border: 0;
  background: transparent;
  color: var(--color-text-primary);
  font-size: var(--text-sm);
  text-align: left;
  cursor: pointer;
}

.facet__summary {
  display: block;
  color: var(--color-text-secondary);
}

.facet__list {
  margin: 0;
  padding: 0 0 var(--space-3);
  list-style: none;
  max-height: 260px;
  overflow-y: auto;
}

.facet__option {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: 6px 0;
  font-size: var(--text-sm);
  cursor: pointer;
}

.facet__link {
  border: 0;
  background: transparent;
  padding: 6px 0;
  color: var(--color-text-primary);
  font-size: var(--text-sm);
  cursor: pointer;
}

.facet__link.is-active {
  font-weight: 700;
}
</style>
