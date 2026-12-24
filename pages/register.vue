<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { useAuth } from '~/composables/useAuth'
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import AuthPanels from '~/components/organisms/AuthPanels.vue'

definePageMeta({
  layout: false,
  middleware: ['guest']
})

useSeoMeta({
  title: 'Üye Ol | Atelier Botanica',
  description: 'Yeni bir Atelier Botanica hesabı oluşturun.',
  ogTitle: 'Üye Ol | Atelier Botanica',
  ogDescription: 'Yeni bir Atelier Botanica hesabı oluşturun.'
})

const route = useRoute()
const router = useRouter()
const { login, register, loading } = useAuth()

const target = () => (typeof route.query.redirect === 'string' ? route.query.redirect : '/account')

async function handleLogin(payload: { email: string; password: string }): Promise<void> {
  if (await login(payload.email, payload.password)) await router.push(target())
}

async function handleRegister(payload: {
  displayName: string
  email: string
  password: string
  phone: string
}): Promise<void> {
  if (await register(payload.displayName, payload.email, payload.password, payload.phone)) {
    await router.push(target())
  }
}
</script>

<template>
  <DefaultPageShell>
    <AuthPanels initial-tab="register" :loading="loading" @login="handleLogin" @register="handleRegister" />
  </DefaultPageShell>
</template>
