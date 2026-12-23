<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useFormValidation, validationRules } from '~/composables/useFormValidation'
import FormField from '../molecules/FormField.vue'
import AppInput from '../atoms/AppInput.vue'
import AppButton from '../atoms/AppButton.vue'
import AppCheckbox from '../atoms/AppCheckbox.vue'

/** Ödeme öncesi ilk ekran: solda üye girişi, sağda misafir bilgileri. */
interface Props {
  loading?: boolean
}

withDefaults(defineProps<Props>(), { loading: false })

const emit = defineEmits<{
  login: [payload: { email: string; password: string }]
  guest: [payload: { email: string; phone: string }]
}>()

const signin = reactive({ email: '', password: '' })
const guest = reactive({ email: '', phone: '' })
const consents = reactive({ privacy: false, mail: false, sms: false })
const consentError = ref('')
const showPassword = ref(false)
/** Küçük ekranda açık olan sekme. */
const tab = ref<'login' | 'guest'>('login')

const emailRules = [validationRules.required('E-posta zorunludur.'), validationRules.email()]
const signinForm = useFormValidation(signin, {
  email: emailRules,
  password: [validationRules.required('Şifre zorunludur.')]
})
const guestForm = useFormValidation(guest, {
  email: emailRules,
  phone: [validationRules.required('Telefon zorunludur.'), validationRules.phone()]
})
const signinErrors = signinForm.errors
const guestErrors = guestForm.errors

function handleLogin(): void {
  if (!signinForm.validateAll()) return
  emit('login', { email: signin.email.trim(), password: signin.password })
}

function handleGuest(): void {
  const valid = guestForm.validateAll()
  consentError.value = consents.privacy ? '' : 'Devam etmek için aydınlatma metnini onaylamalısınız.'
  if (!valid || !consents.privacy) return
  emit('guest', { email: guest.email.trim(), phone: guest.phone.trim() })
}
</script>

<template>
  <div class="container checkout-gate">
    <div class="checkout-gate__tabs">
      <button type="button" :aria-pressed="tab === 'login'" @click="tab = 'login'">Giriş Yap</button>
      <button type="button" :aria-pressed="tab === 'guest'" @click="tab = 'guest'">Misafir Olarak Ödeme</button>
    </div>

    <form class="checkout-gate__col" :class="{ 'is-hidden': tab !== 'login' }" novalidate aria-label="Üye girişi" @submit.prevent="handleLogin">
      <h1 class="checkout-gate__title">E-posta ile Giriş Yap</h1>
      <FormField label="E-posta Adresiniz" for-id="gate-email" :error="signinErrors.email">
        <AppInput id="gate-email" v-model="signin.email" type="email" :invalid="Boolean(signinErrors.email)" />
      </FormField>
      <div>
        <FormField label="Şifre" for-id="gate-password" :error="signinErrors.password">
          <AppInput
            id="gate-password"
            v-model="signin.password"
            :type="showPassword ? 'text' : 'password'"
            :invalid="Boolean(signinErrors.password)"
          />
        </FormField>
        <button type="button" class="checkout-gate__link" :aria-pressed="showPassword" @click="showPassword = !showPassword">
          {{ showPassword ? 'Şifreyi gizle' : 'Şifreyi göster' }}
        </button>
      </div>
      <NuxtLink to="/forgot-password" class="checkout-gate__link checkout-gate__forgot">Şifremi Unuttum</NuxtLink>
      <AppButton type="submit" variant="dark" size="lg" block :loading="loading" :disabled="loading">
        Giriş Yap
      </AppButton>
      <NuxtLink to="/register?redirect=/checkout" class="checkout-gate__register">Kayıt Ol</NuxtLink>
    </form>

    <form class="checkout-gate__col" :class="{ 'is-hidden': tab !== 'guest' }" novalidate aria-label="Misafir ödemesi" @submit.prevent="handleGuest">
      <h2 class="checkout-gate__title">Misafir Olarak Ödeme</h2>
      <FormField label="E-posta Adresiniz" for-id="gate-guest-email" :error="guestErrors.email">
        <AppInput id="gate-guest-email" v-model="guest.email" type="email" :invalid="Boolean(guestErrors.email)" />
      </FormField>
      <FormField label="Telefon Numarası" for-id="gate-guest-phone" :error="guestErrors.phone">
        <AppInput id="gate-guest-phone" v-model="guest.phone" type="tel" :invalid="Boolean(guestErrors.phone)" />
      </FormField>
      <AppButton type="submit" variant="dark" size="lg" block>Ödeme Adımına Devam Et</AppButton>
      <AppCheckbox v-model="consents.privacy" label="Kişisel verilerin korunmasına ilişkin açıklamayı okudum, kabul ediyorum." />
      <AppCheckbox v-model="consents.mail" label="Pazarlama amaçlı e-posta almak istiyorum." />
      <AppCheckbox v-model="consents.sms" label="Pazarlama amaçlı SMS almak istiyorum." />
      <p v-if="consentError" class="checkout-gate__error" role="alert">{{ consentError }}</p>
      <NuxtLink to="/privacy-policy" class="checkout-gate__link">Aydınlatma metni</NuxtLink>
    </form>
  </div>
</template>

<style scoped>
.checkout-gate {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-12);
  padding-top: var(--space-8);
  padding-bottom: var(--space-12);
}

@media (min-width: 900px) {
  .checkout-gate {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: start;
    gap: 126px;
  }
}

.checkout-gate__tabs {
  display: flex;
  justify-content: center;
  gap: var(--space-3);
  margin-bottom: calc(-1 * var(--space-8));
}

.checkout-gate__tabs button {
  padding: var(--space-4) var(--space-5);
  border: 1px solid var(--color-border);
  background: var(--color-bg-subtle);
  font-size: var(--text-base, 16px);
  font-weight: 300;
  cursor: pointer;
}

.checkout-gate__tabs button[aria-pressed='true'] {
  background: #ffffff;
}

@media (max-width: 899px) {
  .checkout-gate__col.is-hidden {
    display: none;
  }
}

@media (min-width: 900px) {
  .checkout-gate__tabs {
    display: none;
  }
}

.checkout-gate__col {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.checkout-gate__title {
  font-family: var(--font-body);
  font-size: var(--text-xl);
  font-weight: 300;
  margin-bottom: var(--space-2);
}

.checkout-gate__link {
  padding: 0;
  border: 0;
  background: transparent;
  font-size: var(--text-xs);
  text-decoration: underline;
  cursor: pointer;
}

.checkout-gate__forgot {
  align-self: flex-end;
}

.checkout-gate__register {
  display: block;
  padding: var(--space-4);
  background-color: var(--color-text-primary);
  color: var(--color-text-inverse);
  text-align: center;
  font-size: var(--text-xs);
  font-weight: 700;
  text-transform: uppercase;
}

.checkout-gate__error {
  margin: 0;
  font-size: var(--text-xs);
  color: var(--color-danger);
}
</style>
