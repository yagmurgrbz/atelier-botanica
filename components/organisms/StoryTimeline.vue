<script setup lang="ts">
export interface TimelineMilestone {
  year: string
  title: string
  description: string
}

interface Props {
  title?: string
  milestones: TimelineMilestone[]
}

withDefaults(defineProps<Props>(), {
  title: '1895’ten Bugüne Mirasımız'
})
</script>

<template>
  <section class="story-timeline" :aria-label="title">
    <h2 class="story-timeline__heading">{{ title }}</h2>
    <ol class="story-timeline__list">
      <li v-for="item in milestones" :key="item.year" class="story-timeline__item">
        <span class="story-timeline__year">{{ item.year }}</span>
        <div class="story-timeline__body">
          <h3 class="story-timeline__title">{{ item.title }}</h3>
          <p class="story-timeline__desc">{{ item.description }}</p>
        </div>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.story-timeline {
  padding-top: var(--space-8);
  padding-bottom: var(--space-8);
}

.story-timeline__heading {
  font-size: var(--text-2xl);
  color: var(--color-text-primary);
  margin-bottom: var(--space-6);
  text-align: center;
}

.story-timeline__list {
  list-style: none;
  padding: 0;
  margin: 0 auto;
  max-width: 780px;
  display: grid;
  gap: var(--space-4);
}

.story-timeline__item {
  display: grid;
  grid-template-columns: 90px 1fr;
  gap: var(--space-4);
  padding: var(--space-4);
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
}

.story-timeline__year {
  font-family: var(--font-heading);
  font-size: var(--text-2xl);
  color: var(--color-accent-gold);
}

.story-timeline__title {
  font-size: var(--text-lg);
  color: var(--color-text-primary);
  margin-bottom: var(--space-1);
}

.story-timeline__desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.6;
}
</style>
