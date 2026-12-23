<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import InfoArticle from '~/components/organisms/InfoArticle.vue'
import { findInfoPage } from '~/utils/infoPages'

definePageMeta({ layout: false })

const route = useRoute()
const page = computed(() => findInfoPage(String(route.params.slug ?? '')))

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Sayfa bulunamadı', fatal: true })
}

useSeoMeta({
  title: () => `${page.value?.title ?? 'Sayfa'} | Atelier Botanica`,
  description: () => page.value?.description ?? ''
})
</script>

<template>
  <DefaultPageShell>
    <InfoArticle v-if="page" :page="page" />
  </DefaultPageShell>
</template>
