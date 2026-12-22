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
    title: 'Başlangıç',
    description:
      'İstanbul Beyoğlu’nda kurulan ilk eczane laboratuvarında bitkisel özler ve esansiyel yağlarla kişiye özel formüller geliştirildi.'
  },
  {
    year: '1920',
    title: 'Çıraklık',
    description:
      'Genç kimyager ve eczacılar laboratuvar tezgahında aktif içeriklerin saflığı ve botanik denge üzerine ustalaşmaya başladı.'
  },
  {
    year: '1936',
    title: 'Ortaklık',
    description:
      'Ustalık ve bilimsel formülasyon deneyiminin birleşmesiyle laboratuvar Türkiye’nin öncü koku ve bakım atölyesine dönüştü.'
  },
  {
    year: '1938',
    title: 'Efsanevi Lavanta',
    description:
      'Akdeniz lavantası ve turunçgil notalarını harmanlayan imza kolonya serisi nesiller boyu süren bir geleneğin temeli oldu.'
  },
  {
    year: '1939',
    title: 'Devir ve Modernleşme',
    description:
      'Artan formül arşivi standartlaştırılarak hem günlük bakım ürünleri hem de özel parfüm reçeteleri kayıt altına alındı.'
  },
  {
    year: '2026',
    title: 'Sürdürülebilir Botanik Atölye',
    description:
      'Refill şişeler, geri dönüştürülebilir cam ambalajlar ve temiz içerikli formüllerle 130 yıllık mirası geleceğe taşıyoruz.'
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
        title="Eczacılık Geleneğinden Gelen Formüller"
        :paragraphs="[
          'Atelier Botanica, her bir kokuyu yalnızca bir parfüm olarak değil; mekanlara, anılara ve ritüellere eşlik eden duyusal bir deneyim olarak tasarlar.',
          'Paraben, mineral yağ ve sentetik renklendirici içermeyen formüllerimiz; yüksek kaliteli esansiyel yağlar ve özenle seçilmiş bitkisel özlerle hazırlanır.'
        ]"
        image="/images/products/perfume-1.jpg"
      />

      <EditorialSection
        eyebrow="Her İçeriğin Bir Amacı Var"
        title="1.500.000+ Formül Arşiviyle %100 Güven ve Şeffaflık"
        :paragraphs="[
          'Arşivimizdeki yüz yılı aşkın formülasyon birikimi, aktif bileşenlerin doğadan geldiği saflıkla cilde uyumlu hale getirilmesini sağlar.',
          'Tüm ürünlerimizde içerik şeffaflığını esas alıyor; temiz, vegan ve mikroplastiksiz formüllerle günlük bakım ritüelinizi destekliyoruz.'
        ]"
        image="/images/products/cologne-1.jpg"
        :reverse="true"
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
