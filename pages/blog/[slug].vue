<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import Breadcrumb from '~/components/molecules/Breadcrumb.vue'
import { findBlogPost } from '~/utils/blogPosts'

definePageMeta({ layout: false })

const route = useRoute()
const page = computed(() => findBlogPost(String(route.params.slug ?? '')))

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Sayfa bulunamadı', fatal: true })
}

useSeoMeta({
  title: () => `${page.value?.title ?? 'Sayfa'} | Atelier Botanica`,
  description: () => page.value?.description ?? '',
  ogTitle: () => `${page.value?.title ?? 'Sayfa'} | Atelier Botanica`,
  ogDescription: () => page.value?.description ?? ''
})
</script>

<template>
  <DefaultPageShell>
    <div v-if="page" class="container blog-post">
      <Breadcrumb
        :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Blog', to: '/blog' }, { label: page.title }]"
      />
      <div class="blog-post__grid">
        <article>
          <header class="blog-post__header">
            <p>BLOG</p>
            <p class="blog-post__motto">İlham veren hikayeler</p>
            <h1>{{ page.title }}</h1>
            <p>{{ page.description }}</p>
          </header>
          <img src="/images/banners/hero-2.jpg" alt="" class="blog-post__image" />
          <section v-for="(section, index) in page.sections" :id="`bolum-${index}`" :key="section.heading">
            <h2>{{ section.heading }}</h2>
            <p>{{ section.body }}</p>
          </section>
          <NuxtLink v-if="page.cta" :to="page.cta.to" class="blog-post__cta">{{ page.cta.label }} →</NuxtLink>
        </article>
        <nav class="blog-post__toc" aria-label="İçindekiler">
          <p>İÇİNDEKİLER</p>
          <ul>
            <li v-for="(section, index) in page.sections" :key="section.heading">
              <a :href="`#bolum-${index}`">{{ section.heading }}</a>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </DefaultPageShell>
</template>

<style scoped>
.blog-post {
  padding-top: var(--space-6);
  padding-bottom: var(--space-12);
}

.blog-post__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-10);
  margin-top: var(--space-5);
}

@media (min-width: 1024px) {
  .blog-post__grid {
    grid-template-columns: minmax(0, 3fr) minmax(0, 1fr);
  }
}

.blog-post__header {
  text-align: center;
  margin-bottom: var(--space-6);
}

.blog-post__motto {
  font-family: var(--font-heading);
  font-size: var(--text-2xl);
}

.blog-post__image {
  width: 100%;
  max-width: 720px;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  margin: 0 auto var(--space-6);
  display: block;
}

.blog-post section {
  margin-bottom: var(--space-6);
  scroll-margin-top: 200px;
}

.blog-post h2 {
  font-size: var(--text-lg);
  margin-bottom: var(--space-2);
}

.blog-post__cta {
  text-decoration: underline;
}

.blog-post__toc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}

.blog-post__toc ul {
  padding: 0;
  list-style: none;
}

.blog-post__toc li {
  padding: var(--space-2) 0;
  border-bottom: 1px solid var(--color-border);
}
</style>
