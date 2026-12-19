<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  name: string
  src?: string
  size?: 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
  src: undefined,
  size: 'md'
})

const initials = computed(() => {
  const parts = props.name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'AB'
  const first = parts[0]?.charAt(0) ?? ''
  const second = parts[1]?.charAt(0) ?? ''
  return `${first}${second}`.toUpperCase()
})
</script>

<template>
  <span class="app-avatar" :class="`app-avatar--${size}`">
    <img v-if="src" :src="src" :alt="name" class="app-avatar__img">
    <span v-else aria-hidden="true">{{ initials }}</span>
  </span>
</template>

<style scoped>
.app-avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background-color: var(--color-accent-primary);
  color: var(--color-text-inverse);
  font-weight: 500;
  overflow: hidden;
  flex-shrink: 0;
}

.app-avatar--sm {
  width: 28px;
  height: 28px;
  font-size: 11px;
}

.app-avatar--md {
  width: 36px;
  height: 36px;
  font-size: 13px;
}

.app-avatar--lg {
  width: 52px;
  height: 52px;
  font-size: 16px;
}

.app-avatar__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
