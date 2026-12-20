<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useFormValidation, validationRules } from '~/composables/useFormValidation'
import { useToast } from '~/composables/useToast'
import FormField from '../molecules/FormField.vue'
import AppInput from '../atoms/AppInput.vue'
import AppTextarea from '../atoms/AppTextarea.vue'
import AppButton from '../atoms/AppButton.vue'

const { showToast } = useToast()

const form = reactive({
  fullName: '',
  email: '',
  subject: '',
  message: ''
})

const { errors, validateAll, clearErrors } = useFormValidation(form, {
  fullName: [validationRules.required('Ad soyad zorunludur.')],
  email: [validationRules.required('E-posta zorunludur.'), validationRules.email()],
  subject: [validationRules.required('Konu zorunludur.')],
  message: [
    validationRules.required('Mesajınız zorunludur.'),
    validationRules.minLength(10, 'Mesajınız en az 10 karakter olmalıdır.')
  ]
})

const submitted = ref(false)

function handleSubmit(): void {
  if (!validateAll()) return
  submitted.value = true
  showToast('Mesajınız alındı. En kısa sürede size dönüş yapacağız.', 'success')
  form.fullName = ''
  form.email = ''
  form.subject = ''
  form.message = ''
  clearErrors()
}
</script>

<template>
  <section class="contact-sec" aria-label="İletişim Formu">
    <div class="contact-sec__info">
      <h2 class="contact-sec__title">Bize Ulaşın</h2>
      <p class="contact-sec__desc">
        Siparişleriniz, mağaza deneyimlerimiz veya kurumsal hediye talepleriniz için bizimle iletişime geçebilirsiniz.
      </p>
      <ul class="contact-sec__details">
        <li><strong>Müşteri Hizmetleri:</strong> 0850 000 18 95</li>
        <li><strong>E-Posta:</strong> destek@atelierbotanica.example</li>
        <li><strong>Çalışma Saatleri:</strong> Hafta içi 09:00 – 18:00</li>
      </ul>
    </div>

    <form class="contact-sec__form" novalidate @submit.prevent="handleSubmit">
      <p v-if="submitted" class="contact-sec__success" role="status">
        Talebiniz başarıyla kaydedildi.
      </p>

      <FormField label="Ad Soyad" for-id="contact-name" :error="errors.fullName" required>
        <AppInput
          id="contact-name"
          v-model="form.fullName"
          placeholder="Adınız ve soyadınız"
          :invalid="Boolean(errors.fullName)"
        />
      </FormField>

      <FormField label="E-Posta" for-id="contact-email" :error="errors.email" required>
        <AppInput
          id="contact-email"
          v-model="form.email"
          type="email"
          placeholder="ornek@eposta.com"
          :invalid="Boolean(errors.email)"
        />
      </FormField>

      <FormField label="Konu" for-id="contact-subject" :error="errors.subject" required>
        <AppInput
          id="contact-subject"
          v-model="form.subject"
          placeholder="Sipariş / Ürün / İş Birliği"
          :invalid="Boolean(errors.subject)"
        />
      </FormField>

      <FormField label="Mesajınız" for-id="contact-message" :error="errors.message" required>
        <AppTextarea
          id="contact-message"
          v-model="form.message"
          placeholder="Mesajınızı buraya yazın..."
          :rows="4"
          :invalid="Boolean(errors.message)"
        />
      </FormField>

      <AppButton type="submit" variant="dark" size="lg">Mesaj Gönder</AppButton>
    </form>
  </section>
</template>

<style scoped>
.contact-sec {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-8);
}

@media (min-width: 1024px) {
  .contact-sec {
    grid-template-columns: 1fr 1.2fr;
  }
}

.contact-sec__title {
  font-size: var(--text-2xl);
  color: var(--color-text-primary);
  margin-bottom: var(--space-3);
}

.contact-sec__desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.7;
  margin-bottom: var(--space-6);
}

.contact-sec__details {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: var(--space-2);
  font-size: var(--text-sm);
  color: var(--color-text-primary);
}

.contact-sec__form {
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
  padding: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.contact-sec__success {
  padding: var(--space-3);
  border: 1px solid var(--color-success);
  color: var(--color-success);
  font-size: var(--text-sm);
}
</style>
