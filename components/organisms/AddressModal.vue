<script setup lang="ts">
import { onMounted, onUnmounted, reactive } from 'vue'
import AppButton from '../atoms/AppButton.vue'
import AppCheckbox from '../atoms/AppCheckbox.vue'
import AppIcon from '../atoms/AppIcon.vue'
import AppInput from '../atoms/AppInput.vue'
import AppTextarea from '../atoms/AppTextarea.vue'
import FormField from '../molecules/FormField.vue'

interface AddressDraft {
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  addressLine: string
  postalCode: string
  isDefault: boolean
}

interface Props {
  isOpen: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  close: []
  save: [address: AddressDraft]
}>()

const form = reactive<AddressDraft>({
  title: '',
  fullName: '',
  phone: '',
  city: '',
  district: '',
  addressLine: '',
  postalCode: '',
  isDefault: false
})

const errors = reactive<Record<string, string>>({})

function handleSave(): void {
  errors.title = form.title.trim() ? '' : 'Adres başlığı zorunludur.'
  errors.fullName = form.fullName.trim() ? '' : 'Ad soyad zorunludur.'
  errors.city = form.city.trim() ? '' : 'İl zorunludur.'
  errors.addressLine = form.addressLine.trim().length >= 10 ? '' : 'Açık adres en az 10 karakter olmalıdır.'

  if (errors.title || errors.fullName || errors.city || errors.addressLine) return
  emit('save', { ...form })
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
      <div class="addr-modal" role="dialog" aria-modal="true" aria-label="Adres Ekle">
        <button type="button" class="addr-modal__close" aria-label="Pencereyi kapat" @click="emit('close')">
          <AppIcon name="close" :size="20" />
        </button>
        <h2 class="addr-modal__title">Yeni Adres Ekle</h2>

        <form @submit.prevent="handleSave">
          <FormField label="Adres Başlığı" for-id="addr-title" :error="errors.title" required>
            <AppInput id="addr-title" v-model="form.title" placeholder="Örn: Ev, Ofis" :invalid="Boolean(errors.title)" />
          </FormField>

          <FormField label="Ad Soyad" for-id="addr-name" :error="errors.fullName" required>
            <AppInput id="addr-name" v-model="form.fullName" placeholder="Adınız Soyadınız" :invalid="Boolean(errors.fullName)" />
          </FormField>

          <div class="addr-modal__row">
            <FormField label="İl" for-id="addr-city" :error="errors.city" required>
              <AppInput id="addr-city" v-model="form.city" placeholder="İstanbul" :invalid="Boolean(errors.city)" />
            </FormField>
            <FormField label="İlçe" for-id="addr-district">
              <AppInput id="addr-district" v-model="form.district" placeholder="Şişli" />
            </FormField>
          </div>

          <FormField label="Açık Adres" for-id="addr-line" :error="errors.addressLine" required>
            <AppTextarea id="addr-line" v-model="form.addressLine" :rows="3" placeholder="Mahalle, sokak, bina no..." :invalid="Boolean(errors.addressLine)" />
          </FormField>

          <div class="addr-modal__default">
            <AppCheckbox v-model="form.isDefault" label="Varsayılan teslimat adresi olarak ayarla" />
          </div>

          <AppButton type="submit" variant="dark" size="lg" block>Adresi Kaydet</AppButton>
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

.addr-modal {
  position: relative;
  width: 100%;
  max-width: 520px;
  max-height: 90vh;
  overflow-y: auto;
  background-color: var(--color-bg-surface);
  padding: var(--space-6);
}

.addr-modal__close {
  position: absolute;
  top: 14px;
  right: 14px;
  border: 0;
  background: transparent;
  cursor: pointer;
}

.addr-modal__title {
  font-size: var(--text-2xl);
  margin-bottom: var(--space-5);
}

.addr-modal__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-3);
}

.addr-modal__default {
  margin-bottom: var(--space-5);
}
</style>
