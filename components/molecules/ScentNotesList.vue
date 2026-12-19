<script setup lang="ts">
import type { ScentNotes } from '~/types'
import AppTag from '../atoms/AppTag.vue'

interface Props {
  notes: ScentNotes
}

defineProps<Props>()
</script>

<template>
  <div class="scent-notes">
    <div class="scent-notes__row">
      <span class="scent-notes__label">Üst Notalar:</span>
      <div class="scent-notes__tags">
        <AppTag v-for="note in notes.top" :key="`top-${note}`" :label="note" />
      </div>
    </div>
    <div class="scent-notes__row">
      <span class="scent-notes__label">Kalp Notalar:</span>
      <div class="scent-notes__tags">
        <AppTag v-for="note in notes.heart" :key="`heart-${note}`" :label="note" />
      </div>
    </div>
    <div class="scent-notes__row">
      <span class="scent-notes__label">Dip Notalar:</span>
      <div class="scent-notes__tags">
        <AppTag v-for="note in notes.base" :key="`base-${note}`" :label="note" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.scent-notes {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.scent-notes__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
}

.scent-notes__label {
  min-width: 96px;
  font-size: var(--text-xs);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-text-secondary);
}

.scent-notes__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
</style>
