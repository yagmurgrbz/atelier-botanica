<script setup lang="ts">
import { ref } from 'vue'

interface Props {
  title?: string
  body?: string
}

withDefaults(defineProps<Props>(), {
  title: 'Atelier Botanica’da Online Alışveriş',
  body: '1895 yılından gelen eczacılık kökeni ve botanik koku uzmanlığı ile hazırlanan imza parfümler, kolonyalar, çubuklu oda kokuları, doğal balmumu mumlar ve kişisel bakım ritüelleri tek bir adreste buluşuyor. İstanbul, Pera, 1895 ve Çırağan koleksiyonlarıyla hem günlük bakımınıza hem yaşam alanlarınıza zarif bir imza katabilirsiniz.'
})

const expanded = ref(false)
</script>

<template>
  <section class="seo-text-block">
    <div class="container seo-text-block__inner">
      <h2 class="seo-text-block__title">{{ title }}</h2>
      <p class="seo-text-block__body" :class="{ 'is-clamped': !expanded }">{{ body }}</p>
      <button type="button" class="seo-text-block__toggle" @click="expanded = !expanded">
        {{ expanded ? 'Daha Az Göster' : 'Devamını Göster' }}
      </button>
    </div>
  </section>
</template>

<style scoped>
.seo-text-block {
  background-color: var(--color-bg-subtle);
  color: #000000;
  padding: 40px 0;
  text-align: center;
}

.seo-text-block__inner {
  max-width: 820px;
}

.seo-text-block__title {
  font-family: var(--font-body);
  font-size: 16px;
  font-weight: 600;
  margin-bottom: var(--space-3);
}

.seo-text-block__body {
  margin: 0 auto var(--space-3);
  font-size: 13px;
  line-height: 1.7;
  color: var(--color-text-secondary);
}

.seo-text-block__body.is-clamped {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.seo-text-block__toggle {
  border: 0;
  background: transparent;
  font-size: 12px;
  font-weight: 600;
  text-decoration: underline;
  cursor: pointer;
  color: #000000;
}
</style>
