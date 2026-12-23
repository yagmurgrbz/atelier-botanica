<script setup lang="ts">
import { computed, ref } from 'vue'
import type { StoreLocation } from '~/types'
import AppBadge from '../atoms/AppBadge.vue'
import AppIcon from '../atoms/AppIcon.vue'
import EmptyState from '../molecules/EmptyState.vue'

interface Props {
  stores: StoreLocation[]
}

const props = defineProps<Props>()

const selectedCity = ref('')
const searchQuery = ref('')

const cities = computed(() => Array.from(new Set(props.stores.map((s) => s.city))))

const filteredStores = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return props.stores.filter((s) => {
    const cityMatch = !selectedCity.value || s.city === selectedCity.value
    const queryMatch =
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.city.toLowerCase().includes(q) ||
      s.district.toLowerCase().includes(q) ||
      s.address.toLowerCase().includes(q)
    return cityMatch && queryMatch
  })
})
</script>

<template>
  <section class="store-locator" aria-label="Mağazalarımız">
    <div class="store-locator__map" aria-hidden="true">
      <AppIcon name="map-pin" :size="40" />
    </div>

    <div class="store-locator__panel">
    <div class="store-locator__toolbar">
      <p class="store-locator__count">
        <AppIcon name="map-pin" :size="14" />
        <span>Konumunuz: tüm şehirler</span>
      </p>
      <p class="store-locator__count">
        Toplam Mağaza Sayısı: <strong>{{ filteredStores.length }}</strong>
      </p>
    </div>

    <input
      v-model="searchQuery"
      type="search"
      class="store-locator__search"
      placeholder="Başka bir konum seçin"
      aria-label="Mağaza ara"
    />

    <ul class="store-locator__cities">
      <li v-for="city in cities" :key="city">
        <button
          type="button"
          class="store-locator__city"
          :aria-expanded="selectedCity === city"
          @click="selectedCity = selectedCity === city ? '' : city"
        >
          <span class="store-locator__mark" aria-hidden="true">A</span>
          <span>Atelier Botanica {{ city }}</span>
          <AppIcon name="chevron-right" :size="14" />
        </button>
      </li>
    </ul>

    <EmptyState
      v-if="filteredStores.length === 0"
      title="Mağaza bulunamadı"
      description="Seçilen şehir için kayıtlı mağaza bulunmamaktadır."
    />

    <div v-else-if="selectedCity || searchQuery" class="store-locator__grid">
      <article v-for="store in filteredStores" :key="store.id" class="store-card">
        <div class="store-card__head">
          <h2 class="store-card__name">{{ store.name }}</h2>
          <AppBadge v-if="store.isFlagship" variant="gold">Flagship</AppBadge>
        </div>
        <p class="store-card__city">{{ store.district }}, {{ store.city }}</p>
        <p class="store-card__line">
          <AppIcon name="map-pin" :size="16" />
          <span>{{ store.address }}</span>
        </p>
        <p class="store-card__line">Tel: {{ store.phone }}</p>
        <div class="store-card__footer">
          <p class="store-card__hours">Çalışma Saatleri: {{ store.workingHours }}</p>
          <a
            :href="`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(store.address + ', ' + store.city)}`"
            target="_blank"
            rel="noopener noreferrer"
            class="store-card__directions"
          >
            Yol Tarifi →
          </a>
        </div>
      </article>
    </div>
    </div>
  </section>
</template>

<style scoped>
.store-locator {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-6);
}

.store-locator__map {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 220px;
  background-color: #eef0ee;
  color: var(--color-text-muted);
}

@media (min-width: 1024px) {
  .store-locator {
    grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  }

  .store-locator__map {
    min-height: 620px;
  }
}

.store-locator__toolbar {
  display: flex;
  justify-content: space-between;
  gap: var(--space-3);
  margin-bottom: var(--space-4);
  font-size: var(--text-sm);
}

.store-locator__count {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0;
}

.store-locator__search {
  width: 100%;
  height: 44px;
  padding: 0 var(--space-3);
  margin-bottom: var(--space-4);
  border: 1px solid var(--color-border);
}

.store-locator__cities {
  list-style: none;
  padding: 0;
  margin: 0 0 var(--space-4);
}

.store-locator__city {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: var(--space-3);
  width: 100%;
  padding: var(--space-3) 0;
  border: 0;
  border-bottom: 1px solid var(--color-border);
  background: transparent;
  text-align: left;
  text-transform: uppercase;
  font-size: var(--text-xs);
  cursor: pointer;
}

.store-locator__mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  background-color: #000000;
  color: #ffffff;
  font-family: var(--font-heading);
  font-size: 18px;
}

.store-locator__grid {
  display: grid;
  gap: var(--space-4);
}

.store-card {
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
  padding: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.store-card__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-2);
}

.store-card__name {
  font-size: var(--text-lg);
  color: var(--color-text-primary);
}

.store-card__city {
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-accent-gold);
}

.store-card__line {
  display: flex;
  align-items: flex-start;
  gap: var(--space-2);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.5;
}

.store-card__footer {
  margin-top: auto;
  padding-top: var(--space-3);
  border-top: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
}

.store-card__hours {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.store-card__directions {
  font-size: var(--text-xs);
  font-weight: 500;
  color: var(--color-accent-gold);
  white-space: nowrap;
}

.store-card__directions:hover {
  text-decoration: underline;
}
</style>
