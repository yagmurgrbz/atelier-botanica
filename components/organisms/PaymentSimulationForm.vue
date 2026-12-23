<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useFormValidation, validationRules } from '~/composables/useFormValidation'
import FormField from '../molecules/FormField.vue'
import AppInput from '../atoms/AppInput.vue'
import AppCheckbox from '../atoms/AppCheckbox.vue'
import AppButton from '../atoms/AppButton.vue'

interface Props {
  submitting?: boolean
}

withDefaults(defineProps<Props>(), {
  submitting: false
})

const emit = defineEmits<{
  back: []
  confirmOrder: [payload: { paymentLabel: string; note: string }]
}>()

const form = reactive({
  holderName: '',
  orderNote: ''
})

const method = ref<'simulated_card' | 'simulated_transfer'>('simulated_card')
const acceptedTerms = ref(false)
const termsError = ref('')

const { errors, validateAll } = useFormValidation(form, {
  holderName: [
    validationRules.required('Ödeme sahibi adı zorunludur.'),
    validationRules.minLength(3, 'En az 3 karakter girin.')
  ]
})

function handleSubmit(): void {
  const validFields = validateAll()
  termsError.value = acceptedTerms.value ? '' : 'Simülasyon koşullarını onaylamalısınız.'
  if (!validFields || !acceptedTerms.value) return

  emit('confirmOrder', {
    paymentLabel:
      method.value === 'simulated_card'
        ? 'Simüle Edilmiş Kart Ödemesi'
        : 'Simüle Edilmiş Havale / EFT',
    note: form.orderNote.trim()
  })
}
</script>

<template>
  <form class="pay-sim" novalidate @submit.prevent="handleSubmit">
    <div class="pay-sim__notice" role="note">
      <strong>Eğitim Amaçlı Ödeme Simülasyonu:</strong> Bu adımda gerçek kredi kartı numarası,
      son kullanma tarihi veya CVV bilgisi istenmez ve saklanmaz.
    </div>

    <div class="pay-sim__methods">
      <label class="pay-sim__method" :class="{ 'is-active': method === 'simulated_card' }">
        <input v-model="method" type="radio" value="simulated_card" />
        <span>Simüle Edilmiş Kart ile Öde</span>
      </label>
      <label class="pay-sim__method" :class="{ 'is-active': method === 'simulated_transfer' }">
        <input v-model="method" type="radio" value="simulated_transfer" />
        <span>Simüle Edilmiş Havale / EFT</span>
      </label>
    </div>

    <FormField
      label="Sipariş / Fatura Sahibi Adı"
      for-id="pay-holder-name"
      :error="errors.holderName"
      required
    >
      <AppInput
        id="pay-holder-name"
        v-model="form.holderName"
        placeholder="Ad Soyad"
        :invalid="Boolean(errors.holderName)"
      />
    </FormField>

    <FormField label="Sipariş Notu (İsteğe Bağlı)" for-id="pay-order-note">
      <AppInput
        id="pay-order-note"
        v-model="form.orderNote"
        placeholder="Hediye paketi veya teslimat notu"
      />
    </FormField>

    <div class="pay-sim__terms">
      <AppCheckbox
        v-model="acceptedTerms"
        label="Bunun eğitim amaçlı bir sipariş simülasyonu olduğunu onaylıyorum."
      />
      <p v-if="termsError" class="pay-sim__error">{{ termsError }}</p>
    </div>

    <div class="pay-sim__actions">
      <AppButton type="button" variant="outline" :disabled="submitting" @click="emit('back')">
        Geri Dön
      </AppButton>
      <AppButton type="submit" variant="dark" size="lg" :loading="submitting" :disabled="submitting">
        {{ submitting ? 'Sipariş Oluşturuluyor...' : 'Siparişi Tamamla (Simülasyon)' }}
      </AppButton>
    </div>
  </form>
</template>

<style scoped>
.pay-sim {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  padding: var(--space-6);
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
}

.pay-sim__notice {
  padding: var(--space-3);
  border: 1px solid var(--color-border-strong);
  background-color: var(--color-bg-subtle);
  font-size: var(--text-xs);
  color: var(--color-text-primary);
  line-height: 1.5;
}

.pay-sim__methods {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-3);
}

@media (min-width: 768px) {
  .pay-sim__methods {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.pay-sim__method {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-3);
  border: 1px solid var(--color-border);
  font-size: var(--text-sm);
  cursor: pointer;
}

.pay-sim__method.is-active {
  border-color: var(--color-text-primary);
  background-color: var(--color-bg-subtle);
}

.pay-sim__error {
  margin-top: var(--space-1);
  font-size: var(--text-xs);
  color: var(--color-danger);
}

.pay-sim__actions {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-2);
}
</style>
