<script setup lang="ts">
import { ref, watch } from 'vue'
import type { RouteLocationNormalizedLoaded } from 'vue-router'
import GlobalOverlays from '~/components/organisms/GlobalOverlays.vue'
import CartPrompts from '~/components/organisms/CartPrompts.vue'
import PromoOverlays from '~/components/organisms/PromoOverlays.vue'
import { useAuthStore } from '~/stores/auth'

const authStore = useAuthStore()
const route = useRoute()

/** Bir üyenin oturumu her sona erdiğinde artar. */
const endedSessions = ref(0)

watch(
  () => authStore.user?.uid,
  (uid, previous) => {
    if (!previous || uid === previous) return
    endedSessions.value += 1
    if (!uid && route.path.startsWith('/account')) {
      void navigateTo({ path: '/login', query: { redirect: route.fullPath } }, { replace: true })
    }
  }
)

// Anahtar değişince sayfa yeniden kurulur; adres, sipariş, yorum gibi sayfada tutulan
// üye verisi bir sonraki oturuma kalmaz, geciken yanıtlar da eski sayfada kalır.
const pageKey = (current: RouteLocationNormalizedLoaded): string => `${current.path}#${endedSessions.value}`
</script>

<template>
  <NuxtLayout>
    <NuxtPage :page-key="pageKey" />
  </NuxtLayout>
  <GlobalOverlays />
  <PromoOverlays />
  <CartPrompts />
</template>
