<script setup lang="ts">
import { ref } from 'vue'
import AppIcon from '../atoms/AppIcon.vue'

export interface FaqItem {
  id: string
  question: string
  answer: string
}

interface Props {
  items: FaqItem[]
}

defineProps<Props>()

const openId = ref<string | null>(null)

function toggle(id: string): void {
  openId.value = openId.value === id ? null : id
}
</script>

<template>
  <div class="faq-list">
    <article v-for="item in items" :key="item.id" class="faq-item">
      <h2 class="faq-item__heading">
        <button
          type="button"
          class="faq-item__trigger"
          :aria-expanded="openId === item.id"
          @click="toggle(item.id)"
        >
          <span>{{ item.question }}</span>
          <AppIcon :name="openId === item.id ? 'minus' : 'plus'" :size="16" />
        </button>
      </h2>
      <div v-if="openId === item.id" class="faq-item__panel">
        <p>{{ item.answer }}</p>
      </div>
    </article>
  </div>
</template>

<style scoped>
.faq-list {
  max-width: 820px;
  margin: 0 auto;
  border-top: 1px solid var(--color-border);
}

.faq-item {
  border-bottom: 1px solid var(--color-border);
}

.faq-item__heading {
  margin: 0;
}

.faq-item__trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  padding: var(--space-5) 0;
  border: 0;
  background: transparent;
  text-align: left;
  font-family: var(--font-body);
  font-size: var(--text-base);
  font-weight: 500;
  color: var(--color-text-primary);
  cursor: pointer;
}

.faq-item__panel {
  padding-bottom: var(--space-5);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.7;
}
</style>
