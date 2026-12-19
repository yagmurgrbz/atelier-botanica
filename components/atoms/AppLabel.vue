<script setup lang="ts">
interface Props {
  forId?: string
  required?: boolean
}

withDefaults(defineProps<Props>(), {
  forId: undefined,
  required: false
})
</script>

<template>
  <label :for="forId" class="app-label">
    <slot />
    <span v-if="required" class="app-label__req" aria-hidden="true">*</span>
  </label>
</template>

<style scoped>
.app-label {
  display: inline-block;
  font-size: var(--text-xs);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-primary);
  margin-bottom: var(--space-1);
}

.app-label__req {
  color: var(--color-danger);
  margin-left: 2px;
}
</style>
