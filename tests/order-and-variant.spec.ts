import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, it, expect, vi } from 'vitest'
import products from '../server-api/data/products.json'
import { getDefaultVariant } from '../utils/productVariant'
import { pickOrderExtras, writeOrderWithExtras } from '../utils/orderExtras'
import type { Order } from '../types'

const base: Order = {
  id: 'ORD-1',
  userId: 'u1',
  items: [],
  shippingAddressId: 'a1',
  shippingMethod: 'standard',
  subtotal: 1000,
  shippingCost: 89.9,
  total: 1039.8,
  status: 'confirmed',
  createdAt: '2026-12-23T00:00:00.000Z'
}
const extras = { couponCode: 'BOTANICA10', discountAmount: 100, giftWrap: true, giftWrapCost: 49.9 }

describe('default product variant', () => {
  it('matches the volume written in the product title', () => {
    for (const product of products) {
      const match = /(\d+)\s*ml\b/i.exec(product.title)
      if (!match) continue
      expect(getDefaultVariant(product)?.volumeMl, product.id).toBe(Number(match[1]))
    }
  })

  it('falls back to the first variant when the title has no volume', () => {
    const product = products.find((p) => !/\d+\s*ml\b/i.test(p.title))
    expect(product && getDefaultVariant(product)?.id).toBe(product?.variants[0]?.id)
  })
})

describe('order extras persistence', () => {
  it('drops empty and undefined fields', () => {
    expect(pickOrderExtras({ couponCode: '', discountAmount: 0, giftWrap: false, giftNote: undefined })).toEqual({})
  })

  it('writes coupon and gift wrap with the order', async () => {
    const write = vi.fn(async (_order: Order) => {})
    const saved = await writeOrderWithExtras(write, base, extras)
    expect(saved).toEqual({ ...base, ...extras })
    expect(write).toHaveBeenCalledTimes(1)
  })

  it('still creates the order when the published rules reject the new fields', async () => {
    const write = vi.fn(async (order: Order) => {
      if (order.couponCode) throw Object.assign(new Error('denied'), { code: 'permission-denied' })
    })
    await expect(writeOrderWithExtras(write, base, extras)).resolves.toEqual(base)
    expect(write).toHaveBeenCalledTimes(2)
  })

  it('does not swallow other write errors', async () => {
    const write = vi.fn(async (_order: Order) => {
      throw new Error('offline')
    })
    await expect(writeOrderWithExtras(write, base, extras)).rejects.toThrow('offline')
    expect(write).toHaveBeenCalledTimes(1)
  })

  it('lists every extra field in firestore.rules and keeps orders immutable', () => {
    const rules = readFileSync(resolve(__dirname, '..', 'firestore.rules'), 'utf8')
    for (const field of ['couponCode', 'discountAmount', 'giftWrap', 'giftWrapCost', 'giftNote']) {
      expect(rules).toContain(`'${field}'`)
    }
    expect(rules).toContain('allow update: if false;')
  })
})
