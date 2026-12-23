import productsData from '../../data/products.json'
import categoriesData from '../../data/categories.json'
import brandsData from '../../data/brands.json'
import collectionsData from '../../data/collections.json'
import campaignsData from '../../data/campaigns.json'
import bannersData from '../../data/banners.json'
import storesData from '../../data/stores.json'
import type {
  ProductConcentration,
  Banner,
  Brand,
  Campaign,
  Category,
  CategoryTreeNode,
  Collection,
  CollectionKind,
  PaginationMeta,
  Product,
  ProductQueryParams,
  StoreLocation
} from '../../../types'
import { getDefaultVariant } from '../../../utils/productVariant'
import { getScentPerformance } from '../../../utils/productDetails'
import { HttpError } from '../utils/httpError'
import { matchesTurkishSearch } from '../utils/turkishText'

const VALID_COLLECTION_KINDS: readonly CollectionKind[] = ['signature', 'collection', 'creation']

function toCollectionKind(raw: string | undefined): CollectionKind | undefined {
  return VALID_COLLECTION_KINDS.includes(raw as CollectionKind) ? (raw as CollectionKind) : undefined
}

const products: Product[] = productsData
const categories: Category[] = categoriesData
const brands: Brand[] = brandsData
const collections: Collection[] = collectionsData.map((c) => ({
  ...c,
  kind: toCollectionKind(c.kind)
}))
const campaigns: Campaign[] = campaignsData
const banners: Banner[] = bannersData
const stores: StoreLocation[] = storesData

function getBasePrice(product: Product): number {
  return getDefaultVariant(product)?.price ?? 0
}

function getCategoryAndDescendantSlugs(rootSlug: string): Set<string> {
  const result = new Set<string>()
  const queue = [rootSlug]

  while (queue.length > 0) {
    const current = queue.shift()
    if (!current || result.has(current)) continue
    result.add(current)

    for (const cat of categories) {
      if (cat.parentSlug === current && !result.has(cat.slug)) {
        queue.push(cat.slug)
      }
    }
  }

  return result
}

function withComputedCategoryCount(category: Category): Category {
  const scope = getCategoryAndDescendantSlugs(category.slug)
  const productCount = products.filter((p) => isInCategories(p, scope)).length
  return { ...category, productCount }
}

function isInCategories(product: Product, scope: Set<string>): boolean {
  return (
    scope.has(product.categorySlug) ||
    (product.extraCategorySlugs?.some((slug) => scope.has(slug)) ?? false)
  )
}

const CONCENTRATION_PATTERNS: Record<ProductConcentration, RegExp> = {
  extrait: /extrait/i,
  edp: /eau de parfum|\bedp\b/i,
  kolonya: /kolonya(?!lı)|cologne(?! absolue)/i
}

function sortByDisplayOrder<T extends { displayOrder?: number }>(list: T[]): T[] {
  return [...list].sort((a, b) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999))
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

  const categoryScope = params.category ? getCategoryAndDescendantSlugs(params.category) : null

  let filtered = products.filter((product) => {
    if (categoryScope && !isInCategories(product, categoryScope)) return false
    if (params.gender && !isInCategories(product, new Set([`${params.gender}-parfum`]))) return false
    if (params.concentration && !CONCENTRATION_PATTERNS[params.concentration].test(product.title)) return false
    if (params.longevity && getScentPerformance(product)?.longevityLevel !== params.longevity) return false
    if (params.isNew !== undefined && product.isNew !== params.isNew) return false
    if (params.brand && product.brandSlug !== params.brand) return false
    if (params.collection && product.collectionSlug !== params.collection) return false
    if (params.collectionKind && !collectionSlugsOfKind(params.collectionKind).has(product.collectionSlug ?? '')) return false
    if (params.scentFamily && !matchesTurkishSearch(product.scentFamily, params.scentFamily)) {
      return false
    }

    const basePrice = getBasePrice(product)
    if (params.minPrice !== undefined && basePrice < params.minPrice) return false
    if (params.maxPrice !== undefined && basePrice > params.maxPrice) return false
    if (params.volume !== undefined && !product.variants.some((v) => v.volumeMl === params.volume)) {
      return false
    }
    if (params.inStock === true && !product.variants.some((v) => v.inStock)) {
      return false
    }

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
  return sortByDisplayOrder(categories).map(withComputedCategoryCount)
}

export function getCategoryTree(): CategoryTreeNode[] {
  const ordered = getAllCategories()
  const buildBranch = (parentSlug?: string): CategoryTreeNode[] =>
    ordered
      .filter((c) => (parentSlug === undefined ? !c.parentSlug : c.parentSlug === parentSlug))
      .map((c) => ({
        ...c,
        children: buildBranch(c.slug)
      }))

  return buildBranch(undefined)
}

export function getCategoryBySlug(slug: string): {
  category: Category
  subcategories: Category[]
  parentCategory: Category | null
  products: Product[]
} {
  const rawCategory = categories.find((c) => c.slug === slug)
  if (!rawCategory) {
    throw new HttpError(404, 'CATEGORY_NOT_FOUND', `Kategori bulunamadı: '${slug}'.`)
  }

  const scope = getCategoryAndDescendantSlugs(slug)
  const category = withComputedCategoryCount(rawCategory)
  const subcategories = sortByDisplayOrder(categories.filter((c) => c.parentSlug === slug)).map(
    withComputedCategoryCount
  )
  const rawParent = rawCategory.parentSlug
    ? categories.find((c) => c.slug === rawCategory.parentSlug)
    : undefined

  return {
    category,
    subcategories,
    parentCategory: rawParent ? withComputedCategoryCount(rawParent) : null,
    products: products.filter((p) => isInCategories(p, scope))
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

function collectionSlugsOfKind(kind: 'all' | 'creation'): Set<string> {
  return new Set(collections.filter((c) => kind === 'all' || c.kind === kind).map((c) => c.slug))
}

function withComputedCollectionCount(collection: Collection): Collection {
  const productCount = products.filter((p) => p.collectionSlug === collection.slug).length
  return { ...collection, productCount }
}

export function getAllCollections(kind?: CollectionKind): Collection[] {
  const ordered = sortByDisplayOrder(collections).map(withComputedCollectionCount)
  return kind ? ordered.filter((c) => c.kind === kind) : ordered
}

export function getCollectionBySlug(slug: string): { collection: Collection; products: Product[] } {
  const collection = collections.find((c) => c.slug === slug)
  if (!collection) {
    throw new HttpError(404, 'COLLECTION_NOT_FOUND', `Koleksiyon bulunamadı: '${slug}'.`)
  }
  return {
    collection: withComputedCollectionCount(collection),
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
    ? products.filter((p) =>
        matchesTurkishSearch(
          [
            p.title,
            p.subtitle,
            p.scentFamily,
            p.collectionSlug,
            p.categorySlug,
            ...p.scentNotes.top,
            ...p.scentNotes.heart,
            ...p.scentNotes.base
          ].join(' '),
          trimmed
        )
      )
    : products.filter((p) => p.isFeatured)

  return matched.slice(0, 8).map((p) => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    categorySlug: p.categorySlug
  }))
}
