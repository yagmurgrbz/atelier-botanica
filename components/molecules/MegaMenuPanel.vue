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

      <NuxtLink
        v-if="item.promoTitle && item.promoLink"
        :to="item.promoLink"
        class="mega-panel__promo"
        @click="emit('navigate')"
      >
        <div v-if="item.promoImage" class="mega-panel__promo-media">
          <img :src="item.promoImage" :alt="item.promoTitle" class="mega-panel__promo-img" />
        </div>
        <div class="mega-panel__promo-body">
          <p class="mega-panel__promo-label">{{ item.promoLabel || 'Öne Çıkan' }}</p>
          <p class="mega-panel__promo-title">{{ item.promoTitle }}</p>
          <span class="mega-panel__promo-cta">Keşfet →</span>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.mega-panel {
  position: absolute;
  left: 0;
  right: 0;
  background-color: var(--color-bg-surface);
  border-top: 2px solid var(--color-accent-gold);
  border-bottom: 1px solid var(--color-border);
  padding: var(--space-8) 0;
  z-index: var(--z-dropdown);
  box-shadow: 0 14px 34px rgba(31, 27, 31, 0.1);
}

.mega-panel__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: var(--space-6);
  align-items: start;
}

.mega-panel__col {
  border-right: 1px solid var(--color-border);
  padding-right: var(--space-5);
}

.mega-panel__title {
  font-family: var(--font-body);
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--color-accent-gold-text);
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
  color: var(--color-text-secondary);
  transition: color var(--transition-fast);
}

.mega-panel__link:hover,
.mega-panel__link:focus-visible {
  color: var(--color-accent-hover);
  text-decoration: underline;
  outline: none;
}

.mega-panel__promo {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-subtle);
  overflow: hidden;
  transition: border-color var(--transition-fast);
}

.mega-panel__promo:hover {
  border-color: var(--color-text-primary);
}

.mega-panel__promo-media {
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background-color: var(--color-bg-product);
}

.mega-panel__promo-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.35s ease;
}

.mega-panel__promo:hover .mega-panel__promo-img {
  transform: scale(1.04);
}

.mega-panel__promo-body {
  padding: var(--space-4);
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
  font-size: 20px;
  color: var(--color-text-primary);
  margin: var(--space-1) 0 var(--space-2);
}

.mega-panel__promo-cta {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--color-text-primary);
}
</style>
