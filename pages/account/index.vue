<script setup lang="ts">
import { useAuth } from '~/composables/useAuth'
import AccountPageShell from '~/components/organisms/AccountPageShell.vue'
import ProfileForm from '~/components/organisms/ProfileForm.vue'

definePageMeta({
  layout: false,
  middleware: ['auth']
})

useSeoMeta({
  title: 'Profilim | Atelier Botanica',
  description: 'Hesap ve profil bilgilerinizi yönetin.'
})

const { user, loading, updateUserProfile } = useAuth()
</script>

<template>
  <AccountPageShell>
    <ProfileForm
      v-if="user"
      :user="user"
      :loading="loading"
      @save="updateUserProfile($event)"
    />
  </AccountPageShell>
</template>
