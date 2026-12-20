<script setup lang="ts">
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import CollectionHero from '~/components/organisms/CollectionHero.vue'
import EditorialSection from '~/components/organisms/EditorialSection.vue'
import StoryTimeline, { type TimelineMilestone } from '~/components/organisms/StoryTimeline.vue'
import Breadcrumb from '~/components/molecules/Breadcrumb.vue'

definePageMeta({
  layout: false
})

const title = 'Hakkımızda | Atelier Botanica'
const description =
  '1895 eczacılık mirasından ilham alan Atelier Botanica’nın hikayesi, formülasyon felsefesi ve sürdürülebilirlik yaklaşımı.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
  ogImage: '/images/banners/hero-1.jpg'
})

const milestones: TimelineMilestone[] = [
  {
    year: '1895',
    title: 'İlk Eczane Laboratuvarı',
    description:
      'İstanbul’da kurulan laboratuvarda bitkisel özler ve esansiyel yağlarla ilk kolonya ve bakım formülleri geliştirildi.'
  },
  {
    year: '1938',
    title: 'İmza Kolonya Geleneği',
    description:
      'Lavanta ve turunçgil notalarını harmanlayan klasik kolonya serileri günlük bakım ritüelinin parçası haline geldi.'
  },
  {
    year: '2013',
    title: 'Koleksiyonların Doğuşu',
    description:
      'İstanbul, Pera ve Çırağan gibi kültürel mirastan ilham alan ev kokusu ve parfüm koleksiyonları oluşturuldu.'
  },
  {
    year: '2026',
    title: 'Sürdürülebilir Botanik Atölye',
    description:
      'Refill şişeler, geri dönüştürülebilir cam ambalajlar ve temiz içerikli formüllerle geleceğe taşınıyor.'
  }
]
</script>

<template>
  <DefaultPageShell>
    <CollectionHero
      eyebrow="1895 Mirası"
      title="Hikayemiz ve Felsefemiz"
      description="Eczacılık geleneğini modern parfümeri sanatı ve botanik bilimle buluşturuyoruz."
      image="/images/banners/hero-1.jpg"
    />

    <div class="container static-page">
      <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Hakkımızda' }]" />

      <EditorialSection
        eyebrow="Zanaat & Bilim"
        title="Doğadan İlham Alan Formüller"
        :paragraphs="[
          'Atelier Botanica, her bir kokuyu yalnızca bir parfüm olarak değil; mekanlara, anılara ve ritüellere eşlik eden duyusal bir deneyim olarak tasarlar.',
          'Paraben, mineral yağ ve sentetik renklendirici içermeyen formüllerimiz; yüksek kaliteli esansiyel yağlar ve özenle seçilmiş bitkisel özlerle hazırlanır.'
        ]"
        image="/images/products/perfume-1.jpg"
      />

      <StoryTimeline :milestones="milestones" />
    </div>
  </DefaultPageShell>
</template>

<style scoped>
.static-page {
  padding-top: var(--space-6);
  padding-bottom: var(--space-12);
}
</style>
