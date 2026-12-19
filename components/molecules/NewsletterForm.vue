<script setup lang="ts">
import { ref } from 'vue'
import AppInput from '../atoms/AppInput.vue'
import AppButton from '../atoms/AppButton.vue'

const email = ref('')
const error = ref('')

const emit = defineEmits<{
  subscribe: [email: string]
}>()

function onSubmit(): void {
  const trimmed = email.value.trim()
  if (!trimmed || !trimmed.includes('@')) {
    error.value = 'Lütfen geçerli bir e-posta adresi giriniz.'
    return
  }
  error.value = ''
  emit('subscribe', trimmed)
  email.value = ''
}
</script>

<template>
  <form class="newsletter-form" @submit.prevent="onSubmit">
    <div class="newsletter-form__row">
      <AppInput
        v-model="email"
        type="email"
        placeholder="E-posta adresiniz"
        aria-label="Bülten e-posta adresi"
        :invalid="Boolean(error)"
      />
      <AppButton type="submit" variant="dark" size="lg">Kayıt Ol</AppButton>
    </div>
    <p v-if="error" class="newsletter-form__error" role="alert">{{ error }}</p>
  </form>
</template>

<style scoped>
.newsletter-form__row {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

@media (min-width: 768px) {
  .newsletter-form__row {
    flex-direction: row;
    gap: 0;
  }

  .newsletter-form__row :deep(.app-input) {
    height: 50px;
    border-right: 0;
  }
}

.newsletter-form__error {
  margin: 6px 0 0;
  font-size: var(--text-xs);
  color: var(--color-danger);
}
</style>
