<script setup lang="ts">
import GlobalOverlays from '~/components/organisms/GlobalOverlays.vue'
import CartPrompts from '~/components/organisms/CartPrompts.vue'
import PromoOverlays from '~/components/organisms/PromoOverlays.vue'
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <GlobalOverlays />
  <PromoOverlays />
  <CartPrompts />
</template>
