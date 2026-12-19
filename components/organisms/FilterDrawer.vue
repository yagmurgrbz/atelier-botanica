<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import AppIcon from '../atoms/AppIcon.vue'
import AppButton from '../atoms/AppButton.vue'

interface Props {
  isOpen: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  close: []
}>()

function onKeyDown(e: KeyboardEvent): void {
  if (props.isOpen && e.key === 'Escape') {
    emit('close')
  }
}

onMounted(() => window.addEventListener('keydown', onKeyDown))
onUnmounted(() => window.removeEventListener('keydown', onKeyDown))
</script>

<template>
  <Teleport to="body">
    <div v-if="isOpen" class="filter-backdrop" @click.self="emit('close')">
      <aside class="filter-drawer" role="dialog" aria-modal="true" aria-label="Filtre Paneli">
        <header class="filter-drawer__header">
          <h2 class="filter-drawer__title">Filtreler</h2>
          <button type="button" class="filter-drawer__close" aria-label="Filtreleri kapat" @click="emit('close')">
            <AppIcon name="close" :size="20" />
          </button>
        </header>
        <div class="filter-drawer__body">
          <slot />
        </div>
        <footer class="filter-drawer__footer">
          <AppButton variant="dark" block @click="emit('close')">Sonuçları Göster</AppButton>
        </footer>
      </aside>
    </div>
  </Teleport>
</template>

<style scoped>
.filter-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.45);
  z-index: var(--z-drawer);
  display: flex;
}

.filter-drawer {
  width: 100%;
  max-width: 320px;
  height: 100%;
  background-color: var(--color-bg-surface);
  display: flex;
  flex-direction: column;
}

.filter-drawer__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-4);
  border-bottom: 1px solid var(--color-border);
}

.filter-drawer__title {
  font-size: var(--text-lg);
}

.filter-drawer__close {
  border: 0;
  background: transparent;
  cursor: pointer;
}

.filter-drawer__body {
  flex: 1;
  overflow-y: auto;
  padding: var(--space-4);
}

.filter-drawer__footer {
  padding: var(--space-4);
  border-top: 1px solid var(--color-border);
}
</style>
