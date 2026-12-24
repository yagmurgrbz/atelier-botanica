<script setup lang="ts">
import { ref } from 'vue'
import { useAuth } from '~/composables/useAuth'
import ForgotPasswordForm from '~/components/organisms/ForgotPasswordForm.vue'

definePageMeta({
  layout: 'auth',
  middleware: ['guest']
})

useSeoMeta({
  title: 'Şifre Sıfırlama | Atelier Botanica',
  description: 'Atelier Botanica hesap şifrenizi sıfırlayın.',
  ogTitle: 'Şifre Sıfırlama | Atelier Botanica',
  ogDescription: 'Atelier Botanica hesap şifrenizi sıfırlayın.'
})

const { resetPassword, loading } = useAuth()
const sent = ref(false)

async function handleReset(email: string): Promise<void> {
  const ok = await resetPassword(email)
  if (ok) {
    sent.value = true
  }
}
</script>

<template>
  <ForgotPasswordForm :loading="loading" :sent="sent" @submit="handleReset" />
</template>
