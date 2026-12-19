<script setup lang="ts">
import AppIcon from '../atoms/AppIcon.vue'

export interface BreadcrumbItem {
  label: string
  to?: string
}

interface Props {
  items: BreadcrumbItem[]
}

defineProps<Props>()
</script>

<template>
  <nav class="breadcrumb" aria-label="Sayfa konumu">
    <ol class="breadcrumb__list">
      <li v-for="(item, idx) in items" :key="item.label" class="breadcrumb__item">
        <NuxtLink v-if="item.to && idx < items.length - 1" :to="item.to" class="breadcrumb__link">
          {{ item.label }}
        </NuxtLink>
        <span v-else class="breadcrumb__current" aria-current="page">{{ item.label }}</span>
        <AppIcon v-if="idx < items.length - 1" name="chevron-right" :size="12" />
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.breadcrumb__list {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
  padding: 0;
  margin: 0;
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}

.breadcrumb__item {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
}

.breadcrumb__link:hover {
  color: var(--color-text-primary);
  text-decoration: underline;
}

.breadcrumb__current {
  color: var(--color-text-primary);
  font-weight: 500;
}
</style>
