<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useCart } from '~/composables/useCart'
import { useFavorites } from '~/composables/useFavorites'
import { useUiStore } from '~/stores/ui'
import { useFocusTrap } from '~/utils/focusTrap'
import AppIcon from '../atoms/AppIcon.vue'
import LeaveSuggestions from './LeaveSuggestions.vue'

/** Sepetten çıkarma onayı ve "sepetinizde ürün var" hatırlatması. */
const REMINDER_KEY = 'ab_cart_reminder_seen'
const DELAY_MS = 6000

const route = useRoute()
const uiStore = useUiStore()
const { items, removeFromCart } = useCart()
const { favoriteIds, toggleFavorite } = useFavorites()

// --- "Çıkmadan önce" önerileri: her tetikleyici oturumda bir kez.
const showLeave = ref(false)

function openLeave(trigger: 'exit' | 'removal'): void {
  const key = `ab_leave_seen_${trigger}`
  try {
    if (sessionStorage.getItem(key) === '1') return
    sessionStorage.setItem(key, '1')
  } catch {
    return
  }
  showLeave.value = true
}

// İmleç sayfanın üstünden (sekme ve adres çubuğuna doğru) çıkınca açılır.
function handleMouseOut(event: MouseEvent): void {
  if (event.relatedTarget || event.clientY > 0) return
  if (isQuietPage.value || uiStore.quickViewProduct || uiStore.pendingRemoval) return
  openLeave('exit')
}

onMounted(() => document.addEventListener('mouseout', handleMouseOut))
onUnmounted(() => document.removeEventListener('mouseout', handleMouseOut))

// --- Çıkarma onayı
const dialogRef = ref<HTMLElement | null>(null)
const isConfirmOpen = computed(() => uiStore.pendingRemoval !== null)

function cancel(): void {
  uiStore.pendingRemoval = null
}

function confirmRemoval(keepAsFavorite: boolean): void {
  const target = uiStore.pendingRemoval
  if (!target) return
  if (keepAsFavorite && !favoriteIds.value.includes(target.productId)) {
    const title = items.value.find((item) => item.productId === target.productId)?.title
    toggleFavorite(target.productId, title)
  }
  removeFromCart(target.productId, target.variantId)
  cancel()
  openLeave('removal')
}

useFocusTrap(dialogRef, isConfirmOpen, cancel)

// --- Hatırlatma kartı: oturumda bir kez, sepet ve ödeme dışındaki sayfalarda.
const showReminder = ref(false)
const firstItem = computed(() => items.value[0])
let timer: ReturnType<typeof setTimeout> | null = null

const isQuietPage = computed(() => /^\/(cart|checkout|order-confirmation|login|register)/.test(route.path))

function alreadyShown(): boolean {
  try {
    return sessionStorage.getItem(REMINDER_KEY) === '1'
  } catch {
    return true
  }
}

function stopTimer(): void {
  if (timer) clearTimeout(timer)
  timer = null
}

function dismiss(): void {
  showReminder.value = false
}

if (import.meta.client) {
  watch(
    [() => route.path, () => items.value.length],
    () => {
      stopTimer()
      if (isQuietPage.value || items.value.length === 0 || alreadyShown()) {
        if (isQuietPage.value) dismiss()
        return
      }
      timer = setTimeout(() => {
        showReminder.value = true
        try {
          sessionStorage.setItem(REMINDER_KEY, '1')
        } catch {
          // Depolama kapalıysa kart zaten gösterilmez.
        }
      }, DELAY_MS)
    },
    { immediate: true }
  )
}

onUnmounted(stopTimer)
</script>

<template>
  <LeaveSuggestions :is-open="showLeave" @close="showLeave = false" />

  <div v-if="isConfirmOpen" class="remove-confirm" @click.self="cancel">
    <div ref="dialogRef" class="remove-confirm__box" role="dialog" aria-modal="true" aria-labelledby="remove-confirm-title">
      <button type="button" class="remove-confirm__close" aria-label="Vazgeç" @click="cancel">
        <AppIcon name="close" :size="18" />
      </button>
      <p id="remove-confirm-title">Bu ürünü sepetinizden çıkarmak istiyor musunuz?</p>
      <div class="remove-confirm__actions">
        <button type="button" class="remove-confirm__secondary" @click="confirmRemoval(true)">
          Çıkar ve Favorilere Ekle
        </button>
        <button type="button" class="remove-confirm__primary" @click="confirmRemoval(false)">Çıkar</button>
      </div>
    </div>
  </div>

  <aside v-if="showReminder && firstItem" class="cart-reminder" aria-label="Sepet hatırlatması">
    <img :src="firstItem.image" :alt="firstItem.title" width="72" height="72" />
    <div>
      <p>Sepetinizde ürün bekliyor!</p>
      <NuxtLink to="/cart" @click="dismiss">Tükenmeden siparişinizi tamamlayın</NuxtLink>
    </div>
    <button type="button" aria-label="Hatırlatmayı kapat" @click="dismiss">
      <AppIcon name="close" :size="18" />
    </button>
  </aside>
</template>

<style scoped>
.remove-confirm {
  position: fixed;
  inset: 0;
  z-index: 300;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
  background: rgba(0, 0, 0, 0.45);
}

.remove-confirm__box {
  position: relative;
  width: min(480px, 100%);
  padding: var(--space-10) var(--space-6) var(--space-8);
  background: #ffffff;
  text-align: center;
}

.remove-confirm__close {
  position: absolute;
  top: 8px;
  right: 8px;
  border: 0;
  background: transparent;
  cursor: pointer;
}

.remove-confirm__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-4);
  margin-top: var(--space-5);
}

.remove-confirm__actions button {
  min-width: 110px;
  padding: var(--space-3) var(--space-5);
  border: 1px solid var(--color-btn-dark);
  font-size: var(--text-xs);
  font-weight: 700;
  cursor: pointer;
}

.remove-confirm__secondary {
  background: #ffffff;
  color: var(--color-btn-dark);
}

.remove-confirm__primary {
  background: var(--color-btn-dark);
  color: var(--color-text-inverse);
}

.cart-reminder {
  position: fixed;
  top: 110px;
  right: 16px;
  z-index: 150;
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  width: min(360px, calc(100vw - 32px));
  padding: var(--space-4);
  background: #ffffff;
  box-shadow: 0 6px 28px rgba(0, 0, 0, 0.18);
}

.cart-reminder img {
  object-fit: cover;
}

.cart-reminder p {
  margin: 0 0 var(--space-2);
  font-size: var(--text-sm);
}

.cart-reminder a {
  font-size: var(--text-sm);
  font-weight: 700;
  text-decoration: underline;
}

.cart-reminder button {
  margin-left: auto;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
}
</style>
