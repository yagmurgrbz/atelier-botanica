<script setup lang="ts">
import { reactive, ref } from 'vue'
import type { GuestShippingAddress } from '~/types'
import AppButton from '../atoms/AppButton.vue'
import AppCheckbox from '../atoms/AppCheckbox.vue'
import AppInput from '../atoms/AppInput.vue'
import AppTextarea from '../atoms/AppTextarea.vue'
import FormField from '../molecules/FormField.vue'

export interface GuestCheckoutPayload {
  email: string
  phone: string
  address: GuestShippingAddress
}

const emit = defineEmits<{
  submit: [payload: GuestCheckoutPayload]
  openLogin: []
  backToCart: []
}>()

const form = reactive({
  email: '',
  phone: '',
  fullName: '',
  city: '',
  district: '',
  postalCode: '',
  addressLine: ''
})

const kvkkAccepted = ref(false)
const errors = reactive<Record<string, string>>({})

function isValidTurkishPhone(raw: string): boolean {
  const digits = raw.replace(/[\s\-()+]/g, '')
  return /^(\+?90|0)?5\d{9}$/.test(digits) || /^\d{10,13}$/.test(digits)
}

function handleSubmit(): void {
  const email = form.email.trim()
  const phone = form.phone.trim()
  const fullName = form.fullName.trim()
  const city = form.city.trim()
  const district = form.district.trim()
  const postalCode = form.postalCode.trim()
  const addressLine = form.addressLine.trim()

  errors.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ? ''
    : 'Geçerli bir e-posta adresi girin.'
  errors.phone = isValidTurkishPhone(phone)
    ? ''
    : 'Geçerli bir telefon numarası girin (ör. 05XX XXX XX XX).'
  errors.fullName = fullName.length >= 2 ? '' : 'Ad soyad en az 2 karakter olmalıdır.'
  errors.city = city ? '' : 'İl zorunludur.'
  errors.district = district ? '' : 'İlçe zorunludur.'
  errors.postalCode =
    !postalCode || /^\d{5}$/.test(postalCode) ? '' : 'Posta kodu 5 haneli olmalıdır.'
  errors.addressLine = addressLine.length >= 10 ? '' : 'Açık adres en az 10 karakter olmalıdır.'
  errors.kvkk = kvkkAccepted.value ? '' : 'Devam etmek için aydınlatma metnini onaylamalısınız.'

  if (
    errors.email ||
    errors.phone ||
    errors.fullName ||
    errors.city ||
    errors.district ||
    errors.postalCode ||
    errors.addressLine ||
    errors.kvkk
  ) {
    return
  }

  emit('submit', {
    email,
    phone,
    address: {
      fullName,
      phone,
      city,
      district,
      postalCode,
      addressLine
    }
  })
}
</script>

<template>
  <div class="guest-checkout">
    <div class="guest-checkout__gate">
      <div>
        <h2 class="guest-checkout__gate-title">Üyeliğiniz var mı?</h2>
        <p class="guest-checkout__gate-desc">
          Kayıtlı adresleriniz ve sipariş takibi için giriş yapabilir veya üye olmadan devam edebilirsiniz.
        </p>
      </div>
      <AppButton variant="outline" size="sm" @click="emit('openLogin')">
        Üye Girişi Yap
      </AppButton>
    </div>

    <form class="guest-checkout__form" novalidate @submit.prevent="handleSubmit">
      <h2 class="guest-checkout__title">Misafir Olarak Devam Et</h2>

      <div class="guest-checkout__row">
        <FormField label="E-Posta Adresi" for-id="guest-email" :error="errors.email" required>
          <AppInput
            id="guest-email"
            v-model="form.email"
            type="email"
            placeholder="ornek@eposta.com"
            :invalid="Boolean(errors.email)"
          />
        </FormField>
        <FormField label="Telefon Numarası" for-id="guest-phone" :error="errors.phone" required>
          <AppInput
            id="guest-phone"
            v-model="form.phone"
            type="tel"
            placeholder="05XX XXX XX XX"
            :invalid="Boolean(errors.phone)"
          />
        </FormField>
      </div>

      <FormField label="Ad Soyad" for-id="guest-name" :error="errors.fullName" required>
        <AppInput
          id="guest-name"
          v-model="form.fullName"
          placeholder="Adınız Soyadınız"
          :invalid="Boolean(errors.fullName)"
        />
      </FormField>

      <div class="guest-checkout__row">
        <FormField label="İl" for-id="guest-city" :error="errors.city" required>
          <AppInput
            id="guest-city"
            v-model="form.city"
            placeholder="İstanbul"
            :invalid="Boolean(errors.city)"
          />
        </FormField>
        <FormField label="İlçe" for-id="guest-district" :error="errors.district" required>
          <AppInput
            id="guest-district"
            v-model="form.district"
            placeholder="Beşiktaş"
            :invalid="Boolean(errors.district)"
          />
        </FormField>
      </div>

      <FormField label="Posta Kodu (İsteğe Bağlı)" for-id="guest-postal" :error="errors.postalCode">
        <AppInput
          id="guest-postal"
          v-model="form.postalCode"
          placeholder="34353"
          :invalid="Boolean(errors.postalCode)"
        />
      </FormField>

      <FormField label="Açık Adres" for-id="guest-address" :error="errors.addressLine" required>
        <AppTextarea
          id="guest-address"
          v-model="form.addressLine"
          :rows="3"
          placeholder="Mahalle, sokak, bina ve daire no..."
          :invalid="Boolean(errors.addressLine)"
        />
      </FormField>

      <div class="guest-checkout__kvkk">
        <AppCheckbox
          v-model="kvkkAccepted"
          label="Kişisel verilerin korunması ve aydınlatma metnini okudum, onaylıyorum."
        />
        <p v-if="errors.kvkk" class="guest-checkout__err">{{ errors.kvkk }}</p>
      </div>

      <div class="guest-checkout__nav">
        <AppButton type="button" variant="outline" @click="emit('backToCart')">
          Sepete Dön
        </AppButton>
        <AppButton type="submit" variant="dark">Kargo Adımına Geç</AppButton>
      </div>
    </form>
  </div>
</template>

<style scoped>
.guest-checkout {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

.guest-checkout__gate {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-3);
  padding: var(--space-4);
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-subtle);
}

.guest-checkout__gate-title {
  font-size: var(--text-lg);
  margin: 0 0 4px;
}

.guest-checkout__gate-desc {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  margin: 0;
}

.guest-checkout__form {
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
  padding: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.guest-checkout__title {
  font-size: var(--text-xl);
  margin: 0 0 var(--space-2);
}

.guest-checkout__row {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-3);
}

@media (min-width: 560px) {
  .guest-checkout__row {
    grid-template-columns: 1fr 1fr;
  }
}

.guest-checkout__kvkk {
  margin-top: var(--space-2);
}

.guest-checkout__err {
  font-size: var(--text-xs);
  color: var(--color-danger);
  margin: 4px 0 0;
}

.guest-checkout__nav {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-3);
}
</style>
