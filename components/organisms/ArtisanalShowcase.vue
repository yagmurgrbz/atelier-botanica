<script setup lang="ts">
const artisanalCards = [
  { num: 'No.1', to: '/product/prod-465' },
  { num: 'No.2', to: '/product/prod-467' },
  { num: 'No.3', to: '/product/prod-380' },
  { num: 'No.4', to: '/product/prod-382' },
  { num: 'No.5', to: '/product/prod-384' },
  { num: 'No.6', to: '/product/prod-386' },
  { num: 'No.7', to: '/product/prod-388' }
]
</script>

<template>
  <section class="artisanal-showcase" aria-label="Parfum Artisanal Koleksiyonu">
    <div class="container artisanal-showcase__grid">
      <div class="artisanal-showcase__intro">
        <p class="artisanal-showcase__eyebrow">PARFUM ARTISANAL</p>
        <h2 class="artisanal-showcase__title">
          Parfum<br><em>Artisanal</em>
        </h2>
        <p class="artisanal-showcase__desc">
          Yüksek esans konsantrasyonuna sahip niş parfüm formülleriyle zamansız ve kişisel bir koku imzası.
        </p>
        <div class="artisanal-showcase__actions">
          <NuxtLink to="/collections/parfum-artisanal" class="artisanal-btn artisanal-btn--solid">
            Koleksiyonu Keşfedin
          </NuxtLink>
          <NuxtLink to="/collections/parfum-artisanal?volume=10&sort=price_asc" class="artisanal-btn artisanal-btn--outline">
            Seyahat Boylarını Keşfedin
          </NuxtLink>
        </div>
      </div>

      <div class="artisanal-showcase__cards">
        <NuxtLink
          v-for="card in artisanalCards"
          :key="card.num"
          :to="card.to"
          class="artisanal-card"
        >
          <span class="artisanal-card__num">{{ card.num }}</span>
          <span class="artisanal-card__meta">100 ml · 10 ml</span>
        </NuxtLink>
        <NuxtLink to="/product/prod-453" class="artisanal-card artisanal-card--travel">
          <span class="artisanal-card__eyebrow">SEYAHAT</span>
          <span class="artisanal-card__travel-title">Travel Case</span>
          <span class="artisanal-card__meta">Tümünü taşıyın →</span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.artisanal-showcase {
  background-color: var(--color-bg-artisanal);
  color: var(--color-text-artisanal);
  padding: var(--space-12) 0;
}

@media (min-width: 1280px) {
  .artisanal-showcase {
    padding: 96px 0;
  }
}

.artisanal-showcase__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-10);
  align-items: center;
}

@media (min-width: 1024px) {
  .artisanal-showcase__grid {
    grid-template-columns: 6fr 7fr;
    gap: 64px;
  }
}

.artisanal-showcase__eyebrow {
  font-size: 12px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  margin: 0 0 var(--space-3);
}

.artisanal-showcase__title {
  font-size: 48px;
  line-height: 0.95;
  margin-bottom: var(--space-5);
}

@media (min-width: 768px) {
  .artisanal-showcase__title {
    font-size: 60px;
  }
}

@media (min-width: 1280px) {
  .artisanal-showcase__title {
    font-size: 72px;
  }
}

.artisanal-showcase__desc {
  font-size: 16px;
  line-height: 1.6;
  max-width: 460px;
  margin: 0 0 var(--space-6);
  opacity: 0.9;
}

.artisanal-showcase__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}

.artisanal-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 50px;
  padding: 0 28px;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  border: 1px solid var(--color-text-artisanal);
}

.artisanal-btn--solid {
  background-color: var(--color-text-artisanal);
  color: var(--color-bg-artisanal);
}

.artisanal-btn--outline {
  background-color: transparent;
  color: var(--color-text-artisanal);
}

.artisanal-showcase__cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

@media (min-width: 768px) {
  .artisanal-showcase__cards {
    grid-template-columns: repeat(4, 1fr);
  }
}

.artisanal-card {
  height: 168px;
  border: 1px solid var(--color-border-artisanal);
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  transition: border-color var(--transition-fast), background-color var(--transition-fast);
}

.artisanal-card:hover {
  border-color: #ab6c39;
  background-color: rgba(255, 255, 255, 0.04);
}

.artisanal-card__num {
  font-family: var(--font-heading);
  font-size: 32px;
}

.artisanal-card__meta {
  font-size: 11px;
  opacity: 0.78;
}

.artisanal-card--travel {
  border-color: #ab6c39;
}

.artisanal-card__eyebrow {
  font-size: 10px;
  letter-spacing: 0.14em;
}

.artisanal-card__travel-title {
  font-family: var(--font-heading);
  font-size: 20px;
}
</style>
