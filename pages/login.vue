<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { useAuth } from '~/composables/useAuth'
import AuthForm from '~/components/organisms/AuthForm.vue'

definePageMeta({
  layout: 'auth',
  middleware: ['guest']
})

useSeoMeta({
  title: 'Giriş Yap | Atelier Botanica',
  description: 'Atelier Botanica hesabınıza giriş yapın.'
})

const route = useRoute()
const router = useRouter()
const { login, loading } = useAuth()

async function handleLogin(payload: { email: string; password: string }): Promise<void> {
  const ok = await login(payload.email, payload.password)
  if (ok) {
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/account'
    await router.push(redirect)
  }
}
</script>

<template>
  <AuthForm mode="login" :loading="loading" @submit="handleLogin" />
</template>
