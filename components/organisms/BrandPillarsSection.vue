<script setup lang="ts">
import AppIcon from '~/components/atoms/AppIcon.vue'

interface BrandPillar {
  id: string
  eyebrow: string
  title: string
  description: string
  to: string
  cta: string
  image: string
}

const pillars: BrandPillar[] = [
  {
    id: 'stores',
    eyebrow: 'Mağaza Bul',
    title: 'Mağaza Bulucu',
    description:
      'Türkiye genelindeki 12 butik ve tarihi konsept mağazamızda kokularımızı yerinde deneyimleyin.',
    to: '/stores',
    cta: 'Mağazaları Gör',
    image: '/images/banners/hero-1.jpg'
  },
  {
    id: 'heritage',
    eyebrow: '1895’ten Beri',
    title: 'Hikayemiz',
    description:
      'Beyoğlu’ndaki ilk eczane laboratuvarından günümüze uzanan 130 yıllık formülasyon mirası.',
    to: '/about',
    cta: 'Mirasımızı Keşfet',
    image: '/images/products/perfume-1.jpg'
  },
  {
    id: 'sustainability',
    eyebrow: 'Taahhüdümüz',
    title: 'Sürdürülebilirlik',
    description:
      'Cruelty-free içerikler, mağaza içi refill dolum istasyonları ve %78 daha az plastik yaklaşımı.',
    to: '/sustainability',
    cta: 'Taahhüdümüzü İncele',
    image: '/images/banners/hero-3.jpg'
  },
  {
    id: 'faq',
    eyebrow: 'Yardım Merkezi',
    title: 'Sıkça Sorulan Sorular',
    description:
      'Kargo, ücretsiz teslimat, iade koşulları ve refill kullanımı hakkında tüm sorularınızın yanıtları.',
    to: '/faq',
    cta: 'Soruları İncele',
    image: '/images/products/candle-2.jpg'
  }
]
</script>

<template>
  <section class="container brand-pillars" aria-label="Atelier Botanica Dünyası">
    <div class="brand-pillars__head">
      <p class="brand-pillars__eyebrow">Atelier Botanica Deneyimi</p>
      <h2 class="brand-pillars__title">Mirasımız, Değerlerimiz ve Hizmetlerimiz</h2>
    </div>

    <div class="brand-pillars__grid">
      <NuxtLink
        v-for="pillar in pillars"
        :key="pillar.id"
        :to="pillar.to"
        class="pillar-card"
      >
        <div class="pillar-card__media">
          <img
            :src="pillar.image"
            :alt="pillar.title"
            class="pillar-card__img"
            loading="lazy"
          />
        </div>
        <div class="pillar-card__body">
          <p class="pillar-card__eyebrow">{{ pillar.eyebrow }}</p>
          <h3 class="pillar-card__title">{{ pillar.title }}</h3>
          <p class="pillar-card__desc">{{ pillar.description }}</p>
          <span class="pillar-card__cta">
            {{ pillar.cta }}
            <AppIcon name="chevron-right" :size="14" />
          </span>
        </div>
      </NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.brand-pillars {
  padding-top: var(--space-10);
  padding-bottom: var(--space-10);
}

.brand-pillars__head {
  text-align: center;
  margin-bottom: var(--space-8);
}

.brand-pillars__eyebrow {
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--color-accent-gold);
  margin-bottom: var(--space-2);
}

.brand-pillars__title {
  font-size: var(--text-2xl);
  color: var(--color-text-primary);
}

.brand-pillars__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-5);
}

@media (min-width: 640px) {
  .brand-pillars__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .brand-pillars__grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.pillar-card {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
  transition: transform 0.25s ease, border-color 0.25s ease;
}

.pillar-card:hover {
  transform: translateY(-3px);
  border-color: var(--color-border-strong);
}

.pillar-card__media {
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background-color: var(--color-bg-muted);
}

.pillar-card__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.pillar-card:hover .pillar-card__img {
  transform: scale(1.04);
}

.pillar-card__body {
  padding: var(--space-5);
  display: flex;
  flex-direction: column;
  flex: 1;
}

.pillar-card__eyebrow {
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-accent-gold);
  margin-bottom: var(--space-1);
}

.pillar-card__title {
  font-size: var(--text-lg);
  color: var(--color-text-primary);
  margin-bottom: var(--space-2);
}

.pillar-card__desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.6;
  margin-bottom: var(--space-4);
}

.pillar-card__cta {
  margin-top: auto;
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  font-size: var(--text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-primary);
}
</style>
