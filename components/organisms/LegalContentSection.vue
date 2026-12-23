<script setup lang="ts">
export interface LegalSection {
  heading: string
  body: string
}

interface Props {
  title: string
  updatedAt: string
  sections: LegalSection[]
  /** Politika metinlerinin üstündeki örnek doküman künyesi. */
  documentNo?: string
}

defineProps<Props>()
</script>

<template>
  <article class="legal-doc">
    <header class="legal-doc__header">
      <h1 class="legal-doc__title">{{ title }}</h1>
      <p class="legal-doc__date">Son Güncelleme: {{ updatedAt }}</p>
    </header>

    <table v-if="documentNo" class="legal-doc__meta">
      <tbody>
        <tr>
          <th rowspan="3" scope="rowgroup">ATELIER BOTANICA</th>
          <td rowspan="3">{{ title }}</td>
          <td>Doküman No: {{ documentNo }}</td>
        </tr>
        <tr><td>Revizyon No: 01</td></tr>
        <tr><td>Örnek doküman (ders projesi)</td></tr>
      </tbody>
    </table>

    <section v-for="(sec, idx) in sections" :key="idx" class="legal-doc__section">
      <h2 class="legal-doc__heading">{{ sec.heading }}</h2>
      <p class="legal-doc__body">{{ sec.body }}</p>
    </section>
  </article>
</template>

<style scoped>
.legal-doc {
  max-width: 1000px;
  margin: 0 auto;
}

.legal-doc__header {
  padding: var(--space-5);
  margin-bottom: var(--space-6);
  background-color: #f2f2f2;
  text-align: center;
}

.legal-doc__title {
  font-family: var(--font-body);
  font-size: var(--text-xl);
  font-weight: 400;
}

.legal-doc__date {
  display: none;
}

.legal-doc__meta {
  width: 100%;
  margin-bottom: var(--space-4);
  border-collapse: collapse;
  text-align: center;
  font-size: var(--text-xs);
}

.legal-doc__meta th,
.legal-doc__meta td {
  padding: var(--space-2);
  border: 1px solid var(--color-border-strong);
}

.legal-doc__section {
  padding: 0 var(--space-6);
  border-inline: 1px solid var(--color-border);
}

.legal-doc__section:first-of-type {
  padding-top: var(--space-6);
  border-top: 1px solid var(--color-border);
}

.legal-doc__section:last-of-type {
  padding-bottom: var(--space-6);
  border-bottom: 1px solid var(--color-border);
}

.legal-doc__heading {
  font-family: var(--font-body);
  font-size: var(--text-base);
  font-weight: 600;
  padding-top: var(--space-4);
}

.legal-doc__body {
  font-size: var(--text-sm);
  line-height: 1.8;
  color: var(--color-text-secondary);
  padding-bottom: var(--space-3);
}
</style>
