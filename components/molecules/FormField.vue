<script setup lang="ts">
import AppLabel from '../atoms/AppLabel.vue'

interface Props {
  label: string
  forId: string
  error?: string
  required?: boolean
}

withDefaults(defineProps<Props>(), {
  error: '',
  required: false
})
</script>

<template>
  <div class="form-field">
    <AppLabel :for-id="forId" :required="required">{{ label }}</AppLabel>
    <slot />
    <p v-if="error" :id="`${forId}-error`" class="form-field__error" role="alert">
      {{ error }}
    </p>
  </div>
</template>

<style scoped>
.form-field {
  display: flex;
  flex-direction: column;
  margin-bottom: var(--space-4);
}

.form-field__error {
  margin: 6px 0 0;
  font-size: var(--text-xs);
  color: var(--color-danger);
}
</style>
