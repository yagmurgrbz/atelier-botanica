<script setup lang="ts">
interface BrandPillar {
  id: string
  eyebrow: string
  title: string
  to: string
  cta: string
}

const pillars: BrandPillar[] = [
  { id: 'stores', eyebrow: 'Mağaza Bul', title: 'Mağaza Bulucu', to: '/stores', cta: 'Keşfet' },
  { id: 'heritage', eyebrow: '1895’ten Beri', title: 'Hikayemiz', to: '/about', cta: 'Devamını oku' },
  { id: 'sustainability', eyebrow: 'Taahhüdümüz', title: 'Sürdürülebilirlik', to: '/sustainability', cta: 'Daha fazla bilgi' },
  { id: 'faq', eyebrow: 'Sıkça Sorulan Sorular', title: 'SSS', to: '/faq', cta: 'Devamını oku' }
]
</script>

<template>
  <section class="container brand-pillars" aria-label="Atelier Botanica Dünyası">
    <NuxtLink v-for="pillar in pillars" :key="pillar.id" :to="pillar.to" class="pillar-card">
      <span class="pillar-card__eyebrow">{{ pillar.eyebrow }}</span>
      <span class="pillar-card__title">{{ pillar.title }}</span>
      <span class="pillar-card__cta">{{ pillar.cta }}</span>
    </NuxtLink>
  </section>
</template>

<style scoped>
.brand-pillars {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-5) var(--space-8);
  padding-top: var(--space-10);
  padding-bottom: var(--space-10);
}

@media (min-width: 768px) {
  .brand-pillars {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.pillar-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-4) 0 var(--space-5);
  border-bottom: 1px solid var(--color-border);
}

.pillar-card__eyebrow {
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #963041;
}

.pillar-card__title {
  font-family: var(--font-heading);
  font-size: 28px;
  color: var(--color-text-primary);
}

.pillar-card__cta {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}

.pillar-card:hover .pillar-card__cta {
  text-decoration: underline;
}
</style>
