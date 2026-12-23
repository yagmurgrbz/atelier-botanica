<script setup lang="ts">
interface Props {
  label: string
  active?: boolean
  removable?: boolean
}

withDefaults(defineProps<Props>(), {
  active: false,
  removable: false
})

const emit = defineEmits<{
  click: []
  remove: []
}>()
</script>

<template>
  <span class="app-tag" :class="{ 'is-active': active }">
    <button type="button" class="app-tag__btn" @click="emit('click')">
      {{ label }}
    </button>
    <button
      v-if="removable"
      type="button"
      class="app-tag__remove"
      :aria-label="`${label} etiketini kaldır`"
      @click="emit('remove')"
    >
      ×
    </button>
  </span>
</template>

<style scoped>
.app-tag {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
  font-size: var(--text-xs);
  color: var(--color-text-primary);
}

.app-tag.is-active {
  border-color: var(--color-text-primary);
  background-color: var(--color-text-primary);
  color: var(--color-text-inverse);
}

.app-tag__btn,
.app-tag__remove {
  background: transparent;
  border: 0;
  color: inherit;
  cursor: pointer;
  padding: 5px 10px;
  font-size: inherit;
}

.app-tag__remove {
  padding-left: 2px;
  font-size: 14px;
  line-height: 1;
}
</style>
