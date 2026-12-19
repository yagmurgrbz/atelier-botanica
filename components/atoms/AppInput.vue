<script setup lang="ts">
interface Props {
  modelValue: string
  type?: 'text' | 'email' | 'password' | 'search' | 'tel' | 'number'
  placeholder?: string
  id?: string
  name?: string
  disabled?: boolean
  invalid?: boolean
  autocomplete?: string
  ariaLabel?: string
  ariaDescribedby?: string
}

withDefaults(defineProps<Props>(), {
  type: 'text',
  placeholder: '',
  id: undefined,
  name: undefined,
  disabled: false,
  invalid: false,
  autocomplete: undefined,
  ariaLabel: undefined,
  ariaDescribedby: undefined
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  blur: [event: FocusEvent]
  focus: [event: FocusEvent]
}>()

function onInput(event: Event): void {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <input
    :id="id"
    :name="name"
    :type="type"
    :value="modelValue"
    :placeholder="placeholder"
    :disabled="disabled"
    :autocomplete="autocomplete"
    :aria-label="ariaLabel"
    :aria-invalid="invalid"
    :aria-describedby="ariaDescribedby"
    class="app-input"
    :class="{ 'app-input--invalid': invalid }"
    @input="onInput"
    @blur="emit('blur', $event)"
    @focus="emit('focus', $event)"
  >
</template>

<style scoped>
.app-input {
  width: 100%;
  height: 46px;
  padding: 0 14px;
  background-color: var(--color-bg-surface);
  color: var(--color-text-primary);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-none);
  font-size: var(--text-sm);
  transition: border-color var(--transition-fast);
}

.app-input::placeholder {
  color: var(--color-text-muted);
}

.app-input:focus {
  outline: none;
  border-color: var(--color-text-primary);
}

.app-input--invalid {
  border-color: var(--color-danger);
}

.app-input:disabled {
  background-color: var(--color-bg-subtle);
  cursor: not-allowed;
}
</style>
