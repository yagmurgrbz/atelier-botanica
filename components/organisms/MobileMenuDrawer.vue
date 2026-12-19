<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import AppIcon from '../atoms/AppIcon.vue'

interface Props {
  isOpen: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  close: []
  openAuth: []
}>()

const categories = [
  { label: 'Parfüm', to: '/category/parfum' },
  { label: 'Kolonya', to: '/category/kolonya' },
  { label: 'Ev İçin', to: '/category/ev-kokulari' },
  { label: 'Banyo & Vücut', to: '/category/banyo-vucut' },
  { label: 'Hediye Setleri', to: '/category/hediye-setleri' },
  { label: 'Koleksiyonlar', to: '/collections/istanbul' },
  { label: 'Kampanyalar', to: '/campaigns' },
  { label: 'Mağazalarımız', to: '/stores' }
]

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
    <div v-if="isOpen" class="mobile-backdrop" @click.self="emit('close')">
      <aside class="mobile-nav" role="dialog" aria-modal="true" aria-label="Mobil Menü">
        <header class="mobile-nav__header">
          <div class="mobile-nav__auth">
            <button type="button" class="mobile-nav__auth-btn" @click="emit('openAuth'); emit('close')">
              Giriş Yap / Üye Ol
            </button>
          </div>
          <button type="button" class="mobile-nav__close" aria-label="Menüyü kapat" @click="emit('close')">
            <AppIcon name="close" :size="20" />
          </button>
        </header>

        <nav class="mobile-nav__list" aria-label="Mobil Kategoriler">
          <NuxtLink
            v-for="cat in categories"
            :key="cat.to"
            :to="cat.to"
            class="mobile-nav__item"
            @click="emit('close')"
          >
            <span>{{ cat.label }}</span>
            <AppIcon name="chevron-right" :size="16" />
          </NuxtLink>
        </nav>

        <footer class="mobile-nav__footer">
          <NuxtLink to="/faq" class="mobile-nav__sublink" @click="emit('close')">Yardım & SSS</NuxtLink>
          <NuxtLink to="/contact" class="mobile-nav__sublink" @click="emit('close')">İletişim</NuxtLink>
        </footer>
      </aside>
    </div>
  </Teleport>
</template>

<style scoped>
.mobile-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.45);
  z-index: var(--z-drawer);
  display: flex;
}

.mobile-nav {
  width: 288px;
  height: 100%;
  background-color: var(--color-bg-surface);
  display: flex;
  flex-direction: column;
}

.mobile-nav__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-4);
  background-color: var(--color-bg-header);
  color: var(--color-text-inverse);
}

.mobile-nav__auth-btn {
  border: 0;
  background: transparent;
  color: var(--color-text-inverse);
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  cursor: pointer;
}

.mobile-nav__close {
  border: 0;
  background: transparent;
  color: var(--color-text-inverse);
  cursor: pointer;
}

.mobile-nav__list {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

.mobile-nav__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px var(--space-4);
  border-bottom: 1px solid var(--color-border);
  font-size: var(--text-sm);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.mobile-nav__footer {
  padding: var(--space-4);
  border-top: 1px solid var(--color-border);
  display: flex;
  gap: var(--space-4);
}

.mobile-nav__sublink {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
</style>
