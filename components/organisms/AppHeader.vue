<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import AppIcon from '../atoms/AppIcon.vue'
import SearchBar from '../molecules/SearchBar.vue'

interface MegaMenuColumn {
  title: string
  links: Array<{ label: string; to: string }>
}

interface NavItem {
  label: string
  to: string
  promoTitle?: string
  promoLink?: string
  columns?: MegaMenuColumn[]
}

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

const navItems: NavItem[] = [
  {
    label: 'Parfüm',
    to: '/category/parfum',
    promoTitle: '1895 İmza Parfümleri',
    promoLink: '/collections/1895',
    columns: [
      {
        title: 'Kategoriler',
        links: [
          { label: 'Tüm Parfümler', to: '/category/parfum' },
          { label: 'Kadın Parfüm', to: '/category/kadin-parfum' },
          { label: 'Erkek Parfüm', to: '/category/erkek-parfum' },
          { label: 'Seyahat Boyları', to: '/category/seyahat-boylari' }
        ]
      },
      {
        title: 'Koleksiyonlar',
        links: [
          { label: 'İstanbul Koleksiyonu', to: '/collections/istanbul' },
          { label: 'Pera Koleksiyonu', to: '/collections/pera' },
          { label: '1895 Koleksiyonu', to: '/collections/1895' }
        ]
      },
      {
        title: 'Koku Aileleri',
        links: [
          { label: 'Oryantal & Baharatlı', to: '/search?q=oryantal' },
          { label: 'Çiçeksi & Misk', to: '/search?q=ciceksi' },
          { label: 'Odunsu & Amber', to: '/search?q=odunsu' }
        ]
      }
    ]
  },
  {
    label: 'Kolonya',
    to: '/category/kolonya',
    promoTitle: 'Asırlık Eczacılık Formülleri',
    promoLink: '/collections/original-formula',
    columns: [
      {
        title: 'Kolonyalar',
        links: [
          { label: 'Tüm Kolonyalar', to: '/category/kolonya' },
          { label: 'Original Formula', to: '/collections/original-formula' },
          { label: 'Mandarin Serisi', to: '/collections/mandarin' }
        ]
      },
      {
        title: 'Popüler Notalar',
        links: [
          { label: 'Green Tea', to: '/collections/green-tea' },
          { label: 'Botanical', to: '/collections/botanical' }
        ]
      }
    ]
  },
  { label: 'Ev İçin', to: '/category/ev-kokulari' },
  { label: 'Banyo & Vücut', to: '/category/banyo-vucut' },
  { label: 'Hediye Setleri', to: '/category/hediye-setleri' },
  { label: 'Koleksiyonlar', to: '/collections/istanbul' },
  { label: 'Kampanyalar', to: '/campaigns' }
]

const activeMegaMenu = ref<string | null>(null)
const isSearchOpen = ref(false)
const searchQuery = ref('')

function openMega(label: string): void {
  const item = navItems.find((n) => n.label === label)
  activeMegaMenu.value = item?.columns ? label : null
}

function closeMenus(): void {
  activeMegaMenu.value = null
  isSearchOpen.value = false
}

function handleSearchSubmit(query: string): void {
  emit('search', query)
  isSearchOpen.value = false
}

function onKeyDown(event: KeyboardEvent): void {
  if (event.key === 'Escape') {
    closeMenus()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown)
})
</script>

<template>
  <header class="site-header" @mouseleave="activeMegaMenu = null">
    <div class="site-header__announcement">
      <div class="container site-header__announcement-inner">
        <span>1.500 TL ve üzeri siparişlerde ücretsiz kargo</span>
        <span class="site-header__announcement-code">Örnek Kampanya: BOTANICA10</span>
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
            <AppIcon name="search" :size="19" />
          </button>
        </div>

        <NuxtLink to="/" class="site-header__brand" aria-label="Atelier Botanica Ana Sayfa">
          <span class="site-header__logo">ATELIER BOTANICA</span>
          <span class="site-header__sub">DEPUIS 1895</span>
        </NuxtLink>

        <div class="site-header__right">
          <NuxtLink to="/stores" class="site-header__text-link">Mağazalar</NuxtLink>
          <NuxtLink to="/account/favorites" class="site-header__icon-btn" aria-label="Favorilerim">
            <AppIcon name="heart" :size="19" />
            <span v-if="favoriteCount > 0" class="site-header__count">{{ favoriteCount }}</span>
          </NuxtLink>
          <button
            type="button"
            class="site-header__icon-btn"
            :aria-label="isAuthenticated ? `Hesabım (${userName})` : 'Giriş Yap'"
            @click="emit('openAuth')"
          >
            <AppIcon name="user" :size="19" />
          </button>
          <button
            type="button"
            class="site-header__icon-btn"
            aria-label="Sepetim"
            @click="emit('openCart')"
          >
            <AppIcon name="bag" :size="19" />
            <span class="site-header__count" data-testid="header-cart-count">{{ cartCount }}</span>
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
              class="site-header__nav-link"
              :class="{ 'is-active': activeMegaMenu === item.label }"
            >
              {{ item.label }}
            </NuxtLink>
          </div>
        </div>
      </nav>
    </div>

    <div v-if="isSearchOpen" class="site-header__search-panel">
      <div class="container site-header__search-inner">
        <SearchBar v-model="searchQuery" @submit="handleSearchSubmit" />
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

    <div
      v-if="activeMegaMenu"
      class="site-header__mega"
      role="region"
      :aria-label="`${activeMegaMenu} alt menüsü`"
    >
      <div class="container site-header__mega-grid">
        <template v-for="item in navItems" :key="item.label">
          <template v-if="item.label === activeMegaMenu && item.columns">
            <div v-for="col in item.columns" :key="col.title" class="site-header__mega-col">
              <h3 class="site-header__mega-title">{{ col.title }}</h3>
              <ul class="site-header__mega-list">
                <li v-for="link in col.links" :key="link.to">
                  <NuxtLink :to="link.to" class="site-header__mega-link" @click="closeMenus">
                    {{ link.label }}
                  </NuxtLink>
                </li>
              </ul>
            </div>
            <div v-if="item.promoTitle && item.promoLink" class="site-header__mega-promo">
              <p class="site-header__mega-promo-label">Öne Çıkan</p>
              <p class="site-header__mega-promo-title">{{ item.promoTitle }}</p>
              <NuxtLink :to="item.promoLink" class="site-header__mega-promo-cta" @click="closeMenus">
                Keşfet
              </NuxtLink>
            </div>
          </template>
        </template>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: relative;
  z-index: var(--z-header);
  background-color: var(--color-bg-header);
  color: var(--color-text-inverse);
}

.site-header__announcement {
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
  gap: var(--space-2);
  padding-top: 6px;
  padding-bottom: 6px;
}

.site-header__announcement-code {
  color: var(--color-accent-gold);
  font-weight: 500;
  letter-spacing: 0.06em;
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
  gap: var(--space-3);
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
  font-size: 15px;
  letter-spacing: 0.12em;
  white-space: nowrap;
}

@media (min-width: 768px) {
  .site-header__logo {
    font-size: 24px;
    letter-spacing: 0.16em;
  }
}

.site-header__sub {
  font-size: 9px;
  letter-spacing: 0.24em;
  color: var(--color-accent-gold);
}

.site-header__icon-btn {
  position: relative;
  background: transparent;
  border: 0;
  color: var(--color-text-inverse);
  cursor: pointer;
  padding: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.site-header__count {
  position: absolute;
  top: 0;
  right: -2px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 9999px;
  background-color: var(--color-accent-gold);
  color: var(--color-bg-announcement);
  font-size: 10px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.site-header__text-link {
  display: none;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: rgba(255, 255, 255, 0.82);
}

.site-header__text-link:hover {
  color: var(--color-text-inverse);
}

@media (min-width: 1024px) {
  .site-header__text-link {
    display: inline-block;
  }
}

.site-header__hamburger {
  display: inline-flex;
}

@media (min-width: 768px) {
  .site-header__hamburger {
    display: none;
  }
}

.site-header__nav {
  display: none;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

@media (min-width: 768px) {
  .site-header__nav {
    display: block;
  }
}

.site-header__nav-inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-4);
  min-height: 52px;
  align-items: center;
}

@media (min-width: 1024px) {
  .site-header__nav-inner {
    gap: var(--space-6);
  }
}

.site-header__nav-link {
  display: inline-flex;
  align-items: center;
  height: 44px;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-text-inverse);
  transition: color var(--transition-fast);
}

@media (min-width: 1024px) {
  .site-header__nav-link {
    font-size: 12px;
    letter-spacing: 0.12em;
  }
}

.site-header__nav-link:hover,
.site-header__nav-link.is-active {
  color: var(--color-accent-gold);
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

.site-header__mega {
  position: absolute;
  left: 0;
  right: 0;
  background-color: var(--color-bg-header);
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  padding: var(--space-8) 0;
  z-index: var(--z-dropdown);
}

.site-header__mega-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-6);
}

.site-header__mega-col {
  border-right: 1px solid rgba(255, 255, 255, 0.12);
  padding-right: var(--space-4);
}

.site-header__mega-title {
  font-family: var(--font-body);
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--color-accent-gold);
  margin-bottom: var(--space-3);
}

.site-header__mega-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.site-header__mega-link {
  font-size: var(--text-sm);
  color: rgba(255, 255, 255, 0.85);
}

.site-header__mega-link:hover {
  color: var(--color-text-inverse);
  text-decoration: underline;
}

.site-header__mega-promo {
  background-color: rgba(255, 255, 255, 0.05);
  padding: var(--space-5);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.site-header__mega-promo-label {
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--color-accent-gold);
  margin: 0;
}

.site-header__mega-promo-title {
  font-family: var(--font-heading);
  font-size: 22px;
  margin: var(--space-2) 0 var(--space-4);
}

.site-header__mega-promo-cta {
  align-self: flex-start;
  padding: 8px 18px;
  border: 1px solid var(--color-text-inverse);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.14em;
}
</style>
