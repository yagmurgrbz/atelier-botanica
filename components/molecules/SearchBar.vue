<script setup lang="ts">
import { ref } from 'vue'
import AppInput from '../atoms/AppInput.vue'
import AppButton from '../atoms/AppButton.vue'
import AppIcon from '../atoms/AppIcon.vue'

interface Props {
  modelValue: string
  placeholder?: string
  suggestions?: string[]
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: 'Parfüm, kolonya veya koku notası ara...',
  suggestions: () => []
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  submit: [query: string]
  selectSuggestion: [suggestion: string]
}>()

const isFocused = ref(false)

function handleSubmit(): void {
  isFocused.value = false
  emit('submit', props.modelValue)
}

function handlePickSuggestion(item: string): void {
  isFocused.value = false
  emit('update:modelValue', item)
  emit('selectSuggestion', item)
}

function handleBlur(): void {
  setTimeout(() => {
    isFocused.value = false
  }, 150)
}
</script>

<template>
  <div class="search-bar-wrap">
    <form class="search-bar" role="search" @submit.prevent="handleSubmit">
      <AppInput
        :model-value="modelValue"
        type="search"
        :placeholder="placeholder"
        aria-label="Site içi arama"
        @focus="isFocused = true"
        @blur="handleBlur"
        @update:model-value="emit('update:modelValue', $event)"
      />
      <AppButton type="submit" variant="dark" aria-label="Ara">
        <AppIcon name="search" :size="16" />
      </AppButton>
    </form>

    <ul
      v-if="isFocused && suggestions.length > 0"
      class="search-bar__suggestions"
      role="listbox"
      aria-label="Arama önerileri"
    >
      <li v-for="item in suggestions" :key="item" role="option" aria-selected="false">
        <button
          type="button"
          class="search-bar__suggestion-btn"
          @mousedown.prevent="handlePickSuggestion(item)"
        >
          <AppIcon name="search" :size="14" />
          <span>{{ item }}</span>
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.search-bar-wrap {
  position: relative;
  width: 100%;
}

.search-bar {
  display: flex;
  width: 100%;
}

.search-bar :deep(.app-input) {
  border-right: 0;
}

.search-bar__suggestions {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: var(--z-dropdown);
  list-style: none;
  margin: 0;
  padding: var(--space-1) 0;
  background-color: var(--color-bg-surface);
  color: var(--color-text-primary);
  border: 1px solid var(--color-border);
  border-top: 0;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.12);
  max-height: 280px;
  overflow-y: auto;
}

.search-bar__suggestion-btn {
  width: 100%;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: 10px var(--space-4);
  border: 0;
  background: transparent;
  color: var(--color-text-primary);
  font-size: var(--text-sm);
  text-align: left;
  cursor: pointer;
}

.search-bar__suggestion-btn:hover {
  background-color: var(--color-bg-subtle);
}
</style>
