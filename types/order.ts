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

export interface Order {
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
