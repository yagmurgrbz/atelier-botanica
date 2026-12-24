<script setup lang="ts">
import { computed, ref } from 'vue'
import type { PaginatedResponse, Product, ProductQueryParams } from '~/types'
import { useUiStore } from '~/stores/ui'
import { useCatalogStore } from '~/stores/catalog'
import { useCart } from '~/composables/useCart'
import { useFavorites } from '~/composables/useFavorites'
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import HeroCarousel from '~/components/organisms/HeroCarousel.vue'
import EditorialBannerSlider from '~/components/organisms/EditorialBannerSlider.vue'
import EditorialSplitSection from '~/components/organisms/EditorialSplitSection.vue'
import ProductCarousel from '~/components/organisms/ProductCarousel.vue'
import ArtisanalShowcase from '~/components/organisms/ArtisanalShowcase.vue'
import BrandPillarsSection from '~/components/organisms/BrandPillarsSection.vue'
import ScentFinderModal from '~/components/organisms/ScentFinderModal.vue'
import SeoTextBlock from '~/components/organisms/SeoTextBlock.vue'
import EmptyState from '~/components/molecules/EmptyState.vue'
import AppButton from '~/components/atoms/AppButton.vue'

definePageMeta({
  layout: false
})

const pageTitle = 'Atelier Botanica | Parfüm, Kolonya, Ev Kokuları ve Kişisel Bakım'
const pageDescription =
  '1895 eczacılık mirası ile imza parfümler, kolonyalar, mumlar ve ev kokuları.'

useSeoMeta({
  title: pageTitle,
  description: pageDescription,
  ogTitle: pageTitle,
  ogDescription: pageDescription,
  ogType: 'website',
  ogImage: '/images/banners/hero-1.jpg'
})

useHead({
  link: [
    {
      rel: 'preload',
      as: 'image',
      href: '/images/banners/hero-1.jpg',
      fetchpriority: 'high'
    }
  ]
})

const config = useRuntimeConfig()
const apiBase = config.public.apiBaseUrl

const uiStore = useUiStore()
const { addToCart } = useCart()
const { favoriteIds, toggleFavorite } = useFavorites()

const catalog = useCatalogStore()

const {
  error: bannersError,
  refresh: refreshBanners
} = await useAsyncData('catalog-banners', () => catalog.loadBanners())

type RecoTab = 'bestsellers' | 'newest' | 'gifts'
const activeTab = ref<RecoTab>('bestsellers')

const tabQueryMap: Record<RecoTab, ProductQueryParams> = {
  bestsellers: { sort: 'rating_desc', limit: 12, page: 1 },
  newest: { sort: 'newest', limit: 12, page: 1 },
  gifts: { category: 'hediye-setleri', sort: 'featured', limit: 12, page: 1 }
}

const {
  data: tabProductsRes,
  pending: productsLoading,
  error: productsError,
  refresh: refreshProducts
} = await useAsyncData(
  'home-reco-products',
  () =>
    $fetch<PaginatedResponse<Product>>(`${apiBase}/products`, {
      query: tabQueryMap[activeTab.value]
    }),
  {
    watch: [activeTab]
  }
)

const banners = computed(() => catalog.banners)
const tabProducts = computed(() => tabProductsRes.value?.data ?? [])

const editorialSlides = [
  {
    id: 'ed-1',
    title: 'Baharatlı Amber Koleksiyonu',
    description:
      'Tarçın, safran ve sıcak amber notalarıyla yaşam alanlarınıza sofistike bir kış atmosferi taşıyın.',
    lifestyleImage: '/images/banners/hero-2.jpg',
    productImage: '/images/products/candle-2.jpg',
    to: '/category/mumlar'
  },
  {
    id: 'ed-2',
    title: '1895 İmza Özleri',
    description:
      'Asırlık eczacılık formüllerinden ilham alan yüksek konsantrasyonlu parfüm seçkisi.',
    lifestyleImage: '/images/banners/hero-1.jpg',
    productImage: '/images/products/perfume-2.jpg',
    to: '/collections/1895'
  },
  {
    id: 'ed-3',
    title: 'Ev Atmosferi & Difüzörler',
    description:
      'Doğal rattan çubuklu oda kokuları ve ortam spreyleri ile kalıcı bir huzur alanı oluşturun.',
    lifestyleImage: '/images/banners/hero-3.jpg',
    productImage: '/images/products/diffuser-2.jpg',
    to: '/category/cubuklu-oda-kokusu'
  },
  {
    id: 'ed-4',
    title: 'Özel Tasarım Hediye Kutuları',
    description:
      'Parfüm, mum ve bakım ritüellerini bir araya getiren özel kutulu hediye setlerini keşfedin.',
    lifestyleImage: '/images/banners/hero-4.jpg',
    productImage: '/images/products/gift-set.jpg',
    to: '/category/hediye-setleri'
  }
]

function handleToggleFavorite(product: Product): void {
  toggleFavorite(product.id, product.title)
}

const scentFinderOpen = ref(false)
const floatingTabDismissed = ref(false)
</script>

<template>
  <DefaultPageShell>
    <div v-if="bannersError" class="container home-banner-error" role="alert">
      <EmptyState
        title="Vitrin bannerları yüklenemedi"
        description="Katalog sunucusuna bağlanırken bir sorun oluştu."
      >
        <template #action>
          <AppButton variant="outline" @click="refreshBanners()">Tekrar Dene</AppButton>
        </template>
      </EmptyState>
    </div>
    <HeroCarousel v-else :banners="banners" />

    <EditorialBannerSlider :slides="editorialSlides" />

    <EditorialSplitSection
      title="Hediye Sanatı"
      description="Sevdikleriniz için özenle hazırlanmış, imza kokularla dolu özel tasarım hediye kutularını keşfedin."
      image="/images/banners/hero-4.jpg"
      cta-label="Keşfet"
      cta-link="/category/hediye-setleri"
    />

    <EditorialSplitSection
      title="Aynı Gün Teslimat"
      description="İstanbul içi seçili siparişlerinizde, hafta içi saat 12:00’ye kadar verirseniz kokularınız aynı gün kurye ile kapınızda."
      image="/images/banners/hero-3.jpg"
      cta-label="Keşfet"
      cta-link="/shipping"
      reverse
    />

    <section class="container home-reco" aria-label="Öne Çıkan Ürünler">
      <div class="home-reco__head">
        <h2 class="home-reco__title">Yılbaşı Özel</h2>
        <div class="home-reco__tabs" role="tablist" aria-label="Ürün Kategorileri">
          <button
            type="button"
            role="tab"
            :aria-selected="activeTab === 'bestsellers'"
            class="home-reco__tab"
            :class="{ 'is-active': activeTab === 'bestsellers' }"
            @click="activeTab = 'bestsellers'"
          >
            Çok satanlar
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="activeTab === 'newest'"
            class="home-reco__tab"
            :class="{ 'is-active': activeTab === 'newest' }"
            @click="activeTab = 'newest'"
          >
            Yeni gelenler
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="activeTab === 'gifts'"
            class="home-reco__tab"
            :class="{ 'is-active': activeTab === 'gifts' }"
            @click="activeTab = 'gifts'"
          >
            Yılbaşı hediyeleri
          </button>
        </div>
      </div>

      <div v-if="productsError" role="alert">
        <EmptyState
          title="Ürün seçkisi yüklenemedi"
          description="Sunucu ile bağlantı kurulamadı. Lütfen tekrar deneyin."
        >
          <template #action>
            <AppButton variant="outline" @click="refreshProducts()">Tekrar Dene</AppButton>
          </template>
        </EmptyState>
      </div>

      <EmptyState
        v-else-if="!productsLoading && tabProducts.length === 0"
        title="Bu sekmede ürün bulunamadı"
        description="Diğer sekmelere veya tüm kategorilere göz atabilirsiniz."
      />

      <ProductCarousel
        v-else
        title="Yılbaşı Özel"
        hide-title
        wide
        boxed
        :products="tabProducts"
        :favorite-ids="favoriteIds"
        @add-to-cart="addToCart($event)"
        @quick-view="uiStore.openQuickView($event)"
        @toggle-favorite="handleToggleFavorite($event)"
      />

      <div class="home-reco__more">
        <NuxtLink
          :to="activeTab === 'gifts' ? '/category/hediye-setleri' : '/category/parfum'"
          class="home-reco__more-link"
        >
          Tümünü Gör
        </NuxtLink>
      </div>
    </section>

    <ArtisanalShowcase />

    <section class="container home-scent-finder" aria-label="İmza Kokunu Bul">
      <div class="home-scent-finder__box">
        <div>
          <p class="home-scent-finder__eyebrow">Kişisel Koku Danışmanı</p>
          <h2 class="home-scent-finder__title">Hangi Koku Sizi Yansıtıyor?</h2>
          <p class="home-scent-finder__desc">
            3 kısa adımda koku tercihinize en uygun parfüm, kolonya veya ev kokusu önerisini keşfedin.
          </p>
        </div>
        <AppButton variant="dark" size="lg" @click="scentFinderOpen = true">
          İmza Kokunu Bul
        </AppButton>
      </div>
    </section>

    <BrandPillarsSection />

    <SeoTextBlock />

    <ScentFinderModal :open="scentFinderOpen" @close="scentFinderOpen = false" />

    <div v-if="!floatingTabDismissed" class="floating-scent-wrap">
      <button
        type="button"
        class="floating-scent-close"
        aria-label="Koku danışmanı sekmesini gizle"
        @click="floatingTabDismissed = true"
      >
        ×
      </button>
      <button
        type="button"
        class="floating-scent-tab"
        aria-label="İmza Kokunu Bul"
        @click="scentFinderOpen = true"
      >
        İmza Kokunu Bul
      </button>
    </div>
  </DefaultPageShell>
</template>

<style scoped>
.home-banner-error {
  padding-top: var(--space-8);
  padding-bottom: var(--space-8);
}

.home-reco {
  margin-top: 48px;
  margin-bottom: 48px;
}

.home-reco__head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-4);
  border-bottom: 1px solid #e9e6e2;
  padding-bottom: 12px;
  margin-bottom: 28px;
}

.home-reco__title {
  font-size: 28px;
  color: var(--color-text-primary);
}

@media (min-width: 1024px) {
  .home-reco__title {
    font-size: 40px;
  }
}

.home-reco__tabs {
  display: flex;
  gap: var(--space-6);
}

.home-reco__tab {
  border: 0;
  background: transparent;
  padding: 6px 0;
  font-size: 14px;
  color: var(--color-text-muted);
  cursor: pointer;
  border-bottom: 2px solid transparent;
  transition: color var(--transition-fast), border-color var(--transition-fast);
}

.home-reco__tab.is-active {
  color: var(--color-text-primary);
  font-weight: 500;
  border-bottom-color: var(--color-text-primary);
}

.home-reco :deep(.product-carousel) {
  margin-bottom: 0;
}

.home-reco__more {
  margin-top: 28px;
  text-align: center;
}

.home-reco__more-link {
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  text-decoration: underline;
  color: var(--color-text-primary);
}

/* Masaüstünde sağdaki sekme yeterli; kutu yalnızca küçük ekranlarda görünür. */
@media (min-width: 1024px) {
  .home-scent-finder {
    display: none;
  }
}

.home-scent-finder {
  padding-top: var(--space-8);
  padding-bottom: var(--space-4);
}

.home-scent-finder__box {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-5);
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
  padding: var(--space-6) var(--space-8);
}

.home-scent-finder__eyebrow {
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--color-accent-gold);
  margin-bottom: var(--space-1);
}

.home-scent-finder__title {
  font-size: var(--text-2xl);
  color: var(--color-text-primary);
  margin-bottom: var(--space-1);
}

.home-scent-finder__desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  max-width: 560px;
}

.floating-scent-wrap {
  display: none;
}

@media (min-width: 1024px) {
  .floating-scent-wrap {
    position: fixed;
    right: 0;
    /* Kısa ekranlarda indirim sekmesinin üstüne binmesin. */
    top: max(68%, calc(50% + 150px));
    transform: translateY(-50%);
    z-index: var(--z-dropdown);
    display: flex;
    flex-direction: column;
    align-items: stretch;
  }

  .floating-scent-close {
    background-color: var(--color-accent-hover);
    color: var(--color-text-inverse);
    border: 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
    font-size: 13px;
    line-height: 1;
    padding: 4px 0;
    cursor: pointer;
  }

  .floating-scent-tab {
    writing-mode: vertical-rl;
    text-orientation: mixed;
    background-color: var(--color-accent-hover);
    color: var(--color-text-inverse);
    border: 0;
    padding: 14px 10px;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    cursor: pointer;
    transition: background-color var(--transition-fast);
  }

  .floating-scent-tab:hover,
  .floating-scent-close:hover {
    background-color: var(--color-text-primary);
  }
}
</style>
