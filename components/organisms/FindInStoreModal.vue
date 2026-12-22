<script setup lang="ts">
import { computed, ref } from 'vue'
import type { StoreLocation } from '~/types'
import { useFocusTrap } from '~/utils/focusTrap'
import AppIcon from '../atoms/AppIcon.vue'
import AppInput from '../atoms/AppInput.vue'
import AppBadge from '../atoms/AppBadge.vue'
import EmptyState from '../molecules/EmptyState.vue'

interface Props {
  isOpen: boolean
  productTitle: string
  variantLabel?: string
  stores: StoreLocation[]
}

const props = withDefaults(defineProps<Props>(), {
  variantLabel: ''
})

const emit = defineEmits<{
  close: []
}>()

const searchCity = ref('')

const filteredStores = computed(() => {
  const q = searchCity.value.trim().toLocaleLowerCase('tr-TR')
  if (!q) return props.stores
  return props.stores.filter(
    (s) =>
      s.city.toLocaleLowerCase('tr-TR').includes(q) ||
      s.district.toLocaleLowerCase('tr-TR').includes(q) ||
      s.name.toLocaleLowerCase('tr-TR').includes(q)
  )
})

const dialogRef = ref<HTMLElement | null>(null)
useFocusTrap(
  dialogRef,
  computed(() => props.isOpen),
  () => emit('close')
)
</script>

<template>
  <Teleport to="body">
    <div v-if="isOpen" class="store-modal-backdrop" @click.self="emit('close')">
      <div
        ref="dialogRef"
        tabindex="-1"
        class="store-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Mağazada Bul"
      >
        <header class="store-modal__header">
          <div>
            <h2 class="store-modal__title">Mağazada Bul</h2>
            <p class="store-modal__subtitle">
              {{ productTitle }}<span v-if="variantLabel"> · {{ variantLabel }}</span>
            </p>
          </div>
          <button
            type="button"
            class="store-modal__close"
            aria-label="Pencereyi kapat"
            @click="emit('close')"
          >
            <AppIcon name="close" :size="20" />
          </button>
        </header>

        <div class="store-modal__search">
          <AppInput
            v-model="searchCity"
            type="search"
            placeholder="Şehir, ilçe veya mağaza adı ara..."
            aria-label="Mağaza ara"
          />
        </div>

        <div class="store-modal__list">
          <EmptyState
            v-if="filteredStores.length === 0"
            title="Eşleşen mağaza bulunamadı"
            description="Farklı bir şehir veya ilçe adı ile tekrar deneyin."
          />

          <article v-for="store in filteredStores" :key="store.id" class="store-modal__item">
            <div class="store-modal__item-head">
              <h3 class="store-modal__item-name">{{ store.name }}</h3>
              <AppBadge v-if="store.isFlagship" variant="gold">Flagship</AppBadge>
            </div>
            <p class="store-modal__item-meta">{{ store.district }}, {{ store.city }}</p>
            <p class="store-modal__item-addr">{{ store.address }}</p>
            <p class="store-modal__item-hours">
              <span>{{ store.workingHours }}</span>
              <span>·</span>
              <span>{{ store.phone }}</span>
            </p>
          </article>
        </div>

        <p class="store-modal__note">
          * Mağaza stok bilgileri eğitim simülasyonu kapsamındadır; ziyaret öncesi telefonla teyit önerilir.
        </p>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.store-modal-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: var(--z-modal);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
}

.store-modal {
  width: 100%;
  max-width: 620px;
  max-height: 86vh;
  background-color: var(--color-bg-surface);
  padding: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.store-modal__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-4);
}

.store-modal__title {
  font-size: var(--text-2xl);
  margin: 0;
}

.store-modal__subtitle {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin: var(--space-1) 0 0;
}

.store-modal__close {
  border: 0;
  background: transparent;
  cursor: pointer;
}

.store-modal__list {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.store-modal__item {
  border: 1px solid var(--color-border);
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.store-modal__item-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
}

.store-modal__item-name {
  font-family: var(--font-body);
  font-size: var(--text-base);
  font-weight: 600;
  margin: 0;
}

.store-modal__item-meta {
  font-size: var(--text-xs);
  color: var(--color-accent-primary);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin: 0;
}

.store-modal__item-addr,
.store-modal__item-hours {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.store-modal__note {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  margin: 0;
}
</style>
