export interface CartItem {
  productId: string
  variantId: string
  title: string
  variantLabel: string
  price: number
  quantity: number
  image: string
  slug: string
}

export type ShippingMethod = 'standard' | 'express'

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'

export interface Order extends OrderExtras {
  id: string
  userId: string
  items: CartItem[]
  shippingAddressId: string
  shippingMethod: ShippingMethod
  subtotal: number
  shippingCost: number
  total: number
  status: OrderStatus
  createdAt: string
}

export interface OrderExtras {
  couponCode?: string
  discountAmount?: number
  giftWrap?: boolean
  giftWrapCost?: number
  giftNote?: string
}

export interface GuestShippingAddress {
  fullName: string
  phone: string
  city: string
  district: string
  postalCode: string
  addressLine: string
}

export interface GuestOrder extends Omit<Order, 'userId' | 'shippingAddressId'> {
  isGuest: true
  guestEmail: string
  guestPhone: string
  shippingAddress: GuestShippingAddress
}
