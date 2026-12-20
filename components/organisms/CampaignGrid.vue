<script setup lang="ts">
import type { Campaign } from '~/types'
import AppBadge from '../atoms/AppBadge.vue'
import AppImage from '../atoms/AppImage.vue'
import AppButton from '../atoms/AppButton.vue'

interface Props {
  campaigns: Campaign[]
}

defineProps<Props>()
</script>

<template>
  <section class="campaign-grid" aria-label="Kampanyalar">
    <article v-for="camp in campaigns" :key="camp.id" class="campaign-card">
      <div class="campaign-card__media">
        <AppBadge variant="gold" class="campaign-card__badge">{{ camp.discountLabel }}</AppBadge>
        <AppImage :src="camp.bannerImage" :alt="camp.title" aspect-ratio="16 / 9" />
      </div>
      <div class="campaign-card__body">
        <h2 class="campaign-card__title">{{ camp.title }}</h2>
        <p class="campaign-card__desc">{{ camp.description }}</p>
        <p class="campaign-card__valid">Son Geçerlilik: {{ camp.validUntil }}</p>
        <NuxtLink to="/category/hediye-setleri" class="campaign-card__cta">
          <AppButton variant="outline" size="sm">Ürünleri İncele</AppButton>
        </NuxtLink>
      </div>
    </article>
  </section>
</template>

<style scoped>
.campaign-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-6);
}

@media (min-width: 768px) {
  .campaign-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.campaign-card {
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
  display: flex;
  flex-direction: column;
}

.campaign-card__media {
  position: relative;
}

.campaign-card__badge {
  position: absolute;
  top: var(--space-3);
  left: var(--space-3);
  z-index: 2;
}

.campaign-card__body {
  padding: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  flex: 1;
}

.campaign-card__title {
  font-size: var(--text-xl);
  color: var(--color-text-primary);
}

.campaign-card__desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.6;
}

.campaign-card__valid {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  margin-top: auto;
  padding-top: var(--space-2);
}

.campaign-card__cta {
  margin-top: var(--space-3);
  align-self: flex-start;
}
</style>
