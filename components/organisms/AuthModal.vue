<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import AppButton from '../atoms/AppButton.vue'
import AppIcon from '../atoms/AppIcon.vue'
import AppInput from '../atoms/AppInput.vue'
import FormField from '../molecules/FormField.vue'

interface Props {
  isOpen: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  close: []
  submit: [payload: { email: string; password: string }]
}>()

const email = ref('')
const password = ref('')
const emailError = ref('')
const passwordError = ref('')

function handleSubmit(): void {
  emailError.value = !email.value.includes('@') ? 'Geçerli bir e-posta giriniz.' : ''
  passwordError.value = password.value.length < 6 ? 'Şifre en az 6 karakter olmalıdır.' : ''

  if (emailError.value || passwordError.value) return
  emit('submit', { email: email.value.trim(), password: password.value })
}

function onKeyDown(e: KeyboardEvent): void {
  if (props.isOpen && e.key === 'Escape') {
    emit('close')
  }
}

onMounted(() => window.addEventListener('keydown', onKeyDown))
onUnmounted(() => window.removeEventListener('keydown', onKeyDown))
</script>

<template>
  <Teleport to="body">
    <div v-if="isOpen" class="modal-backdrop" @click.self="emit('close')">
      <div class="auth-modal" role="dialog" aria-modal="true" aria-label="Giriş Yap">
        <button type="button" class="auth-modal__close" aria-label="Pencereyi kapat" @click="emit('close')">
          <AppIcon name="close" :size="20" />
        </button>
        <h2 class="auth-modal__title">Giriş Yap</h2>
        <p class="auth-modal__subtitle">Siparişlerinizi ve favorilerinizi yönetin.</p>

        <form @submit.prevent="handleSubmit">
          <FormField label="E-Posta" for-id="auth-modal-email" :error="emailError" required>
            <AppInput id="auth-modal-email" v-model="email" type="email" placeholder="ornek@eposta.com" :invalid="Boolean(emailError)" />
          </FormField>

          <FormField label="Şifre" for-id="auth-modal-password" :error="passwordError" required>
            <AppInput id="auth-modal-password" v-model="password" type="password" placeholder="••••••" :invalid="Boolean(passwordError)" />
          </FormField>

          <AppButton type="submit" variant="dark" size="lg" block>Giriş Yap</AppButton>
        </form>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: var(--z-modal);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
}

.auth-modal {
  position: relative;
  width: 100%;
  max-width: 420px;
  background-color: var(--color-bg-surface);
  padding: var(--space-8) var(--space-6);
}

.auth-modal__close {
  position: absolute;
  top: 14px;
  right: 14px;
  border: 0;
  background: transparent;
  cursor: pointer;
}

.auth-modal__title {
  font-size: var(--text-2xl);
  margin-bottom: var(--space-1);
}

.auth-modal__subtitle {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin: 0 0 var(--space-6);
}
</style>
