<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuth } from '~/composables/useAuth'
import AuthForm from '~/components/organisms/AuthForm.vue'

definePageMeta({
  layout: 'auth',
  middleware: ['guest']
})

useSeoMeta({
  title: 'Üye Ol | Atelier Botanica',
  description: 'Yeni bir Atelier Botanica hesabı oluşturun.'
})

const router = useRouter()
const { register, loading } = useAuth()

async function handleRegister(payload: {
  displayName: string
  email: string
  password: string
}): Promise<void> {
  const ok = await register(payload.displayName, payload.email, payload.password)
  if (ok) {
    await router.push('/account')
  }
}
</script>

<template>
  <AuthForm mode="register" :loading="loading" @submit="handleRegister" />
</template>
