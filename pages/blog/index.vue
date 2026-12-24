<script setup lang="ts">
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import { computed, ref } from 'vue'
import Breadcrumb from '~/components/molecules/Breadcrumb.vue'
import { BLOG_POSTS } from '~/utils/blogPosts'

definePageMeta({ layout: false })

useSeoMeta({
  title: 'Blog Atelier | Atelier Botanica',
  description: 'Koku ve bakım üzerine kısa rehber yazıları.',
  ogTitle: 'Blog Atelier | Atelier Botanica',
  ogDescription: 'Koku ve bakım üzerine kısa rehber yazıları.'
})
const search = ref('')
const topics = ['Tümü', 'Parfüm', 'Hediye']
const topic = ref('Tümü')
const posts = computed(() => {
  const q = search.value.trim().toLocaleLowerCase('tr')
  return BLOG_POSTS.filter((post) => {
    const text = `${post.title} ${post.description}`.toLocaleLowerCase('tr')
    return text.includes(q) && (topic.value === 'Tümü' || text.includes(topic.value.toLocaleLowerCase('tr')))
  })
})
const covers = ['perfume-1', 'gift-perfume']
</script>

<template>
  <DefaultPageShell>
    <div class="container blog-page">
      <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Blog' }]" />
      <header class="blog-page__header">
        <p>BLOG</p>
        <h1>İlham veren hikayeler</h1>
        <p class="blog-page__lead">Koku seçimi, bakım ritüelleri ve hediye fikirleri üzerine kısa rehberler.</p>
      </header>
      <div class="blog-page__tools">
        <input v-model="search" type="search" class="blog-page__search" placeholder="Blog içinde ara" aria-label="Blog içinde ara" />
        <button
          v-for="item in topics"
          :key="item"
          type="button"
          class="blog-page__pill"
          :class="{ 'is-active': topic === item }"
          :aria-pressed="topic === item"
          @click="topic = item"
        >
          {{ item }}
        </button>
      </div>
      <ul class="blog-list">
        <li v-for="(post, index) in posts" :key="post.slug">
          <NuxtLink :to="`/blog/${post.slug}`">
            <img :src="`/images/products/${covers[index % covers.length]}.jpg`" alt="" class="blog-list__image" />
            <h2 class="blog-list__title">{{ post.title }}</h2>
            <p>{{ post.description }}</p>
          </NuxtLink>
        </li>
      </ul>
      <p v-if="posts.length === 0">Aramanızla eşleşen yazı bulunamadı.</p>
    </div>
  </DefaultPageShell>
</template>

<style scoped>
.blog-page {
  padding-top: var(--space-6);
  padding-bottom: var(--space-12);
}

.blog-page__header {
  margin: var(--space-6) 0;
  text-align: center;
}

.blog-page__header p {
  margin: 0;
  font-family: var(--font-heading);
  font-size: var(--text-xl);
}

.blog-page__header .blog-page__lead {
  max-width: 760px;
  margin: var(--space-3) auto 0;
  font-family: var(--font-body);
  font-size: var(--text-sm);
}

.blog-page__tools {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-bottom: var(--space-6);
}

.blog-page__search {
  flex: 1;
  min-width: 220px;
  height: 40px;
  padding: 0 var(--space-3);
  border: 1px solid var(--color-border);
}

.blog-page__pill {
  height: 40px;
  padding: 0 var(--space-5);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-full);
  background: transparent;
  font-size: var(--text-xs);
  cursor: pointer;
}

.blog-page__pill.is-active {
  background-color: var(--color-btn-dark);
  color: var(--color-text-inverse);
}

.blog-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
  gap: var(--space-5);
  padding: 0;
  list-style: none;
}

.blog-list__image {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

.blog-list__title {
  margin: var(--space-3) 0 var(--space-2);
  font-size: var(--text-lg);
}
</style>
