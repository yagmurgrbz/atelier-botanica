<script setup lang="ts">
import { titleLang, type NavMenuItem } from '~/utils/navigationData'
import AppImage from '../atoms/AppImage.vue'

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
        <h3 class="mega-panel__title" :lang="titleLang(col.title)">
          <NuxtLink v-if="col.to" :to="col.to" class="mega-panel__title-link" @click="emit('navigate')">
            {{ col.title }}
          </NuxtLink>
          <template v-else>{{ col.title }}</template>
        </h3>
        <ul class="mega-panel__list">
          <li v-for="link in col.links" :key="link.to + link.label">
            <NuxtLink :to="link.to" class="mega-panel__link" @click="emit('navigate')">
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </div>

      <NuxtLink
        v-if="item.promoImage && item.promoTitle && item.promoLink"
        :to="item.promoLink"
        class="mega-panel__promo"
        @click="emit('navigate')"
      >
        <AppImage :src="item.promoImage" :alt="item.promoTitle" loading="eager" class="mega-panel__promo-img" />
        <p class="mega-panel__promo-title">{{ item.promoTitle }}</p>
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
  color: var(--color-text-primary);
  padding: var(--space-8) 0;
  z-index: var(--z-dropdown);
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.14);
  max-height: calc(100vh - 200px);
  overflow-y: auto;
}

.mega-panel__grid {
  display: flex;
  align-items: stretch;
}

.mega-panel__col {
  flex: 0 1 260px;
  min-width: 0;
  padding: 0 var(--space-6);
  border-right: 1px solid var(--color-border);
}

.mega-panel__col:first-child {
  padding-left: 0;
}

.mega-panel__col:last-child {
  border-right: 0;
}

.mega-panel__title {
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 600;
  text-transform: uppercase;
  margin-bottom: var(--space-4);
}

.mega-panel__list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.mega-panel__link {
  font-size: 13px;
}

.mega-panel__title-link:hover,
.mega-panel__link:hover,
.mega-panel__link:focus-visible {
  text-decoration: underline;
}

.mega-panel__promo {
  flex: 0 0 280px;
  align-self: flex-start;
  margin-left: auto;
}

.mega-panel__promo-img {
  width: 100%;
}

.mega-panel__promo-title {
  font-size: 13px;
  margin: var(--space-2) 0 0;
  text-align: center;
}
</style>
