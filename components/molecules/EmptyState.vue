<script setup lang="ts">
import AppIcon, { type IconName } from '../atoms/AppIcon.vue'
import AppButton from '../atoms/AppButton.vue'

interface Props {
  title: string
  description: string
  icon?: IconName
  actionLabel?: string
}

withDefaults(defineProps<Props>(), {
  icon: 'info',
  actionLabel: undefined
})

const emit = defineEmits<{
  action: []
}>()
</script>

<template>
  <section class="empty-state">
    <div class="empty-state__icon">
      <AppIcon :name="icon" :size="32" />
    </div>
    <h3 class="empty-state__title">{{ title }}</h3>
    <p class="empty-state__desc">{{ description }}</p>
    <AppButton v-if="actionLabel" variant="outline" @click="emit('action')">
      {{ actionLabel }}
    </AppButton>
  </section>
</template>

<style scoped>
.empty-state {
  text-align: center;
  padding: var(--space-12) var(--space-4);
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-subtle);
}

.empty-state__icon {
  color: var(--color-text-muted);
  margin-bottom: var(--space-3);
}

.empty-state__title {
  font-size: var(--text-xl);
  margin-bottom: var(--space-2);
}

.empty-state__desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  max-width: 420px;
  margin: 0 auto var(--space-6);
}
</style>
