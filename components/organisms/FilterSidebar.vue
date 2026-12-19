<script setup lang="ts">
import AppDivider from '../atoms/AppDivider.vue'
import AppButton from '../atoms/AppButton.vue'
import FilterChip from '../molecules/FilterChip.vue'

interface FilterOption {
  label: string
  value: string
}

interface Props {
  categories: FilterOption[]
  scentFamilies: FilterOption[]
  selectedCategory: string
  selectedScentFamily: string
}

defineProps<Props>()

const emit = defineEmits<{
  'update:selectedCategory': [value: string]
  'update:selectedScentFamily': [value: string]
  reset: []
}>()
</script>

<template>
  <aside class="filter-sidebar" aria-label="Ürün Filtreleri">
    <div class="filter-sidebar__header">
      <h2 class="filter-sidebar__title">Filtrele</h2>
      <AppButton variant="ghost" size="sm" @click="emit('reset')">Temizle</AppButton>
    </div>

    <AppDivider />

    <div class="filter-sidebar__group">
      <h3 class="filter-sidebar__group-title">Kategori</h3>
      <div class="filter-sidebar__chips">
        <FilterChip
          v-for="cat in categories"
          :key="cat.value"
          :label="cat.label"
          :value="cat.value"
          :active="selectedCategory === cat.value"
          @toggle="emit('update:selectedCategory', selectedCategory === $event ? '' : $event)"
          @remove="emit('update:selectedCategory', '')"
        />
      </div>
    </div>

    <AppDivider />

    <div class="filter-sidebar__group">
      <h3 class="filter-sidebar__group-title">Koku Ailesi</h3>
      <div class="filter-sidebar__chips">
        <FilterChip
          v-for="scent in scentFamilies"
          :key="scent.value"
          :label="scent.label"
          :value="scent.value"
          :active="selectedScentFamily === scent.value"
          @toggle="emit('update:selectedScentFamily', selectedScentFamily === $event ? '' : $event)"
          @remove="emit('update:selectedScentFamily', '')"
        />
      </div>
    </div>
  </aside>
</template>

<style scoped>
.filter-sidebar {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.filter-sidebar__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.filter-sidebar__title {
  font-size: var(--text-xl);
}

.filter-sidebar__group-title {
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: var(--space-3);
}

.filter-sidebar__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
