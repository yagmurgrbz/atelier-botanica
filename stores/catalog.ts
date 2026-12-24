import { defineStore } from 'pinia'
import { shallowRef } from 'vue'
import type { ApiResponse, Banner, Brand, Campaign, Category, StoreLocation } from '~/types'

/**
 * Sayfaların ortak kullandığı katalog referans verisi (kategori, marka, mağaza, kampanya, banner).
 * Her liste bir kez istenir; SSR'de doldurulan durum Pinia ile istemciye taşınır, sayfalar arası
 * gezinmede yeniden istek atılmaz. Ürün listeleri filtreye bağlı olduğu için sayfalarda kalır.
 */
export const useCatalogStore = defineStore('catalog', () => {
  const apiBase = useRuntimeConfig().public.apiBaseUrl

  function resource<T>(path: string) {
    const items = shallowRef<T[]>([])
    const loaded = shallowRef(false)
    let pending: Promise<true> | null = null

    /** `useAsyncData` için: veri store'da tutulur, dönüş yalnızca tamamlandığını bildirir. */
    function load(): Promise<true> {
      if (loaded.value) return Promise.resolve(true)
      pending ??= $fetch<ApiResponse<T[]>>(`${apiBase}${path}`)
        .then((res): true => {
          items.value = res.data
          loaded.value = true
          return true
        })
        .finally(() => {
          pending = null
        })
      return pending
    }

    return { items, loaded, load }
  }

  const category = resource<Category>('/categories')
  const brand = resource<Brand>('/brands')
  const store = resource<StoreLocation>('/stores')
  const campaign = resource<Campaign>('/campaigns')
  const banner = resource<Banner>('/banners')

  function categoryBySlug(slug: string | undefined): Category | null {
    return category.items.value.find((c) => c.slug === slug) ?? null
  }

  /** Listeleme sayfasındaki kategori seçimi: alt kategoriler, yoksa kardeşler. */
  function relatedCategories(slug: string): Category[] {
    const children = category.items.value.filter((c) => c.parentSlug === slug)
    if (children.length > 0) return children
    const parentSlug = categoryBySlug(slug)?.parentSlug
    return category.items.value.filter((c) => c.parentSlug === parentSlug)
  }

  function brandBySlug(slug: string | undefined): Brand | null {
    return brand.items.value.find((b) => b.slug === slug) ?? null
  }

  return {
    categories: category.items,
    categoriesLoaded: category.loaded,
    loadCategories: category.load,
    brands: brand.items,
    brandsLoaded: brand.loaded,
    loadBrands: brand.load,
    stores: store.items,
    storesLoaded: store.loaded,
    loadStores: store.load,
    campaigns: campaign.items,
    campaignsLoaded: campaign.loaded,
    loadCampaigns: campaign.load,
    banners: banner.items,
    bannersLoaded: banner.loaded,
    loadBanners: banner.load,
    categoryBySlug,
    relatedCategories,
    brandBySlug
  }
})
