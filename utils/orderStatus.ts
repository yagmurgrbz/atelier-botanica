import type { OrderStatus, ShippingMethod } from '~/types'

const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: 'Beklemede',
  confirmed: 'Onaylandı',
  preparing: 'Hazırlanıyor',
  shipped: 'Kargoya Verildi',
  delivered: 'Teslim Edildi',
  cancelled: 'İptal Edildi'
}

const SHIPPING_METHOD_LABELS: Record<ShippingMethod, string> = {
  standard: 'Standart Kargo',
  express: 'Ekspres Kurye'
}

export function formatOrderStatus(status: OrderStatus): string {
  return ORDER_STATUS_LABELS[status] ?? status
}

export function formatShippingMethod(method: ShippingMethod): string {
  return SHIPPING_METHOD_LABELS[method] ?? method
}
