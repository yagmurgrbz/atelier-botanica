<script setup lang="ts">
import { reactive, ref } from 'vue'
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import CollectionHero from '~/components/organisms/CollectionHero.vue'
import Breadcrumb from '~/components/molecules/Breadcrumb.vue'
import FormField from '~/components/molecules/FormField.vue'
import AppInput from '~/components/atoms/AppInput.vue'
import AppTextarea from '~/components/atoms/AppTextarea.vue'
import AppButton from '~/components/atoms/AppButton.vue'
import { useUiStore } from '~/stores/ui'

definePageMeta({
  layout: false
})

const title = 'Kurumsal Satış | Atelier Botanica'
const description =
  'Şirketiniz, iş ortaklarınız ve özel etkinlikleriniz için kişiselleştirilmiş kurumsal koku ve hediye çözümleri.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
  ogImage: '/images/banners/hero-4.jpg'
})

const uiStore = useUiStore()
const submitted = ref(false)
const form = reactive({
  city: 'İstanbul',
  fullName: '',
  email: '',
  phone: '',
  message: ''
})
const errors = reactive<Record<string, string>>({})

const solutions = [
  'Koleksiyonlarımızdan özenle hazırlanan kurumsal hediye setleri',
  'Kurumunuza özel tasarlanan imza kolonya ve oda kokuları',
  'Özel günler, bayramlar ve yeni yıl için prestijli hediye alternatifleri',
  'Kişiselleştirilmiş hediye kutuları ve kurumsal tebrik kartları'
]

function handleSubmit(): void {
  errors.city = form.city.trim() ? '' : 'Şehir seçimi zorunludur.'
  errors.fullName = form.fullName.trim().length >= 2 ? '' : 'Ad soyad zorunludur.'
  errors.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ? ''
    : 'Geçerli bir e-posta girin.'
  errors.phone = form.phone.trim().length >= 10 ? '' : 'Geçerli bir telefon numarası girin.'
  errors.message = form.message.trim().length >= 10 ? '' : 'Mesajınız en az 10 karakter olmalıdır.'

  if (errors.city || errors.fullName || errors.email || errors.phone || errors.message) return

  submitted.value = true
  uiStore.addToast('Kurumsal satış talebiniz alındı (simülasyon).', 'success')
}
</script>

<template>
  <DefaultPageShell>
    <CollectionHero
      eyebrow="Kurumsal Çözümler"
      title="Kurumsal Satış"
      description="1895’ten gelen eczacılık ve parfümeri mirasını kurumunuza özel hediye ritüellerine dönüştürün."
      image="/images/banners/hero-4.jpg"
    />

    <div class="container corp-page">
      <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Kurumsal Satış' }]" />

      <div class="corp-page__grid">
        <section class="corp-page__info" aria-label="Kurumsal Hediye Çözümleri">
          <h2 class="corp-page__subtitle">Size Özel Kurumsal Hediye Çözümlerimiz</h2>
          <ul class="corp-page__list">
            <li v-for="item in solutions" :key="item">{{ item }}</li>
          </ul>
          <p class="corp-page__contact">
            Doğrudan iletişim: <strong>kurumsal@atelierbotanica.edu</strong>
          </p>
        </section>

        <form class="corp-page__form" novalidate @submit.prevent="handleSubmit">
          <h2 class="corp-page__subtitle">Teklif & İletişim Formu</h2>
          <p v-if="submitted" class="corp-page__success" role="status">
            Talebiniz eğitim simülasyonu kapsamında kaydedilmiştir.
          </p>

          <FormField label="Şehir" for-id="corp-city" :error="errors.city" required>
            <select id="corp-city" v-model="form.city" class="corp-page__select">
              <option value="İstanbul">İstanbul</option>
              <option value="Ankara">Ankara</option>
              <option value="İzmir">İzmir</option>
              <option value="Bursa">Bursa</option>
              <option value="Antalya">Antalya</option>
              <option value="Diğer">Diğer</option>
            </select>
          </FormField>

          <FormField label="Ad Soyad" for-id="corp-name" :error="errors.fullName" required>
            <AppInput id="corp-name" v-model="form.fullName" placeholder="Adınız Soyadınız" :invalid="Boolean(errors.fullName)" />
          </FormField>

          <FormField label="E-Posta" for-id="corp-email" :error="errors.email" required>
            <AppInput id="corp-email" v-model="form.email" type="email" placeholder="kurumsal@sirket.com" :invalid="Boolean(errors.email)" />
          </FormField>

          <FormField label="Cep Telefonu" for-id="corp-phone" :error="errors.phone" required>
            <AppInput id="corp-phone" v-model="form.phone" type="tel" placeholder="05XX XXX XX XX" :invalid="Boolean(errors.phone)" />
          </FormField>

          <FormField label="Mesajınız" for-id="corp-msg" :error="errors.message" required>
            <AppTextarea id="corp-msg" v-model="form.message" :rows="4" placeholder="Adet ve ürün talebinizi paylaşın..." :invalid="Boolean(errors.message)" />
          </FormField>

          <AppButton type="submit" variant="dark" size="lg" block>Gönder</AppButton>
        </form>
      </div>
    </div>
  </DefaultPageShell>
</template>

<style scoped>
.corp-page {
  padding-top: var(--space-6);
  padding-bottom: var(--space-12);
}

.corp-page__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-8);
  margin-top: var(--space-8);
}

@media (min-width: 1024px) {
  .corp-page__grid {
    grid-template-columns: 1fr 1.2fr;
    align-items: start;
  }
}

.corp-page__subtitle {
  font-size: var(--text-2xl);
  margin-bottom: var(--space-4);
}

.corp-page__list {
  padding-left: var(--space-5);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.6;
}

.corp-page__contact {
  margin-top: var(--space-6);
  font-size: var(--text-sm);
  color: var(--color-text-primary);
}

.corp-page__form {
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
  padding: var(--space-6);
}

.corp-page__select {
  width: 100%;
  height: 44px;
  padding: 0 var(--space-3);
  border: 1px solid var(--color-border-strong);
  background-color: var(--color-bg-surface);
  font-size: var(--text-sm);
}

.corp-page__success {
  padding: var(--space-3);
  background-color: var(--color-bg-subtle);
  border-left: 3px solid var(--color-accent-primary);
  font-size: var(--text-sm);
  margin-bottom: var(--space-4);
}
</style>
