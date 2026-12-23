<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useFormValidation, validationRules } from '~/composables/useFormValidation'
import FormField from '../molecules/FormField.vue'
import AppInput from '../atoms/AppInput.vue'
import AppButton from '../atoms/AppButton.vue'
import AppCheckbox from '../atoms/AppCheckbox.vue'

/** Tek sayfada yan yana kayıt ve giriş formları. */
interface Props {
  loading?: boolean
  /** Küçük ekranda açık gelen sekme. */
  initialTab?: 'login' | 'register'
}

const props = withDefaults(defineProps<Props>(), { loading: false, initialTab: 'login' })
const tab = ref(props.initialTab)

const emit = defineEmits<{
  login: [payload: { email: string; password: string }]
  register: [payload: { displayName: string; email: string; password: string; phone: string }]
}>()

const signup = reactive({ firstName: '', lastName: '', email: '', phone: '', birthDate: '', gender: '', password: '' })
const consents = reactive({ membership: false, marketing: false, mail: false, sms: false })
const consentError = ref('')
const showSignupPassword = ref(false)

const signin = reactive({ email: '', password: '' })
const showSigninPassword = ref(false)

const emailRules = [validationRules.required('E-posta zorunludur.'), validationRules.email()]
const passwordRules = [
  validationRules.required('Şifre zorunludur.'),
  validationRules.minLength(6, 'Şifre en az 6 karakter olmalıdır.')
]

const signupForm = useFormValidation(signup, {
  firstName: [validationRules.required('Ad zorunludur.')],
  lastName: [validationRules.required('Soyad zorunludur.')],
  email: emailRules,
  phone: [validationRules.required('Telefon zorunludur.'), validationRules.minLength(10, 'En az 10 hane girin.')],
  password: passwordRules
})

const signinForm = useFormValidation(signin, { email: emailRules, password: passwordRules })
const signupErrors = signupForm.errors
const signinErrors = signinForm.errors

function handleRegister(): void {
  const valid = signupForm.validateAll()
  consentError.value = consents.membership ? '' : 'Üyelik sözleşmesini onaylamanız gerekir.'
  if (!valid || !consents.membership) return
  emit('register', {
    displayName: `${signup.firstName.trim()} ${signup.lastName.trim()}`,
    email: signup.email.trim(),
    password: signup.password,
    phone: signup.phone.trim().slice(0, 30)
  })
}

function handleLogin(): void {
  if (!signinForm.validateAll()) return
  emit('login', { email: signin.email.trim(), password: signin.password })
}
</script>

<template>
  <div class="container auth-panels">
    <div class="auth-panels__tabs">
      <button type="button" :aria-pressed="tab === 'login'" @click="tab = 'login'">Giriş Yap</button>
      <button type="button" :aria-pressed="tab === 'register'" @click="tab = 'register'">Kayıt Ol</button>
    </div>

    <form class="auth-panels__col" :class="{ 'is-hidden': tab !== 'register' }" novalidate aria-label="Kayıt formu" @submit.prevent="handleRegister">
      <h1 class="auth-panels__title">Kayıt Ol</h1>

      <div class="auth-panels__row">
        <FormField label="Ad" for-id="signup-first" :error="signupErrors.firstName" required>
          <AppInput id="signup-first" v-model="signup.firstName" :invalid="Boolean(signupErrors.firstName)" />
        </FormField>
        <FormField label="Soyad" for-id="signup-last" :error="signupErrors.lastName" required>
          <AppInput id="signup-last" v-model="signup.lastName" :invalid="Boolean(signupErrors.lastName)" />
        </FormField>
        <FormField label="E-posta Adresiniz" for-id="signup-email" :error="signupErrors.email" required>
          <AppInput id="signup-email" v-model="signup.email" type="email" :invalid="Boolean(signupErrors.email)" />
        </FormField>
        <FormField label="Telefon Numarası" for-id="signup-phone" :error="signupErrors.phone" required>
          <AppInput id="signup-phone" v-model="signup.phone" type="tel" :invalid="Boolean(signupErrors.phone)" />
        </FormField>
        <label class="auth-panels__label">
          Doğum Tarihiniz
          <input v-model="signup.birthDate" type="date" class="auth-panels__date" />
        </label>
        <fieldset class="auth-panels__gender">
          <legend>Cinsiyetiniz</legend>
          <label v-for="option in ['Kadın', 'Erkek']" :key="option">
            <input v-model="signup.gender" type="radio" name="gender" :value="option" />
            {{ option }}
          </label>
        </fieldset>
      </div>

      <div class="auth-panels__password">
        <FormField label="Şifre" for-id="signup-password" :error="signupErrors.password" required>
          <AppInput
            id="signup-password"
            v-model="signup.password"
            :type="showSignupPassword ? 'text' : 'password'"
            :invalid="Boolean(signupErrors.password)"
          />
        </FormField>
        <button type="button" class="auth-panels__reveal" :aria-pressed="showSignupPassword" @click="showSignupPassword = !showSignupPassword">
          {{ showSignupPassword ? 'Şifreyi gizle' : 'Şifreyi göster' }}
        </button>
      </div>

      <p class="auth-panels__note">Aşağıdakileri okudum ve kabul ediyorum:</p>
      <AppCheckbox v-model="consents.membership" label="Üyelik Sözleşmesi’ni okudum, onaylıyorum." />
      <AppCheckbox v-model="consents.marketing" label="Kişisel verilerimin size özel öneriler için kullanılmasına açık rıza veriyorum." />
      <AppCheckbox v-model="consents.mail" label="E-posta ile bilgilendirme almak istiyorum." />
      <AppCheckbox v-model="consents.sms" label="SMS ve çağrı ile bilgilendirme almak istiyorum." />
      <p v-if="consentError" class="auth-panels__error" role="alert">{{ consentError }}</p>
      <p class="auth-panels__note">
        <NuxtLink to="/terms">Üyelik koşulları</NuxtLink> ve
        <NuxtLink to="/privacy-policy">aydınlatma metni</NuxtLink>. Doğum tarihi, cinsiyet ve izin tercihleri bu ders
        projesinde kaydedilmez.
      </p>

      <AppButton type="submit" variant="dark" size="lg" class="auth-panels__submit" :loading="loading" :disabled="loading">
        Kayıt Ol
      </AppButton>
    </form>

    <form class="auth-panels__col" :class="{ 'is-hidden': tab !== 'login' }" novalidate aria-label="Giriş formu" @submit.prevent="handleLogin">
      <h2 class="auth-panels__title">E-posta ile Giriş Yap</h2>

      <FormField label="E-posta Adresiniz" for-id="signin-email" :error="signinErrors.email">
        <AppInput id="signin-email" v-model="signin.email" type="email" :invalid="Boolean(signinErrors.email)" />
      </FormField>
      <div class="auth-panels__password">
        <FormField label="Şifre" for-id="signin-password" :error="signinErrors.password">
          <AppInput
            id="signin-password"
            v-model="signin.password"
            :type="showSigninPassword ? 'text' : 'password'"
            :invalid="Boolean(signinErrors.password)"
          />
        </FormField>
        <button type="button" class="auth-panels__reveal" :aria-pressed="showSigninPassword" @click="showSigninPassword = !showSigninPassword">
          {{ showSigninPassword ? 'Şifreyi gizle' : 'Şifreyi göster' }}
        </button>
      </div>
      <NuxtLink to="/forgot-password" class="auth-panels__forgot">Şifremi Unuttum</NuxtLink>

      <AppButton type="submit" variant="dark" size="lg" block :loading="loading" :disabled="loading">
        Giriş Yap
      </AppButton>
    </form>
  </div>
</template>

<style scoped>
.auth-panels {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-12);
  padding-top: var(--space-8);
  padding-bottom: var(--space-12);
}

@media (min-width: 900px) {
  .auth-panels {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: start;
    gap: 126px;
  }
}

.auth-panels__tabs {
  display: flex;
  justify-content: center;
  gap: var(--space-3);
  margin-bottom: calc(-1 * var(--space-8));
}

.auth-panels__tabs button {
  padding: var(--space-4) var(--space-5);
  border: 1px solid var(--color-border);
  background: var(--color-bg-subtle);
  font-size: var(--text-lg);
  font-weight: 300;
  cursor: pointer;
}

.auth-panels__tabs button[aria-pressed='true'] {
  background: #ffffff;
}

@media (max-width: 899px) {
  .auth-panels__col.is-hidden {
    display: none;
  }
}

@media (min-width: 900px) {
  .auth-panels__tabs {
    display: none;
  }
}

.auth-panels__col {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.auth-panels__title {
  font-family: var(--font-body);
  font-size: var(--text-xl);
  font-weight: 300;
  margin-bottom: var(--space-2);
}

.auth-panels__row {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-4);
}

@media (min-width: 560px) {
  .auth-panels__row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.auth-panels__label,
.auth-panels__gender legend {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: var(--text-sm);
}

.auth-panels__date {
  height: 44px;
  padding: 0 var(--space-3);
  border: 1px solid var(--color-border-strong);
}

.auth-panels__gender {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-2);
  margin: 0;
  padding: 0;
  border: 0;
}

.auth-panels__gender label {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 44px;
  border: 1px solid var(--color-border-strong);
  font-size: var(--text-sm);
}

.auth-panels__reveal {
  margin-top: 4px;
  padding: 0;
  border: 0;
  background: transparent;
  font-size: var(--text-xs);
  text-decoration: underline;
  cursor: pointer;
}

.auth-panels__note {
  margin: 0;
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}

.auth-panels__note a {
  text-decoration: underline;
}

.auth-panels__error {
  margin: 0;
  font-size: var(--text-xs);
  color: var(--color-danger);
}

.auth-panels__submit {
  align-self: flex-start;
  min-width: 190px;
}

.auth-panels__forgot {
  align-self: flex-end;
  font-size: var(--text-xs);
  text-decoration: underline;
}
</style>
