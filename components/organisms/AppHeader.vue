<script setup lang="ts">
import { computed, nextTick, ref, watch, onMounted, onUnmounted } from 'vue'
import { DESKTOP_NAV_ITEMS, titleLang, type NavMenuItem } from '~/utils/navigationData'
import { useDebounce } from '~/composables/useDebounce'
import { useProducts } from '~/composables/useProducts'
import { useUiStore } from '~/stores/ui'
import { secondsUntilCutoff, splitCountdown } from '~/utils/deliveryCountdown'
import AppIcon from '../atoms/AppIcon.vue'
import MegaMenuPanel from '../molecules/MegaMenuPanel.vue'
import SearchBar from '../molecules/SearchBar.vue'

interface Props {
  cartCount?: number
  favoriteCount?: number
  isAuthenticated?: boolean
  userName?: string
}

withDefaults(defineProps<Props>(), {
  cartCount: 0,
  favoriteCount: 0,
  isAuthenticated: false,
  userName: ''
})

const emit = defineEmits<{
  openCart: []
  openMobileMenu: []
  openAuth: []
  search: [query: string]
}>()

const navItems: NavMenuItem[] = DESKTOP_NAV_ITEMS

const headerRef = ref<HTMLElement | null>(null)
const activeMegaMenu = ref<string | null>(null)
const isSearchOpen = ref(false)
const searchQuery = ref('')
const headerSuggestions = ref<string[]>([])
const debouncedHeaderSearch = useDebounce(searchQuery, 220)
const { fetchSearchSuggestions } = useProducts()

watch(debouncedHeaderSearch, async (next) => {
  if (next.trim().length < 2) {
    headerSuggestions.value = []
    return
  }
  try {
    headerSuggestions.value = await fetchSearchSuggestions(next)
  } catch {
    headerSuggestions.value = []
  }
})

const activeNavItem = computed<NavMenuItem | null>(
  () => navItems.find((n) => n.label === activeMegaMenu.value) ?? null
)

// SSR hidrasyon güvenliği için sabit başlangıç, onMounted sonrası geri sayım
const countdown = ref({ hours: '--', minutes: '--', seconds: '--' })
let timer: ReturnType<typeof setInterval> | null = null

function openMega(label: string): void {
  const item = navItems.find((n) => n.label === label)
  activeMegaMenu.value = item?.columns?.length ? label : null
}

function closeMenus(): void {
  activeMegaMenu.value = null
  isSearchOpen.value = false
}

function handleHeaderFocusOut(event: FocusEvent): void {
  const nextTarget = event.relatedTarget as Node | null
  if (nextTarget && headerRef.value?.contains(nextTarget)) return
  activeMegaMenu.value = null
}

async function handleNavKeyDown(event: KeyboardEvent, item: NavMenuItem): Promise<void> {
  if (event.key === 'ArrowDown' && item.columns?.length) {
    event.preventDefault()
    openMega(item.label)
    await nextTick()
    const firstLink = headerRef.value?.querySelector<HTMLElement>('.mega-panel__link')
    firstLink?.focus()
  } else if (event.key === 'Escape') {
    activeMegaMenu.value = null
  }
}

function handleSearchSubmit(query: string): void {
  emit('search', query)
  headerSuggestions.value = []
  isSearchOpen.value = false
}

const COUPON_CODE = 'BOTANICA10'

async function copyCouponCode(): Promise<void> {
  // Store yalnızca tıklanınca çağrılır; başlık Pinia olmadan da yüklenebilir.
  const uiStore = useUiStore()
  try {
    await navigator.clipboard.writeText(COUPON_CODE)
    uiStore.addToast('Kupon kodu kopyalandı')
  } catch {
    uiStore.addToast('Kupon kodu kopyalanamadı', 'error')
  }
}

function onKeyDown(event: KeyboardEvent): void {
  if (event.key === 'Escape') {
    closeMenus()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeyDown)
  const tick = () => {
    countdown.value = splitCountdown(secondsUntilCutoff(new Date()))
  }
  tick()
  timer = setInterval(tick, 1000)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown)
  if (timer) clearInterval(timer)
})
</script>

<template>
  <header
    ref="headerRef"
    class="site-header"
    @mouseleave="activeMegaMenu = null"
    @focusout="handleHeaderFocusOut"
  >
    <div class="site-header__announcement">
      <div class="container site-header__announcement-inner">
        <div class="site-header__countdown-wrap">
          <span class="site-header__countdown-label">Aynı gün teslimat için</span>
          <span class="site-header__countdown-boxes" aria-label="Kalan süre">
            <span class="site-header__time-box">{{ countdown.hours }}<sup>sa</sup></span>
            <span class="site-header__time-box">{{ countdown.minutes }}<sup>dk</sup></span>
            <span class="site-header__time-box">{{ countdown.seconds }}<sup>sn</sup></span>
          </span>
          <span class="site-header__countdown-label">içinde sipariş verin.</span>
        </div>
        <span class="site-header__announcement-code">
          İlk siparişe %10 · Kod:
          <button type="button" class="site-header__coupon" title="Kodu kopyala" @click="copyCouponCode">
            <strong>{{ COUPON_CODE }}</strong>
          </button>
          <span aria-hidden="true"> · </span>
          <NuxtLink to="/faq" class="site-header__announcement-help">Yardım</NuxtLink>
        </span>
      </div>
    </div>

    <div class="site-header__main">
      <div class="container site-header__top">
        <div class="site-header__left">
          <button
            type="button"
            class="site-header__icon-btn site-header__hamburger"
            aria-label="Mobil menüyü aç"
            @click="emit('openMobileMenu')"
          >
            <AppIcon name="menu" :size="20" />
          </button>
          <button
            type="button"
            class="site-header__icon-btn"
            :aria-expanded="isSearchOpen"
            aria-label="Arama çubuğunu aç"
            @click="isSearchOpen = !isSearchOpen"
          >
            <AppIcon name="search" :size="20" />
          </button>
        </div>

        <NuxtLink to="/" class="site-header__brand" aria-label="Atelier Botanica Ana Sayfa">
          <span class="site-header__logo">ATELIER BOTANICA</span>
          <span class="site-header__sub">DEPUIS 1895</span>
        </NuxtLink>

        <div class="site-header__right">
          <NuxtLink to="/account/favorites" class="site-header__icon-btn" aria-label="Favorilerim">
            <AppIcon name="heart" :size="20" />
            <ClientOnly>
              <span v-if="favoriteCount > 0" class="site-header__count">{{ favoriteCount }}</span>
            </ClientOnly>
          </NuxtLink>
          <button
            type="button"
            class="site-header__icon-btn"
            aria-label="Sepetim"
            @click="emit('openCart')"
          >
            <AppIcon name="bag" :size="20" />
            <ClientOnly>
              <span class="site-header__count" data-testid="header-cart-count">{{ cartCount }}</span>
            </ClientOnly>
          </button>
          <button
            type="button"
            class="site-header__icon-btn"
            :aria-label="isAuthenticated ? `Hesabım (${userName})` : 'Giriş Yap'"
            @click="emit('openAuth')"
          >
            <AppIcon name="user" :size="20" />
          </button>
        </div>
      </div>

      <nav class="site-header__nav" aria-label="Ana Kategoriler">
        <div class="container site-header__nav-inner">
          <div
            v-for="item in navItems"
            :key="item.label"
            class="site-header__nav-item"
            @mouseenter="openMega(item.label)"
            @focusin="openMega(item.label)"
          >
            <NuxtLink
              :to="item.to"
              :lang="titleLang(item.label)"
              class="site-header__nav-link"
              :class="{
                'is-active': activeMegaMenu === item.label,
                'is-seasonal': item.label === 'Yılbaşı Özel'
              }"
              :aria-haspopup="item.columns?.length ? 'true' : undefined"
              :aria-expanded="item.columns?.length ? activeMegaMenu === item.label : undefined"
              @click="closeMenus"
              @keydown="handleNavKeyDown($event, item)"
            >
              {{ item.label }}
            </NuxtLink>
          </div>
        </div>
      </nav>
    </div>

    <div v-if="isSearchOpen" class="site-header__search-panel">
      <div class="container site-header__search-inner">
        <SearchBar
          v-model="searchQuery"
          :suggestions="headerSuggestions"
          @submit="handleSearchSubmit"
          @select-suggestion="handleSearchSubmit"
        />
        <button
          type="button"
          class="site-header__close-search"
          aria-label="Aramayı kapat"
          @click="isSearchOpen = false"
        >
          <AppIcon name="close" :size="18" />
        </button>
      </div>
    </div>

    <MegaMenuPanel
      :item="activeNavItem"
      @navigate="closeMenus"
      @close="activeMegaMenu = null"
    />
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: var(--z-header);
  background-color: var(--color-bg-surface);
  color: #000000;
}

.site-header__announcement {
  color: var(--color-text-inverse);
  background-color: var(--color-bg-announcement);
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
  font-size: 12px;
  min-height: 47px;
  display: flex;
  align-items: center;
}

.site-header__announcement-inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding-top: 6px;
  padding-bottom: 6px;
}

.site-header__countdown-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 13px;
}

.site-header__countdown-boxes {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.site-header__time-box {
  background-color: #ffffff;
  color: #000000;
  height: 26px;
  min-width: 40px;
  padding: 0 6px;
  border-radius: 2px;
  font-size: 13px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 2px;
}

.site-header__time-box sup {
  font-size: 9px;
  font-weight: 400;
}

.site-header__announcement-code {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.9);
}

.site-header__announcement-code strong {
  border-bottom: 1px dashed rgba(255, 255, 255, 0.7);
  font-weight: 600;
}

.site-header__coupon {
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

.site-header__announcement-help {
  color: rgba(255, 255, 255, 0.9);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.site-header__announcement-help:hover {
  color: #ffffff;
}

@media (max-width: 639px) {
  .site-header__announcement-inner {
    justify-content: center;
    gap: 4px;
  }

  .site-header__countdown-wrap {
    flex-wrap: nowrap;
    gap: 5px;
    font-size: 11px;
    white-space: nowrap;
  }

  .site-header__time-box {
    height: 20px;
    min-width: 28px;
    padding: 0 3px;
    font-size: 11px;
  }

  .site-header__announcement-code {
    font-size: 11px;
  }
}

.site-header__top {
  height: 56px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
}

@media (min-width: 768px) {
  .site-header__top {
    height: 85px;
  }
}

.site-header__left,
.site-header__right {
  display: flex;
  align-items: center;
  gap: 4px;
}

@media (min-width: 768px) {
  .site-header__left,
  .site-header__right {
    gap: 10px;
  }
}

.site-header__right {
  justify-content: flex-end;
}

.site-header__brand {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.site-header__logo {
  font-family: var(--font-heading);
  font-weight: 600;
  font-size: 14px;
  letter-spacing: 0.08em;
  white-space: nowrap;
}

@media (min-width: 768px) {
  .site-header__logo {
    font-size: 26px;
    letter-spacing: 0.18em;
  }
}

.site-header__sub {
  font-size: 9px;
  letter-spacing: 0.28em;
  color: #000000;
}

.site-header__icon-btn {
  position: relative;
  background: transparent;
  border: 0;
  color: #000000;
  cursor: pointer;
  padding: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

@media (min-width: 768px) {
  .site-header__icon-btn {
    padding: 6px;
  }
}

.site-header__count {
  position: absolute;
  top: 0;
  right: -2px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 9999px;
  background-color: #000000;
  color: #ffffff;
  font-size: 10px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.site-header__hamburger {
  display: inline-flex;
}

@media (min-width: 1024px) {
  .site-header__hamburger {
    display: none;
  }
}

.site-header__nav {
  display: none;
}

.site-header__main {
  border-bottom: 1px solid var(--color-border);
}

@media (min-width: 1024px) {
  .site-header__nav {
    display: block;
  }
}

.site-header__nav-inner {
  display: flex;
  justify-content: center;
  border-top: 1px solid var(--color-border);
  gap: 18px;
  height: 52px;
  align-items: center;
}

@media (min-width: 1280px) {
  .site-header__nav-inner {
    gap: 32px;
  }
}

.site-header__nav-link {
  display: inline-flex;
  align-items: center;
  height: 44px;
  font-size: 12px;
  font-weight: 400;
  text-transform: uppercase;
  white-space: nowrap;
  color: #000000;
  transition: color var(--transition-fast);
}

.site-header__nav-link.is-seasonal {
  color: var(--color-accent-hover);
}

.site-header__nav-link:hover,
.site-header__nav-link.is-active {
  color: var(--color-accent-hover);
}

.site-header__search-panel {
  background-color: var(--color-bg-surface);
  color: var(--color-text-primary);
  border-bottom: 1px solid var(--color-border);
  padding: var(--space-4) 0;
}

.site-header__search-inner {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.site-header__close-search {
  background: transparent;
  border: 1px solid var(--color-border);
  width: 46px;
  height: 46px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
</style>
