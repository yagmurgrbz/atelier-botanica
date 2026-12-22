<script setup lang="ts">
import type { NavMenuItem } from '~/utils/navigationData'

interface Props {
  item: NavMenuItem | null
}

defineProps<Props>()

const emit = defineEmits<{
  navigate: []
  close: []
}>()
</script>

<template>
  <div
    v-if="item?.columns?.length"
    class="mega-panel"
    role="region"
    :aria-label="`${item.label} alt menüsü`"
    @keydown.escape.stop="emit('close')"
  >
    <div class="container mega-panel__grid">
      <div v-for="col in item.columns" :key="col.title" class="mega-panel__col">
        <h3 class="mega-panel__title">{{ col.title }}</h3>
        <ul class="mega-panel__list">
          <li v-for="link in col.links" :key="link.to + link.label">
            <NuxtLink :to="link.to" class="mega-panel__link" @click="emit('navigate')">
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </div>

      <div v-if="item.promoTitle && item.promoLink" class="mega-panel__promo">
        <p class="mega-panel__promo-label">{{ item.promoLabel || 'Öne Çıkan' }}</p>
        <p class="mega-panel__promo-title">{{ item.promoTitle }}</p>
        <NuxtLink :to="item.promoLink" class="mega-panel__promo-cta" @click="emit('navigate')">
          Keşfet
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.mega-panel {
  position: absolute;
  left: 0;
  right: 0;
  background-color: var(--color-bg-header);
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  padding: var(--space-8) 0;
  z-index: var(--z-dropdown);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.24);
}

.mega-panel__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: var(--space-6);
}

.mega-panel__col {
  border-right: 1px solid rgba(255, 255, 255, 0.12);
  padding-right: var(--space-4);
}

.mega-panel__title {
  font-family: var(--font-body);
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--color-accent-gold);
  margin-bottom: var(--space-3);
}

.mega-panel__list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.mega-panel__link {
  font-size: var(--text-sm);
  color: rgba(255, 255, 255, 0.85);
  transition: color var(--transition-fast);
}

.mega-panel__link:hover,
.mega-panel__link:focus-visible {
  color: var(--color-text-inverse);
  text-decoration: underline;
  outline: none;
}

.mega-panel__promo {
  background-color: rgba(255, 255, 255, 0.05);
  padding: var(--space-5);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.mega-panel__promo-label {
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--color-accent-gold);
  margin: 0;
}

.mega-panel__promo-title {
  font-family: var(--font-heading);
  font-size: 22px;
  margin: var(--space-2) 0 var(--space-4);
}

.mega-panel__promo-cta {
  align-self: flex-start;
  padding: 8px 18px;
  border: 1px solid var(--color-text-inverse);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--color-text-inverse);
  transition: background-color var(--transition-fast), color var(--transition-fast);
}

.mega-panel__promo-cta:hover,
.mega-panel__promo-cta:focus-visible {
  background-color: var(--color-text-inverse);
  color: var(--color-bg-header);
  outline: none;
}
</style>
