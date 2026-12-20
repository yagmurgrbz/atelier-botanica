<script setup lang="ts">
import { computed, ref } from 'vue'
import type { StoreLocation } from '~/types'
import AppBadge from '../atoms/AppBadge.vue'
import AppIcon from '../atoms/AppIcon.vue'
import FilterChip from '../molecules/FilterChip.vue'
import EmptyState from '../molecules/EmptyState.vue'

interface Props {
  stores: StoreLocation[]
}

const props = defineProps<Props>()

const selectedCity = ref('')

const cities = computed(() => Array.from(new Set(props.stores.map((s) => s.city))))

const filteredStores = computed(() =>
  selectedCity.value
    ? props.stores.filter((s) => s.city === selectedCity.value)
    : props.stores
)
</script>

<template>
  <section class="store-locator" aria-label="Mağazalarımız">
    <div class="store-locator__filters">
      <FilterChip
        label="Tüm Şehirler"
        value=""
        :active="selectedCity === ''"
        @toggle="selectedCity = ''"
      />
      <FilterChip
        v-for="city in cities"
        :key="city"
        :label="city"
        :value="city"
        :active="selectedCity === city"
        @toggle="selectedCity = selectedCity === $event ? '' : $event"
        @remove="selectedCity = ''"
      />
    </div>

    <EmptyState
      v-if="filteredStores.length === 0"
      title="Mağaza bulunamadı"
      description="Seçilen şehir için kayıtlı mağaza bulunmamaktadır."
    />

    <div v-else class="store-locator__grid">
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
        <p class="store-card__hours">Çalışma Saatleri: {{ store.workingHours }}</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.store-locator__filters {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-bottom: var(--space-6);
}

.store-locator__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);
}

@media (min-width: 768px) {
  .store-locator__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .store-locator__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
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

.store-card__hours {
  margin-top: auto;
  padding-top: var(--space-2);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}
</style>
