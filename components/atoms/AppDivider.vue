<script setup lang="ts">
interface Props {
  orientation?: 'horizontal' | 'vertical'
}

withDefaults(defineProps<Props>(), {
  orientation: 'horizontal'
})
</script>

<template>
  <div
    class="app-divider"
    :class="`app-divider--${orientation}`"
    role="separator"
    :aria-orientation="orientation"
  />
</template>

<style scoped>
.app-divider--horizontal {
  width: 100%;
  height: 1px;
  background-color: var(--color-border);
}

.app-divider--vertical {
  width: 1px;
  align-self: stretch;
  background-color: var(--color-border);
}
</style>
