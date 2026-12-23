<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useFocusTrap } from '~/utils/focusTrap'
import AppIcon from '../atoms/AppIcon.vue'

/** İlk ziyarette indirim penceresi ve altta çerez bilgilendirmesi. */
const DISCOUNT_KEY = 'ab_discount_popup_seen'
const COOKIE_KEY = 'ab_cookie_notice_seen'
const COUPON = 'BOTANICA10'
const DELAY_MS = 4000

const route = useRoute()
const isOpen = ref(false)
const accepted = ref(false)
const showTab = ref(false)
const showCookie = ref(false)
const dialogRef = ref<HTMLElement | null>(null)
let timer: ReturnType<typeof setTimeout> | null = null

// Ödeme ve üyelik akışları bölünmez.
const isBlocked = computed(() => /^\/(checkout|auth|login|register)/.test(route.path))

function remember(key: string): void {
  try {
    localStorage.setItem(key, '1')
  } catch {
    // Depolama kapalıysa pencere bir sonraki ziyarette yeniden görünür.
  }
}

function seen(key: string): boolean {
  try {
    return localStorage.getItem(key) === '1'
  } catch {
    return false
  }
}

function open(): void {
  isOpen.value = true
  showTab.value = false
}

function close(): void {
  isOpen.value = false
  showTab.value = true
  remember(DISCOUNT_KEY)
}

function dismissCookie(): void {
  showCookie.value = false
  remember(COOKIE_KEY)
}

useFocusTrap(dialogRef, isOpen, close)

onMounted(() => {
  showCookie.value = !seen(COOKIE_KEY)
  if (seen(DISCOUNT_KEY)) {
    showTab.value = true
    return
  }
  timer = setTimeout(() => {
    if (!isBlocked.value) open()
  }, DELAY_MS)
})

onUnmounted(() => {
  if (timer) clearTimeout(timer)
})
</script>

<template>
  <div v-if="!isBlocked">
    <button v-if="showTab" type="button" class="promo-tab" @click="open">%10 İndirim</button>

    <div v-if="isOpen" class="promo-backdrop" @click.self="close">
      <div ref="dialogRef" tabindex="-1" class="promo" role="dialog" aria-modal="true" aria-label="Hoş geldin indirimi">
        <button type="button" class="promo__close" aria-label="Kapat" @click="close">
          <AppIcon name="close" :size="18" />
        </button>
        <img src="/images/products/diffuser-1.jpg" alt="" class="promo__image" />
        <div class="promo__body">
          <template v-if="!accepted">
            <p class="promo__text">
              İlk alışverişinizde
              <strong>%10 indirim</strong>
              almak ister misiniz?
            </p>
            <button type="button" class="promo__btn promo__btn--solid" @click="accepted = true">Evet, isterim!</button>
            <button type="button" class="promo__btn" @click="close">Hayır, indirimsiz devam edeceğim.</button>
          </template>
          <template v-else>
            <p class="promo__text" role="status">
              İndirim kodunuz
              <strong>{{ COUPON }}</strong>
              Sepette kupon alanına yazın.
            </p>
            <button type="button" class="promo__btn promo__btn--solid" @click="close">Alışverişe devam et</button>
          </template>
        </div>
      </div>
    </div>

    <div v-if="showCookie" class="cookie-bar" role="region" aria-label="Çerez bilgilendirmesi">
      <p>
        Bu site yalnızca sepet, favoriler ve oturum için gerekli tarayıcı depolamasını kullanır; reklam veya izleme
        çerezi yoktur.
        <NuxtLink to="/info/cerez-politikasi">Çerez Politikası</NuxtLink>
      </p>
      <button type="button" class="cookie-bar__btn" @click="dismissCookie">Anladım</button>
    </div>
  </div>
</template>

<style scoped>
.promo-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
  background-color: rgba(0, 0, 0, 0.5);
}

.promo {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  width: min(100%, 750px);
  max-height: 92vh;
  overflow-y: auto;
  background-color: #ffffff;
}

.promo__close {
  position: absolute;
  top: var(--space-2);
  right: var(--space-2);
  display: inline-flex;
  padding: var(--space-2);
  border: 0;
  background: #ffffff;
  cursor: pointer;
}

.promo__image {
  display: none;
  width: 100%;
  height: 100%;
  min-height: 500px;
  object-fit: cover;
}

.promo__body {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--space-3);
  padding: var(--space-10) var(--space-6);
  text-align: center;
}

@media (min-width: 640px) {
  .promo {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .promo__image {
    display: block;
  }
}

.promo__text {
  margin: 0 0 var(--space-6);
  font-family: var(--font-heading);
  font-size: var(--text-xl);
}

.promo__text strong {
  display: block;
  margin: var(--space-3) 0;
  font-size: 30px;
  font-weight: 500;
}

.promo__btn {
  min-height: 40px;
  padding: var(--space-2) var(--space-4);
  border: 1px solid #000000;
  background: #ffffff;
  font-size: var(--text-xs);
  cursor: pointer;
}

.promo__btn--solid {
  min-height: 48px;
  background: #000000;
  color: #ffffff;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.promo-tab {
  position: fixed;
  right: 0;
  top: 50%;
  z-index: 900;
  padding: var(--space-4) var(--space-2);
  border: 0;
  border-radius: 8px 0 0 8px;
  background-color: #5c1a28;
  color: #ffffff;
  font-size: var(--text-xs);
  letter-spacing: 0.1em;
  writing-mode: vertical-rl;
  transform: translateY(-50%) rotate(180deg);
  transform-origin: center;
  cursor: pointer;
}

/* 180° döndürüldüğü için köşeler ters yazılır. */
.promo-tab {
  border-radius: 0 8px 8px 0;
}

.cookie-bar {
  position: fixed;
  inset: auto 0 0;
  z-index: 1100;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: var(--space-4);
  padding: var(--space-3) var(--space-4);
  background-color: #555555;
  color: #ffffff;
  font-size: var(--text-xs);
}

.cookie-bar p {
  margin: 0;
}

.cookie-bar a {
  color: #ffffff;
  text-decoration: underline;
}

.cookie-bar__btn {
  padding: var(--space-2) var(--space-6);
  border: 0;
  background: #ffffff;
  color: #000000;
  cursor: pointer;
}

/* Küçük ekranda sekme fiyatların üstüne biniyor; kod zaten üst şeritte. */
@media (max-width: 767px) {
  .promo-tab {
    display: none;
  }
}
</style>
