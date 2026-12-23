export interface ScentNotes {
  top: string[]
  heart: string[]
  base: string[]
}

export interface ProductVariant {
  id: string
  label: string
  volumeMl: number
  price: number
  compareAtPrice?: number
  sku: string
  inStock: boolean
}

export interface Product {
  id: string
  slug: string
  title: string
  subtitle: string
  description: string
  categorySlug: string
  /** Ürünün birincil kategorisi dışında listelendiği kategoriler. */
  extraCategorySlugs?: string[]
  brandSlug: string
  collectionSlug: string
  scentFamily: string
  scentNotes: ScentNotes
  variants: ProductVariant[]
  images: string[]
  badge?: string
  rating: number
  reviewCount: number
  isFeatured: boolean
  isNew: boolean
  createdAt: string
}
