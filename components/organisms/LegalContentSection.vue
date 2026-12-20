<script setup lang="ts">
export interface LegalSection {
  heading: string
  body: string
}

interface Props {
  title: string
  updatedAt: string
  sections: LegalSection[]
}

defineProps<Props>()
</script>

<template>
  <article class="legal-doc">
    <header class="legal-doc__header">
      <h1 class="legal-doc__title">{{ title }}</h1>
      <p class="legal-doc__date">Son Güncelleme: {{ updatedAt }}</p>
    </header>

    <section v-for="(sec, idx) in sections" :key="idx" class="legal-doc__section">
      <h2 class="legal-doc__heading">{{ sec.heading }}</h2>
      <p class="legal-doc__body">{{ sec.body }}</p>
    </section>
  </article>
</template>

<style scoped>
.legal-doc {
  max-width: 820px;
  margin: 0 auto;
}

.legal-doc__header {
  border-bottom: 1px solid var(--color-border);
  padding-bottom: var(--space-4);
  margin-bottom: var(--space-6);
}

.legal-doc__title {
  font-size: clamp(26px, 3vw, 36px);
  color: var(--color-text-primary);
  margin-bottom: var(--space-2);
}

.legal-doc__date {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.legal-doc__section {
  margin-bottom: var(--space-6);
}

.legal-doc__heading {
  font-size: var(--text-lg);
  color: var(--color-text-primary);
  margin-bottom: var(--space-2);
}

.legal-doc__body {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.75;
}
</style>
