export interface UserProfile {
  uid: string
  email: string
  displayName: string
  phone?: string
  createdAt: string
}

export interface Address {
  id: string
  userId: string
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  addressLine: string
  postalCode: string
  isDefault: boolean
}

export interface Review {
  id: string
  productId: string
  userId: string
  userName: string
  rating: number
  comment: string
  createdAt: string
  isDemo?: boolean
}
