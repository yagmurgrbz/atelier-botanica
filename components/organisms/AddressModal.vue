<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import type { Address } from '~/types'
import { useFocusTrap } from '~/utils/focusTrap'
import AppButton from '../atoms/AppButton.vue'
import AppCheckbox from '../atoms/AppCheckbox.vue'
import AppIcon from '../atoms/AppIcon.vue'
import AppInput from '../atoms/AppInput.vue'
import AppTextarea from '../atoms/AppTextarea.vue'
import FormField from '../molecules/FormField.vue'

export interface AddressDraft {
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
  initialAddress?: Address | null
}

const props = withDefaults(defineProps<Props>(), {
  initialAddress: null
})

const emit = defineEmits<{
  close: []
  save: [address: AddressDraft]
}>()

const isEditMode = computed(() => Boolean(props.initialAddress))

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

function resetForm(): void {
  const src = props.initialAddress
  form.title = src?.title ?? ''
  form.fullName = src?.fullName ?? ''
  form.phone = src?.phone ?? ''
  form.city = src?.city ?? ''
  form.district = src?.district ?? ''
  form.addressLine = src?.addressLine ?? ''
  form.postalCode = src?.postalCode ?? ''
  form.isDefault = src?.isDefault ?? false
  Object.keys(errors).forEach((key) => {
    errors[key] = ''
  })
}

watch(
  () => [props.isOpen, props.initialAddress],
  ([open]) => {
    if (open) {
      resetForm()
    }
  },
  { immediate: true }
)

function isValidTurkishPhone(raw: string): boolean {
  const digits = raw.replace(/[\s\-()+]/g, '')
  return /^(\+?90|0)?5\d{9}$/.test(digits) || /^\d{10,13}$/.test(digits)
}

function handleSave(): void {
  const trimmedTitle = form.title.trim()
  const trimmedName = form.fullName.trim()
  const trimmedPhone = form.phone.trim()
  const trimmedCity = form.city.trim()
  const trimmedDistrict = form.district.trim()
  const trimmedPostal = form.postalCode.trim()
  const trimmedLine = form.addressLine.trim()

  errors.title = trimmedTitle ? '' : 'Adres başlığı zorunludur.'
  errors.fullName = trimmedName.length >= 2 ? '' : 'Ad soyad en az 2 karakter olmalıdır.'
  errors.phone = isValidTurkishPhone(trimmedPhone)
    ? ''
    : 'Geçerli bir telefon numarası girin (ör. 05XX XXX XX XX).'
  errors.city = trimmedCity ? '' : 'İl zorunludur.'
  errors.district = trimmedDistrict ? '' : 'İlçe zorunludur.'
  errors.postalCode =
    !trimmedPostal || /^\d{5}$/.test(trimmedPostal) ? '' : 'Posta kodu 5 haneli olmalıdır.'
  errors.addressLine =
    trimmedLine.length >= 10 ? '' : 'Açık adres en az 10 karakter olmalıdır.'

  if (
    errors.title ||
    errors.fullName ||
    errors.phone ||
    errors.city ||
    errors.district ||
    errors.postalCode ||
    errors.addressLine
  ) {
    return
  }

  emit('save', {
    title: trimmedTitle,
    fullName: trimmedName,
    phone: trimmedPhone,
    city: trimmedCity,
    district: trimmedDistrict,
    addressLine: trimmedLine,
    postalCode: trimmedPostal,
    isDefault: form.isDefault
  })
}

const dialogRef = ref<HTMLElement | null>(null)
useFocusTrap(
  dialogRef,
  computed(() => props.isOpen),
  () => emit('close')
)
</script>

<template>
  <Teleport to="body">
    <div v-if="isOpen" class="modal-backdrop" @click.self="emit('close')">
      <div
        ref="dialogRef"
        tabindex="-1"
        class="addr-modal"
        role="dialog"
        aria-modal="true"
        :aria-label="isEditMode ? 'Adresi Düzenle' : 'Yeni Adres Ekle'"
      >
        <button type="button" class="addr-modal__close" aria-label="Pencereyi kapat" @click="emit('close')">
          <AppIcon name="close" :size="20" />
        </button>
        <h2 class="addr-modal__title">{{ isEditMode ? 'Adresi Düzenle' : 'Yeni Adres Ekle' }}</h2>

        <form novalidate @submit.prevent="handleSave">
          <FormField label="Adres Başlığı" for-id="addr-title" :error="errors.title" required>
            <AppInput id="addr-title" v-model="form.title" placeholder="Örn: Ev, Ofis" :invalid="Boolean(errors.title)" />
          </FormField>

          <div class="addr-modal__row">
            <FormField label="Ad Soyad" for-id="addr-name" :error="errors.fullName" required>
              <AppInput id="addr-name" v-model="form.fullName" placeholder="Adınız Soyadınız" :invalid="Boolean(errors.fullName)" />
            </FormField>
            <FormField label="Telefon Numarası" for-id="addr-phone" :error="errors.phone" required>
              <AppInput
                id="addr-phone"
                v-model="form.phone"
                type="tel"
                placeholder="05XX XXX XX XX"
                :invalid="Boolean(errors.phone)"
              />
            </FormField>
          </div>

          <div class="addr-modal__row">
            <FormField label="İl" for-id="addr-city" :error="errors.city" required>
              <AppInput id="addr-city" v-model="form.city" placeholder="İstanbul" :invalid="Boolean(errors.city)" />
            </FormField>
            <FormField label="İlçe" for-id="addr-district" :error="errors.district" required>
              <AppInput id="addr-district" v-model="form.district" placeholder="Şişli" :invalid="Boolean(errors.district)" />
            </FormField>
          </div>

          <FormField label="Posta Kodu (İsteğe Bağlı)" for-id="addr-postal" :error="errors.postalCode">
            <AppInput
              id="addr-postal"
              v-model="form.postalCode"
              placeholder="34367"
              :invalid="Boolean(errors.postalCode)"
            />
          </FormField>

          <FormField label="Açık Adres" for-id="addr-line" :error="errors.addressLine" required>
            <AppTextarea id="addr-line" v-model="form.addressLine" :rows="3" placeholder="Mahalle, sokak, bina no..." :invalid="Boolean(errors.addressLine)" />
          </FormField>

          <div class="addr-modal__default">
            <AppCheckbox v-model="form.isDefault" label="Varsayılan teslimat adresi olarak ayarla" />
          </div>

          <AppButton type="submit" variant="dark" size="lg" block>
            {{ isEditMode ? 'Değişiklikleri Kaydet' : 'Adresi Kaydet' }}
          </AppButton>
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
  max-width: 560px;
  max-height: 92vh;
  overflow-y: auto;
  background-color: var(--color-bg-surface);
  padding: var(--space-6);
}

.addr-modal__close {
  position: absolute;
  top: var(--space-4);
  right: var(--space-4);
  border: 0;
  background: transparent;
  cursor: pointer;
}

.addr-modal__title {
  font-size: var(--text-2xl);
  margin-bottom: var(--space-4);
}

.addr-modal__row {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-3);
}

@media (min-width: 560px) {
  .addr-modal__row {
    grid-template-columns: 1fr 1fr;
  }
}

.addr-modal__default {
  margin: var(--space-2) 0 var(--space-4);
}
</style>
