<script setup lang="ts">
import { reactive, watch } from 'vue'
import type { UserProfile } from '~/types'
import { useFormValidation, validationRules } from '~/composables/useFormValidation'
import FormField from '../molecules/FormField.vue'
import AppInput from '../atoms/AppInput.vue'
import AppButton from '../atoms/AppButton.vue'

interface Props {
  user: UserProfile
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false
})

const emit = defineEmits<{
  save: [payload: { displayName: string; phone: string }]
}>()

const form = reactive({
  displayName: props.user.displayName,
  phone: props.user.phone ?? ''
})

watch(
  () => props.user,
  (next) => {
    form.displayName = next.displayName
    form.phone = next.phone ?? ''
  }
)

const { errors, validateAll } = useFormValidation(form, {
  displayName: [
    validationRules.required('Ad soyad zorunludur.'),
    validationRules.minLength(2, 'En az 2 karakter girin.')
  ]
})

function handleSubmit(): void {
  if (!validateAll()) return
  emit('save', {
    displayName: form.displayName.trim(),
    phone: form.phone.trim()
  })
}
</script>

<template>
  <form class="profile-form" novalidate @submit.prevent="handleSubmit">
    <h1 class="profile-form__title">Profil Bilgilerim</h1>

    <FormField label="E-Posta" for-id="profile-email">
      <AppInput id="profile-email" :model-value="user.email" disabled />
    </FormField>

    <FormField label="Ad Soyad" for-id="profile-name" :error="errors.displayName" required>
      <AppInput
        id="profile-name"
        v-model="form.displayName"
        :invalid="Boolean(errors.displayName)"
      />
    </FormField>

    <FormField label="Telefon (İsteğe Bağlı)" for-id="profile-phone">
      <AppInput id="profile-phone" v-model="form.phone" placeholder="05XX XXX XX XX" />
    </FormField>

    <div>
      <AppButton type="submit" variant="dark" :loading="loading" :disabled="loading">
        Bilgileri Güncelle
      </AppButton>
    </div>
  </form>
</template>

<style scoped>
.profile-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  max-width: 520px;
}

.profile-form__title {
  font-size: var(--text-2xl);
  color: var(--color-text-primary);
}
</style>
