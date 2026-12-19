<script setup lang="ts">
interface Props {
  modelValue: string
  rows?: number
  placeholder?: string
  id?: string
  invalid?: boolean
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  rows: 4,
  placeholder: '',
  id: undefined,
  invalid: false,
  disabled: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

function onInput(event: Event): void {
  const target = event.target as HTMLTextAreaElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <textarea
    :id="id"
    :rows="rows"
    :value="modelValue"
    :placeholder="placeholder"
    :disabled="disabled"
    :aria-invalid="invalid"
    class="app-textarea"
    :class="{ 'app-textarea--invalid': invalid }"
    @input="onInput"
  />
</template>

<style scoped>
.app-textarea {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-none);
  font-size: var(--text-sm);
  color: var(--color-text-primary);
  background-color: var(--color-bg-surface);
  resize: vertical;
}

.app-textarea--invalid {
  border-color: var(--color-danger);
}

.app-textarea:focus {
  outline: none;
  border-color: var(--color-text-primary);
}
</style>
