export interface Category {
  id: string
  slug: string
  name: string
  description: string
  image: string
  parentSlug?: string
  displayOrder?: number
  isNavVisible?: boolean
  productCount: number
}

export interface CategoryTreeNode extends Category {
  children: CategoryTreeNode[]
}

export interface Brand {
  id: string
  slug: string
  name: string
  description: string
  originCountry: string
  logoText: string
}

export type CollectionKind = 'signature' | 'collection' | 'creation'

export interface Collection {
  id: string
  slug: string
  name: string
  tagline: string
  description: string
  heroImage: string
  scentProfile: string
  kind?: CollectionKind
  displayOrder?: number
  isNavVisible?: boolean
  productCount?: number
}

export interface Campaign {
  id: string
  slug: string
  title: string
  description: string
  discountLabel: string
  bannerImage: string
  validUntil: string
  isActive: boolean
}

export interface Banner {
  id: string
  title: string
  subtitle: string
  ctaLabel: string
  ctaLink: string
  imageDesktop: string
  imageMobile: string
  order: number
}

export interface StoreLocation {
  id: string
  slug: string
  name: string
  city: string
  district: string
  address: string
  phone: string
  workingHours: string
  isFlagship: boolean
}
