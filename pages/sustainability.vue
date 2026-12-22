<script setup lang="ts">
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import CollectionHero from '~/components/organisms/CollectionHero.vue'
import EditorialSection from '~/components/organisms/EditorialSection.vue'
import Breadcrumb from '~/components/molecules/Breadcrumb.vue'
import AppButton from '~/components/atoms/AppButton.vue'

definePageMeta({
  layout: false
})

const title = 'Taahhüdümüz & Sürdürülebilirlik | Atelier Botanica'
const description =
  'Cruelty-free üretim, mağaza içi refill dolum istasyonları, cam şişe geri dönüşümü ve %78 daha az plastik kullanan sürdürülebilir ambalaj yaklaşımımız.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
  ogImage: '/images/banners/hero-3.jpg'
})

const pillars = [
  {
    eyebrow: 'Cruelty-Free',
    title: 'Doğaya Saygımız Tescillendi',
    description:
      'Kuruluşumuzdan bu yana tüm kozmetik ve kişisel bakım formüllerimizde hayvanlar üzerinde test yapmıyor, ham maddeden son ürüne kadar bağımsız denetim ilkelerine bağlı kalıyoruz.'
  },
  {
    eyebrow: 'Refill İstasyonları',
    title: 'Bitince Getirin Yeniden Dolduralım',
    description:
      'Kişiselleştirilebilir kolonya ve imza parfüm şişelerinizi mağaza içi dolum istasyonlarımızda yeniden doldurarak şişe, kapak ve karton atığını azaltıyoruz.'
  },
  {
    eyebrow: 'Geri Dönüşüm',
    title: 'Cam Şişelerimizi Yeniden Hayata Kazandırıyoruz',
    description:
      'Boşalan 50 ml ve 200 ml cam şişelerinizi mağazalarımızdaki geri dönüşüm noktalarına getirerek döngüsel cam ekonomisine ve refill kullanımına katkı sağlayabilirsiniz.'
  },
  {
    eyebrow: 'Temiz Formül',
    title: 'Temiz Gezegen ve Temiz Gelecek İçin Temiz Formül',
    description:
      'Vegan içerikli, zararlı kimyasallardan arındırılmış ve sıfır mikroplastik içeren formüllerimizle hem cildinizi hem ekosistemi koruyoruz.'
  }
]
</script>

<template>
  <DefaultPageShell>
    <CollectionHero
      eyebrow="Taahhüdümüz"
      title="Sürdürülebilirlik"
      description="Doğadan aldığımız ilhamı döngüsel ambalaj, temiz formülasyon ve refill kültürüyle geleceğe taşıyoruz."
      image="/images/banners/hero-3.jpg"
    />

    <div class="container sust-page">
      <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Sürdürülebilirlik' }]" />

      <div class="sust-page__pillars">
        <article v-for="pillar in pillars" :key="pillar.title" class="sust-card">
          <p class="sust-card__eyebrow">{{ pillar.eyebrow }}</p>
          <h2 class="sust-card__title">{{ pillar.title }}</h2>
          <p class="sust-card__desc">{{ pillar.description }}</p>
        </article>
      </div>

      <EditorialSection
        eyebrow="%78 Daha Az Plastik"
        title="Çok Sevdiğiniz Sabunlarımızı Daha Az Plastikle Üretiyoruz"
        :paragraphs="[
          'Sıvı Sabun Refill ambalajlarımız, iki adet standart 250 ml şişeye kıyasla %78 daha az plastik kullanılarak üretilmektedir.',
          'Mevcut cam şişelerinizi refill poşetleriyle doldurarak hem doğayı koruyabilir hem de uzun ömürlü kullanım avantajından yararlanabilirsiniz.'
        ]"
        image="/images/products/liquid-soap.jpg"
      />

      <div class="sust-page__cta">
        <NuxtLink to="/category/sivi-sabun-refill">
          <AppButton variant="dark" size="lg">Refill Ürünlerini Keşfet</AppButton>
        </NuxtLink>
      </div>
    </div>
  </DefaultPageShell>
</template>

<style scoped>
.sust-page {
  padding-top: var(--space-6);
  padding-bottom: var(--space-12);
}

.sust-page__pillars {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);
  margin: var(--space-8) 0;
}

@media (min-width: 768px) {
  .sust-page__pillars {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.sust-card {
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
  padding: var(--space-8) var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.sust-card:nth-child(2) {
  background-color: #faf8f7;
}

.sust-card:nth-child(4) {
  background-color: #e8ebc8;
  border-color: #d3d8a8;
}

.sust-card__eyebrow {
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--color-accent-gold);
  margin: 0;
}

.sust-card__title {
  font-size: var(--text-xl);
  color: var(--color-text-primary);
}

.sust-card__desc {
  font-size: var(--text-sm);
  line-height: 1.7;
  color: var(--color-text-secondary);
  margin: 0;
}

.sust-page__cta {
  display: flex;
  justify-content: center;
  margin-top: var(--space-6);
}
</style>
