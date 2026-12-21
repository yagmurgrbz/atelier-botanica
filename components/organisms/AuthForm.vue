<script setup lang="ts">
import { reactive } from 'vue'
import { useFormValidation, validationRules } from '~/composables/useFormValidation'
import FormField from '../molecules/FormField.vue'
import AppInput from '../atoms/AppInput.vue'
import AppButton from '../atoms/AppButton.vue'

interface Props {
  mode: 'login' | 'register'
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false
})

const emit = defineEmits<{
  submit: [payload: { displayName: string; email: string; password: string }]
}>()

const form = reactive({
  displayName: '',
  email: '',
  password: ''
})

const { errors, validateAll } = useFormValidation(form, {
  displayName:
    props.mode === 'register'
      ? [
          validationRules.required('Ad soyad zorunludur.'),
          validationRules.minLength(2, 'En az 2 karakter girin.')
        ]
      : [],
  email: [validationRules.required('E-posta zorunludur.'), validationRules.email()],
  password: [
    validationRules.required('Şifre zorunludur.'),
    validationRules.minLength(6, 'Şifre en az 6 karakter olmalıdır.')
  ]
})

function handleSubmit(): void {
  if (!validateAll()) return
  emit('submit', {
    displayName: form.displayName.trim(),
    email: form.email.trim(),
    password: form.password
  })
}
</script>

<template>
  <form class="auth-form" novalidate @submit.prevent="handleSubmit">
    <h1 class="auth-form__title">{{ mode === 'login' ? 'Giriş Yap' : 'Üye Ol' }}</h1>
    <p class="auth-form__subtitle">
      {{
        mode === 'login'
          ? 'Siparişlerinizi, adreslerinizi ve favorilerinizi yönetin.'
          : 'Yeni bir Atelier Botanica hesabı oluşturun.'
      }}
    </p>

    <FormField
      v-if="mode === 'register'"
      label="Ad Soyad"
      for-id="auth-display-name"
      :error="errors.displayName"
      required
    >
      <AppInput
        id="auth-display-name"
        v-model="form.displayName"
        placeholder="Adınız ve soyadınız"
        :invalid="Boolean(errors.displayName)"
      />
    </FormField>

    <FormField label="E-Posta" for-id="auth-email" :error="errors.email" required>
      <AppInput
        id="auth-email"
        v-model="form.email"
        type="email"
        placeholder="ornek@eposta.com"
        :invalid="Boolean(errors.email)"
      />
    </FormField>

    <FormField label="Şifre" for-id="auth-password" :error="errors.password" required>
      <AppInput
        id="auth-password"
        v-model="form.password"
        type="password"
        placeholder="••••••"
        :invalid="Boolean(errors.password)"
      />
    </FormField>

    <AppButton type="submit" variant="dark" size="lg" block :loading="loading" :disabled="loading">
      {{ mode === 'login' ? 'Giriş Yap' : 'Kayıt Ol' }}
    </AppButton>

    <div class="auth-form__links">
      <NuxtLink v-if="mode === 'login'" to="/forgot-password">Şifremi Unuttum</NuxtLink>
      <NuxtLink v-if="mode === 'login'" to="/register">Hesabınız yok mu? Üye Olun</NuxtLink>
      <NuxtLink v-else to="/login">Zaten hesabınız var mı? Giriş Yapın</NuxtLink>
    </div>
  </form>
</template>

<style scoped>
.auth-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.auth-form__title {
  font-size: var(--text-2xl);
  color: var(--color-text-primary);
}

.auth-form__subtitle {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}

.auth-form__links {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-2);
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  text-decoration: underline;
}
</style>
