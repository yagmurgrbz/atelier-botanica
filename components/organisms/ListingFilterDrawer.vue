<script setup lang="ts">
import { SCENT_FAMILY_OPTIONS } from '~/utils/filterOptions'
import type { ListingFilters } from '~/utils/listingFilters'
import { emptyListingFilters } from '~/utils/listingFilters'
import FilterDrawer from './FilterDrawer.vue'
import FilterSidebar from './FilterSidebar.vue'

interface Props {
  isOpen: boolean
  modelValue: ListingFilters
}

const props = defineProps<Props>()

const emit = defineEmits<{
  close: []
  'update:modelValue': [value: ListingFilters]
}>()

function update(patch: Partial<ListingFilters>): void {
  emit('update:modelValue', { ...props.modelValue, ...patch })
}
</script>

<template>
  <FilterDrawer :is-open="isOpen" @close="emit('close')">
    <FilterSidebar
      :categories="[]"
      :scent-families="SCENT_FAMILY_OPTIONS"
      selected-category=""
      :selected-scent-family="modelValue.scentFamily"
      :selected-price-range="modelValue.priceRange"
      :selected-volume="modelValue.volume"
      :in-stock-only="modelValue.inStock"
      @update:selected-scent-family="update({ scentFamily: $event })"
      @update:selected-price-range="update({ priceRange: $event })"
      @update:selected-volume="update({ volume: $event })"
      @update:in-stock-only="update({ inStock: $event })"
      @reset="emit('update:modelValue', emptyListingFilters())"
    />
  </FilterDrawer>
</template>
