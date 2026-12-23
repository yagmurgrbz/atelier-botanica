<script setup lang="ts">
import AppDivider from '../atoms/AppDivider.vue'
import AppButton from '../atoms/AppButton.vue'
import AppCheckbox from '../atoms/AppCheckbox.vue'
import FilterChip from '../molecules/FilterChip.vue'
import { PRICE_RANGE_OPTIONS, VOLUME_FILTER_OPTIONS } from '~/utils/filterOptions'

interface FilterOption {
  label: string
  value: string
}

export interface ExtraFilterGroup {
  key: string
  title: string
  options: FilterOption[]
  selected: string
}

interface Props {
  categories: FilterOption[]
  scentFamilies: FilterOption[]
  selectedCategory: string
  selectedScentFamily: string
  collections?: FilterOption[]
  selectedCollection?: string
  selectedPriceRange?: string
  selectedVolume?: string
  inStockOnly?: boolean
  extraGroups?: ExtraFilterGroup[]
}

withDefaults(defineProps<Props>(), {
  collections: () => [],
  selectedCollection: '',
  selectedPriceRange: '',
  selectedVolume: '',
  inStockOnly: false,
  extraGroups: () => []
})

const emit = defineEmits<{
  'update:selectedCategory': [value: string]
  'update:selectedScentFamily': [value: string]
  'update:selectedCollection': [value: string]
  'update:selectedPriceRange': [value: string]
  'update:selectedVolume': [value: string]
  'update:inStockOnly': [value: boolean]
  'update:extra': [key: string, value: string]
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

    <div v-if="categories.length > 0" class="filter-sidebar__group">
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

    <template v-if="collections.length > 0">
      <AppDivider />
      <div class="filter-sidebar__group">
        <label class="filter-sidebar__group-title" for="filter-collection-select">Koleksiyon</label>
        <select
          id="filter-collection-select"
          :value="selectedCollection"
          class="filter-sidebar__select"
          @change="emit('update:selectedCollection', ($event.target as HTMLSelectElement).value)"
        >
          <option value="">Tüm Koleksiyonlar</option>
          <option v-for="col in collections" :key="col.value" :value="col.value">
            {{ col.label }}
          </option>
        </select>
      </div>
    </template>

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

    <AppDivider />

    <div class="filter-sidebar__group">
      <h3 class="filter-sidebar__group-title">Fiyat Aralığı</h3>
      <div class="filter-sidebar__chips">
        <FilterChip
          v-for="range in PRICE_RANGE_OPTIONS"
          :key="range.value"
          :label="range.label"
          :value="range.value"
          :active="selectedPriceRange === range.value"
          @toggle="emit('update:selectedPriceRange', selectedPriceRange === $event ? '' : $event)"
          @remove="emit('update:selectedPriceRange', '')"
        />
      </div>
    </div>

    <AppDivider />

    <div class="filter-sidebar__group">
      <h3 class="filter-sidebar__group-title">Hacim</h3>
      <div class="filter-sidebar__chips">
        <FilterChip
          v-for="vol in VOLUME_FILTER_OPTIONS"
          :key="vol.value"
          :label="vol.label"
          :value="vol.value"
          :active="selectedVolume === vol.value"
          @toggle="emit('update:selectedVolume', selectedVolume === $event ? '' : $event)"
          @remove="emit('update:selectedVolume', '')"
        />
      </div>
    </div>

    <template v-for="group in extraGroups" :key="group.key">
      <AppDivider />
      <div class="filter-sidebar__group">
        <h3 class="filter-sidebar__group-title">{{ group.title }}</h3>
        <div class="filter-sidebar__chips">
          <FilterChip
            v-for="option in group.options"
            :key="option.value"
            :label="option.label"
            :value="option.value"
            :active="group.selected === option.value"
            @toggle="emit('update:extra', group.key, group.selected === $event ? '' : $event)"
            @remove="emit('update:extra', group.key, '')"
          />
        </div>
      </div>
    </template>

    <AppDivider />

    <div class="filter-sidebar__group">
      <h3 class="filter-sidebar__group-title">Stok Durumu</h3>
      <AppCheckbox
        :model-value="inStockOnly"
        label="Yalnızca stokta olanlar"
        @update:model-value="emit('update:inStockOnly', $event)"
      />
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
  display: block;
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

.filter-sidebar__select {
  width: 100%;
  height: 38px;
  padding: 0 var(--space-3);
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
  font-size: var(--text-sm);
  color: var(--color-text-primary);
}
</style>
