<script setup lang="ts">
import AppIcon from '../atoms/AppIcon.vue'

interface Props {
  modelValue: number
  min?: number
  max?: number
}

const props = withDefaults(defineProps<Props>(), {
  min: 1,
  max: 99
})

const emit = defineEmits<{
  'update:modelValue': [value: number]
}>()

function decrease(): void {
  if (props.modelValue > props.min) {
    emit('update:modelValue', props.modelValue - 1)
  }
}

function increase(): void {
  if (props.modelValue < props.max) {
    emit('update:modelValue', props.modelValue + 1)
  }
}
</script>

<template>
  <div class="qty-selector" role="group" aria-label="Adet seçici">
    <button
      type="button"
      class="qty-selector__btn"
      :disabled="modelValue <= min"
      aria-label="Adeti azalt"
      @click="decrease"
    >
      <AppIcon name="minus" :size="14" />
    </button>
    <span class="qty-selector__val" aria-live="polite">{{ modelValue }}</span>
    <button
      type="button"
      class="qty-selector__btn"
      :disabled="modelValue >= max"
      aria-label="Adeti artır"
      @click="increase"
    >
      <AppIcon name="plus" :size="14" />
    </button>
  </div>
</template>

<style scoped>
.qty-selector {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--color-border-strong);
  height: 38px;
}

.qty-selector__btn {
  width: 34px;
  height: 100%;
  border: 0;
  background: transparent;
  color: var(--color-text-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.qty-selector__btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.qty-selector__val {
  min-width: 32px;
  text-align: center;
  font-size: var(--text-sm);
  font-weight: 500;
}
</style>
