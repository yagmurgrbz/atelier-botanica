<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import AppIcon from '../atoms/AppIcon.vue'
import { useFocusTrap } from '~/utils/focusTrap'
import { DESKTOP_NAV_ITEMS } from '~/utils/navigationData'

interface Props {
  isOpen: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  close: []
  openAuth: []
}>()

const expandedLabel = ref<string | null>(null)

watch(
  () => props.isOpen,
  (open) => {
    if (!open) {
      expandedLabel.value = null
    }
  }
)

function toggleSection(label: string): void {
  expandedLabel.value = expandedLabel.value === label ? null : label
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
    <div v-if="isOpen" class="mobile-backdrop" @click.self="emit('close')">
      <aside
        ref="dialogRef"
        tabindex="-1"
        class="mobile-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Mobil Menü"
      >
        <header class="mobile-nav__header">
          <div class="mobile-nav__auth">
            <button
              type="button"
              class="mobile-nav__auth-btn"
              @click="emit('openAuth'); emit('close')"
            >
              Giriş Yap / Üye Ol
            </button>
          </div>
          <button
            type="button"
            class="mobile-nav__close"
            aria-label="Menüyü kapat"
            @click="emit('close')"
          >
            <AppIcon name="close" :size="20" />
          </button>
        </header>

        <nav class="mobile-nav__list" aria-label="Mobil Kategoriler">
          <div v-for="item in DESKTOP_NAV_ITEMS" :key="item.label" class="mobile-nav__group">
            <NuxtLink
              v-if="!item.columns?.length"
              :to="item.to"
              class="mobile-nav__item"
              @click="emit('close')"
            >
              <span>{{ item.label }}</span>
              <AppIcon name="chevron-right" :size="16" />
            </NuxtLink>

            <template v-else>
              <button
                type="button"
                class="mobile-nav__item mobile-nav__accordion-btn"
                :aria-expanded="expandedLabel === item.label"
                @click="toggleSection(item.label)"
              >
                <span>{{ item.label }}</span>
                <AppIcon
                  name="chevron-right"
                  :size="16"
                  class="mobile-nav__chevron"
                  :class="{ 'is-expanded': expandedLabel === item.label }"
                />
              </button>

              <div v-if="expandedLabel === item.label" class="mobile-nav__panel">
                <NuxtLink :to="item.to" class="mobile-nav__all-link" @click="emit('close')">
                  Tümünü Gör ({{ item.label }})
                </NuxtLink>
                <div v-for="col in item.columns" :key="col.title" class="mobile-nav__col">
                  <p class="mobile-nav__col-title">{{ col.title }}</p>
                  <ul class="mobile-nav__sublist">
                    <li v-for="link in col.links" :key="link.to + link.label">
                      <NuxtLink :to="link.to" class="mobile-nav__subitem" @click="emit('close')">
                        {{ link.label }}
                      </NuxtLink>
                    </li>
                  </ul>
                </div>
              </div>
            </template>
          </div>
        </nav>

        <footer class="mobile-nav__footer">
          <NuxtLink to="/stores" class="mobile-nav__sublink" @click="emit('close')">
            Mağazalarımız
          </NuxtLink>
          <NuxtLink to="/faq" class="mobile-nav__sublink" @click="emit('close')">
            Yardım & SSS
          </NuxtLink>
          <NuxtLink to="/contact" class="mobile-nav__sublink" @click="emit('close')">
            İletişim
          </NuxtLink>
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
  width: min(320px, 88vw);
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
  font-size: var(--text-sm);
  letter-spacing: 0.06em;
  text-transform: uppercase;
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

.mobile-nav__group {
  border-bottom: 1px solid var(--color-border);
}

.mobile-nav__item {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px var(--space-4);
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-text-primary);
  text-align: left;
}

.mobile-nav__accordion-btn {
  border: 0;
  background: transparent;
  cursor: pointer;
}

.mobile-nav__chevron {
  transition: transform var(--transition-fast);
}

.mobile-nav__chevron.is-expanded {
  transform: rotate(90deg);
}

.mobile-nav__panel {
  background-color: var(--color-bg-subtle);
  padding: var(--space-2) var(--space-4) var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.mobile-nav__all-link {
  font-size: var(--text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-accent-primary);
  padding: var(--space-1) 0;
}

.mobile-nav__col-title {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-text-muted);
  margin: 0 0 var(--space-1);
}

.mobile-nav__sublist {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.mobile-nav__subitem {
  display: block;
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  padding: 2px 0;
}

.mobile-nav__subitem:hover {
  color: var(--color-text-primary);
}

.mobile-nav__footer {
  padding: var(--space-4);
  border-top: 1px solid var(--color-border);
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4);
  background-color: var(--color-bg-subtle);
}

.mobile-nav__sublink {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}
</style>
