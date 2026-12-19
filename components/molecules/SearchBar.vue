<script setup lang="ts">
import AppInput from '../atoms/AppInput.vue'
import AppButton from '../atoms/AppButton.vue'
import AppIcon from '../atoms/AppIcon.vue'

interface Props {
  modelValue: string
  placeholder?: string
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: 'Parfüm, kolonya veya koku notası ara...'
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  submit: [query: string]
}>()

function handleSubmit(): void {
  emit('submit', props.modelValue)
}
</script>

<template>
  <form class="search-bar" role="search" @submit.prevent="handleSubmit">
    <AppInput
      :model-value="modelValue"
      type="search"
      :placeholder="placeholder"
      aria-label="Site içi arama"
      @update:model-value="emit('update:modelValue', $event)"
    />
    <AppButton type="submit" variant="dark" aria-label="Ara">
      <AppIcon name="search" :size="16" />
    </AppButton>
  </form>
</template>

<style scoped>
.search-bar {
  display: flex;
  width: 100%;
}

.search-bar :deep(.app-input) {
  border-right: 0;
}
</style>
