<script setup lang="ts">
import AppIcon from '../atoms/AppIcon.vue'

export interface ToastMessage {
  id: string
  type: 'success' | 'error' | 'info' | 'warning'
  text: string
}

interface Props {
  toasts: ToastMessage[]
}

defineProps<Props>()

const emit = defineEmits<{
  dismiss: [id: string]
}>()
</script>

<template>
  <Teleport to="body">
    <div class="toast-container" aria-live="polite" aria-atomic="true">
      <div
        v-for="toast in toasts"
        :key="toast.id"
        class="toast-item"
        :class="`toast-item--${toast.type}`"
        role="status"
      >
        <AppIcon
          :name="toast.type === 'success' ? 'check' : toast.type === 'error' ? 'alert' : 'info'"
          :size="16"
        />
        <span class="toast-item__text">{{ toast.text }}</span>
        <button
          type="button"
          class="toast-item__close"
          aria-label="Bildirimi kapat"
          @click="emit('dismiss', toast.id)"
        >
          <AppIcon name="close" :size="14" />
        </button>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.toast-container {
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: var(--z-toast);
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 340px;
}

/* Mini sepet açıkken bildirim, alttaki "Ödemeye Geç" düğmesini kapatmasın. */
:global(body:has(.mini-cart) .toast-container) {
  bottom: 200px;
}

.toast-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  background-color: var(--color-bg-header);
  color: var(--color-text-inverse);
  border-left: 3px solid var(--color-accent-gold);
  font-size: var(--text-sm);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.18);
}

.toast-item--success {
  border-left-color: var(--color-accent-primary);
}

.toast-item--error {
  border-left-color: var(--color-danger);
}

.toast-item__text {
  flex: 1;
}

.toast-item__close {
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
}
</style>
