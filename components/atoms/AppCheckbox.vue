<script setup lang="ts">
interface Props {
  modelValue: boolean
  id?: string
  label?: string
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  id: undefined,
  label: undefined,
  disabled: false
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

function onChange(event: Event): void {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.checked)
}
</script>

<template>
  <label class="app-checkbox" :class="{ 'is-disabled': disabled }">
    <input
      :id="id"
      type="checkbox"
      :checked="modelValue"
      :disabled="disabled"
      class="app-checkbox__input"
      @change="onChange"
    >
    <span class="app-checkbox__box" aria-hidden="true">
      <svg v-if="modelValue" viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M3 8.5 6.5 12 13 4.5" />
      </svg>
    </span>
    <span v-if="label" class="app-checkbox__label">{{ label }}</span>
    <slot />
  </label>
</template>

<style scoped>
.app-checkbox {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  cursor: pointer;
  font-size: var(--text-sm);
  color: var(--color-text-primary);
}

.app-checkbox.is-disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.app-checkbox__input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.app-checkbox__box {
  width: 16px;
  height: 16px;
  border: 1px solid var(--color-border-strong);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-bg-surface);
  color: var(--color-text-inverse);
  transition: background-color var(--transition-fast);
}

.app-checkbox__input:checked + .app-checkbox__box {
  background-color: var(--color-text-primary);
  border-color: var(--color-text-primary);
}

.app-checkbox__input:focus-visible + .app-checkbox__box {
  outline: 2px solid var(--color-accent-primary);
  outline-offset: 2px;
}
</style>
