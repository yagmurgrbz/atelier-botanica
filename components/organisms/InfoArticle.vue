<script setup lang="ts">
import LegalContentSection from './LegalContentSection.vue'
import Breadcrumb from '../molecules/Breadcrumb.vue'
import type { InfoPage } from '~/utils/infoPages'

interface Props {
  page: InfoPage
  parent?: { label: string; to: string }
}

defineProps<Props>()
</script>

<template>
  <div class="container info-article">
    <Breadcrumb
      :items="[{ label: 'Ana Sayfa', to: '/' }, ...(parent ? [parent] : []), { label: page.title }]"
    />
    <div class="info-article__content">
      <LegalContentSection :title="page.title" updated-at="23 Aralık 2026" :sections="page.sections" :document-no="page.documentNo" />
      <NuxtLink v-if="page.cta" :to="page.cta.to" class="info-article__cta">{{ page.cta.label }} →</NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.info-article {
  padding-top: var(--space-6);
  padding-bottom: var(--space-12);
}

.info-article__content {
  margin-top: var(--space-6);
}

.info-article__cta {
  display: block;
  max-width: 820px;
  margin: var(--space-4) auto 0;
  font-weight: 600;
  text-decoration: underline;
}
</style>
