<script setup lang="ts">
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import CollectionHero from '~/components/organisms/CollectionHero.vue'
import { BLOG_POSTS } from '~/utils/blogPosts'

definePageMeta({ layout: false })

useSeoMeta({
  title: 'Blog Atelier | Atelier Botanica',
  description: 'Koku ve bakım üzerine kısa rehber yazıları.'
})
</script>

<template>
  <DefaultPageShell>
    <CollectionHero eyebrow="Rehber" title="Blog Atelier" description="Koku ve bakım üzerine kısa rehber yazıları." />
    <ul class="container blog-list">
      <li v-for="post in BLOG_POSTS" :key="post.slug" class="blog-list__item">
        <NuxtLink :to="`/blog/${post.slug}`">
          <h2 class="blog-list__title">{{ post.title }}</h2>
          <p>{{ post.description }}</p>
        </NuxtLink>
      </li>
    </ul>
  </DefaultPageShell>
</template>

<style scoped>
.blog-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: var(--space-4);
  padding-top: var(--space-8);
  padding-bottom: var(--space-12);
  list-style: none;
}

.blog-list__item {
  border: 1px solid var(--color-border);
  padding: var(--space-6);
}

.blog-list__title {
  font-size: var(--text-xl);
  margin-bottom: var(--space-3);
}
</style>
