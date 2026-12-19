<script setup lang="ts">
interface Props {
  modelValue: string
  value: string
  name: string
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
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <label class="app-radio" :class="{ 'is-disabled': disabled }">
    <input
      :id="id"
      type="radio"
      :name="name"
      :value="value"
      :checked="modelValue === value"
      :disabled="disabled"
      class="app-radio__input"
      @change="emit('update:modelValue', value)"
    >
    <span class="app-radio__circle" aria-hidden="true" />
    <span v-if="label" class="app-radio__label">{{ label }}</span>
    <slot />
  </label>
</template>

<style scoped>
.app-radio {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  cursor: pointer;
  font-size: var(--text-sm);
}

.app-radio.is-disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.app-radio__input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.app-radio__circle {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 1px solid var(--color-border-strong);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.app-radio__input:checked + .app-radio__circle::after {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: var(--color-text-primary);
}

.app-radio__input:focus-visible + .app-radio__circle {
  outline: 2px solid var(--color-accent-primary);
  outline-offset: 2px;
}
</style>
