<script setup lang="ts">
import { reactive } from 'vue'
import { useFormValidation, validationRules } from '~/composables/useFormValidation'
import FormField from '../molecules/FormField.vue'
import AppInput from '../atoms/AppInput.vue'
import AppButton from '../atoms/AppButton.vue'

interface Props {
  loading?: boolean
  sent?: boolean
}

withDefaults(defineProps<Props>(), {
  loading: false,
  sent: false
})

const emit = defineEmits<{
  submit: [email: string]
}>()

const form = reactive({
  email: ''
})

const { errors, validateAll } = useFormValidation(form, {
  email: [validationRules.required('E-posta zorunludur.'), validationRules.email()]
})

function handleSubmit(): void {
  if (!validateAll()) return
  emit('submit', form.email.trim())
}
</script>

<template>
  <form class="forgot-form" novalidate @submit.prevent="handleSubmit">
    <h1 class="forgot-form__title">Şifre Sıfırlama</h1>
    <p class="forgot-form__subtitle">
      Hesabınıza kayıtlı e-posta adresinizi girin, sıfırlama bağlantısı gönderelim.
    </p>

    <p v-if="sent" class="forgot-form__sent" role="status">
      Sıfırlama bağlantısı e-posta adresinize gönderildi.
    </p>

    <FormField label="E-Posta" for-id="forgot-email" :error="errors.email" required>
      <AppInput
        id="forgot-email"
        v-model="form.email"
        type="email"
        placeholder="ornek@eposta.com"
        :invalid="Boolean(errors.email)"
      />
    </FormField>

    <AppButton type="submit" variant="dark" size="lg" block :loading="loading" :disabled="loading">
      Sıfırlama Bağlantısı Gönder
    </AppButton>

    <NuxtLink to="/login" class="forgot-form__back">Giriş Sayfasına Dön</NuxtLink>
  </form>
</template>

<style scoped>
.forgot-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.forgot-form__title {
  font-size: var(--text-2xl);
  color: var(--color-text-primary);
}

.forgot-form__subtitle {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}

.forgot-form__sent {
  padding: var(--space-3);
  border: 1px solid var(--color-success);
  color: var(--color-success);
  font-size: var(--text-sm);
}

.forgot-form__back {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  text-decoration: underline;
}
</style>
