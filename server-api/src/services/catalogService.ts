import productsData from '../../data/products.json'
import categoriesData from '../../data/categories.json'
import brandsData from '../../data/brands.json'
import collectionsData from '../../data/collections.json'
import campaignsData from '../../data/campaigns.json'
import bannersData from '../../data/banners.json'
import storesData from '../../data/stores.json'
import listingsData from '../../data/listings.json'
import type {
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
import { buildFacetGroups, matchesFacets } from '../../../utils/facets'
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

// Hediye rehberi sayfalarına elle seçilen ek ürünler. Yalnızca ekler; verideki üyeliği kaldırmaz.
const curated: Partial<Record<string, string[]>> = listingsData

const PERFUME_CATEGORIES = new Set([
  'parfum', 'kadin-parfum', 'erkek-parfum', 'unisex-parfum', 'nis-parfum',
  'seyahat-boylari', 'orijinal-boy-parfumler', 'mini-boy-parfumler', 'indirimli-parfumler'
])

const isPerfume = (p: Product): boolean => PERFUME_CATEGORIES.has(p.categorySlug) && !/\b(set|seti|kit)\b/i.test(p.title)
const isGiftSet = (p: Product): boolean => p.categorySlug.endsWith('hediye-setleri') || p.categorySlug.endsWith('-setleri')
const isDiscounted = (p: Product): boolean => p.variants.some((v) => (v.compareAtPrice ?? 0) > v.price)
const hasVolume = (p: Product, test: (ml: number) => boolean): boolean =>
  p.variants.some((v) => v.volumeMl !== undefined && test(v.volumeMl))

// Boy, indirim ve mum sayfaları: etiketli ürünlere ek olarak kurala uyan her ürün listelenir.
const CATEGORY_RULES: Partial<Record<string, (p: Product) => boolean>> = {
  mumlar: (p) => p.categorySlug === 'buyuk-mumlar' || p.categorySlug === 'dev-mumlar',
  'mini-boy-parfumler': (p) => isPerfume(p) && hasVolume(p, (ml) => ml <= 12),
  'orijinal-boy-parfumler': (p) => isPerfume(p) && hasVolume(p, (ml) => ml >= 100),
  'indirimli-parfumler': (p) => isPerfume(p) && isDiscounted(p),
  'indirimli-hediye-setleri': (p) => isGiftSet(p) && isDiscounted(p)
}

function productsOfCategory(slug: string): Product[] {
  const scope = getCategoryAndDescendantSlugs(slug)
  const rule = CATEGORY_RULES[slug]
  const added = new Set(curated[slug] ?? [])
  return products.filter((p) => isInCategories(p, scope) || rule?.(p) === true || added.has(p.id))
}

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
  const productCount = productsOfCategory(category.slug).length
  return { ...category, productCount }
}

function isInCategories(product: Product, scope: Set<string>): boolean {
  return (
    scope.has(product.categorySlug) ||
    (product.extraCategorySlugs?.some((slug) => scope.has(slug)) ?? false)
  )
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
  const facets = params.facets ?? {}
  for (const slug of facets.collection ?? []) {
    if (!collections.some((c) => c.slug === slug)) {
      throw new HttpError(400, 'INVALID_COLLECTION', `Geçersiz koleksiyon: '${slug}'.`)
    }
  }

  const categoryIds = params.category ? new Set(productsOfCategory(params.category).map((p) => p.id)) : null

  const scope = products.filter((product) => {
    if (categoryIds && !categoryIds.has(product.id)) return false
    if (params.brand && product.brandSlug !== params.brand) return false
    if (params.collectionKind && !collectionSlugsOfKind(params.collectionKind).has(product.collectionSlug ?? '')) return false

    const basePrice = getBasePrice(product)
    if (params.minPrice !== undefined && basePrice < params.minPrice) return false
    if (params.maxPrice !== undefined && basePrice > params.maxPrice) return false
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

  const filtered = scope.filter((product) => matchesFacets(product, facets)).sort((a, b) => {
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
        // Aramada adı eşleşen ürünler önce gelir.
        if (params.q) {
          const byTitle =
            Number(matchesTurkishSearch(b.title, params.q)) - Number(matchesTurkishSearch(a.title, params.q))
          if (byTitle !== 0) return byTitle
        }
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
    meta: {
      page,
      limit,
      total,
      totalPages,
      facets: buildFacetGroups(scope, facets, new Map(sortByDisplayOrder(collections).map((c) => [c.slug, c.name])))
    }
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

export function getRelatedProducts(idOrSlug: string, limit = 10): Product[] {
  const target = getProductByIdOrSlug(idOrSlug)
  const others = products.filter((p) => p.id !== target.id)
  const close = others.filter(
    (p) => p.categorySlug === target.categorySlug || p.collectionSlug === target.collectionSlug
  )
  // Kategoride az ürün varsa şerit, aynı ana kategorinin ürünleriyle tamamlanır.
  const parent = categories.find((c) => c.slug === target.categorySlug)?.parentSlug
  const siblings = new Set(parent ? categories.filter((c) => c.parentSlug === parent).map((c) => c.slug) : [])
  const nearby = others.filter((p) => !close.includes(p) && siblings.has(p.categorySlug))
  return [...close, ...nearby].slice(0, limit)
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
    products: productsOfCategory(slug)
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
