import productsData from '../../data/products.json'
import categoriesData from '../../data/categories.json'
import brandsData from '../../data/brands.json'
import collectionsData from '../../data/collections.json'
import campaignsData from '../../data/campaigns.json'
import bannersData from '../../data/banners.json'
import storesData from '../../data/stores.json'
import type {
  Banner,
  Brand,
  Campaign,
  Category,
  Collection,
  PaginationMeta,
  Product,
  ProductQueryParams,
  StoreLocation
} from '../../../types'
import { HttpError } from '../utils/httpError'
import { matchesTurkishSearch } from '../utils/turkishText'

const products: Product[] = productsData
const categories: Category[] = categoriesData
const brands: Brand[] = brandsData
const collections: Collection[] = collectionsData
const campaigns: Campaign[] = campaignsData
const banners: Banner[] = bannersData
const stores: StoreLocation[] = storesData

function getBasePrice(product: Product): number {
  const first = product.variants[0]
  if (!first) return 0
  return product.variants.reduce((min, v) => (v.price < min ? v.price : min), first.price)
}

export function queryProducts(params: ProductQueryParams): {
  items: Product[]
  meta: PaginationMeta
} {
  if (params.category && !categories.some((c) => c.slug === params.category)) {
    throw new HttpError(400, 'INVALID_CATEGORY', `Geçersiz kategori: '${params.category}'.`)
  }
  if (params.brand && !brands.some((b) => b.slug === params.brand)) {
    throw new HttpError(400, 'INVALID_BRAND', `Geçersiz marka: '${params.brand}'.`)
  }
  if (params.collection && !collections.some((c) => c.slug === params.collection)) {
    throw new HttpError(400, 'INVALID_COLLECTION', `Geçersiz koleksiyon: '${params.collection}'.`)
  }

  let filtered = products.filter((product) => {
    if (params.category && product.categorySlug !== params.category) return false
    if (params.brand && product.brandSlug !== params.brand) return false
    if (params.collection && product.collectionSlug !== params.collection) return false
    if (params.scentFamily && !matchesTurkishSearch(product.scentFamily, params.scentFamily)) {
      return false
    }

    const basePrice = getBasePrice(product)
    if (params.minPrice !== undefined && basePrice < params.minPrice) return false
    if (params.maxPrice !== undefined && basePrice > params.maxPrice) return false

    if (params.q) {
      const searchableText = [
        product.title,
        product.subtitle,
        product.description,
        product.scentFamily,
        ...product.scentNotes.top,
        ...product.scentNotes.heart,
        ...product.scentNotes.base
      ].join(' ')
      if (!matchesTurkishSearch(searchableText, params.q)) return false
    }

    return true
  })

  filtered = [...filtered].sort((a, b) => {
    switch (params.sort) {
      case 'price_asc':
        return getBasePrice(a) - getBasePrice(b)
      case 'price_desc':
        return getBasePrice(b) - getBasePrice(a)
      case 'newest':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      case 'rating_desc':
        return b.rating - a.rating
      case 'featured':
      default:
        return Number(b.isFeatured) - Number(a.isFeatured) || b.rating - a.rating
    }
  })

  const page = params.page ?? 1
  const limit = params.limit ?? 12
  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / limit))
  const start = (page - 1) * limit
  const items = filtered.slice(start, start + limit)

  return {
    items,
    meta: { page, limit, total, totalPages }
  }
}

export function getFeaturedProducts(limit = 8): Product[] {
  return products.filter((p) => p.isFeatured).slice(0, limit)
}

export function getProductByIdOrSlug(idOrSlug: string): Product {
  const found = products.find((p) => p.id === idOrSlug || p.slug === idOrSlug)
  if (!found) {
    throw new HttpError(404, 'PRODUCT_NOT_FOUND', `Ürün bulunamadı: '${idOrSlug}'.`)
  }
  return found
}

export function getRelatedProducts(idOrSlug: string, limit = 4): Product[] {
  const target = getProductByIdOrSlug(idOrSlug)
  return products
    .filter(
      (p) =>
        p.id !== target.id &&
        (p.categorySlug === target.categorySlug || p.collectionSlug === target.collectionSlug)
    )
    .slice(0, limit)
}

export function getAllCategories(): Category[] {
  return categories
}

export function getCategoryBySlug(slug: string): { category: Category; products: Product[] } {
  const category = categories.find((c) => c.slug === slug)
  if (!category) {
    throw new HttpError(404, 'CATEGORY_NOT_FOUND', `Kategori bulunamadı: '${slug}'.`)
  }
  return {
    category,
    products: products.filter((p) => p.categorySlug === slug)
  }
}

export function getAllBrands(): Brand[] {
  return brands
}

export function getBrandBySlug(slug: string): { brand: Brand; products: Product[] } {
  const brand = brands.find((b) => b.slug === slug)
  if (!brand) {
    throw new HttpError(404, 'BRAND_NOT_FOUND', `Marka bulunamadı: '${slug}'.`)
  }
  return {
    brand,
    products: products.filter((p) => p.brandSlug === slug)
  }
}

export function getAllCollections(): Collection[] {
  return collections
}

export function getCollectionBySlug(slug: string): { collection: Collection; products: Product[] } {
  const collection = collections.find((c) => c.slug === slug)
  if (!collection) {
    throw new HttpError(404, 'COLLECTION_NOT_FOUND', `Koleksiyon bulunamadı: '${slug}'.`)
  }
  return {
    collection,
    products: products.filter((p) => p.collectionSlug === slug)
  }
}

export function getAllCampaigns(): Campaign[] {
  return campaigns
}

export function getAllBanners(): Banner[] {
  return [...banners].sort((a, b) => a.order - b.order)
}

export function getAllStores(): StoreLocation[] {
  return stores
}

export function getSearchSuggestions(query: string): Array<{ id: string; slug: string; title: string; categorySlug: string }> {
  const trimmed = query.trim()
  const matched = trimmed
    ? products.filter((p) => matchesTurkishSearch(`${p.title} ${p.subtitle} ${p.scentFamily}`, trimmed))
    : products.filter((p) => p.isFeatured)

  return matched.slice(0, 6).map((p) => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    categorySlug: p.categorySlug
  }))
}
