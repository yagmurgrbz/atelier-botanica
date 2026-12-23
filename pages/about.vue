<script setup lang="ts">
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import LandingBlocks from '~/components/organisms/LandingBlocks.vue'
import { LANDING_PAGES } from '~/utils/landingPages'

definePageMeta({
  layout: false
})

const title = 'Hakkımızda | Atelier Botanica'
const description =
  '1895 eczacılık mirasından ilham alan Atelier Botanica’nın hikayesi, formülasyon felsefesi ve sürdürülebilirlik yaklaşımı.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
  ogImage: '/images/banners/hero-1.jpg'
})

const blocks = LANDING_PAGES.hikayemiz?.blocks ?? []
</script>

<template>
  <DefaultPageShell>
    <LandingBlocks title="Hikayemiz" :blocks="blocks" />
  </DefaultPageShell>
</template>
