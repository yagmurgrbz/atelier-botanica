import { existsSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { productSrcset } from '../utils/imageSrcset'

describe('productSrcset', () => {
  it('her ürün görselinin küçük kopyası vardır', () => {
    const images = readdirSync(resolve('public/images/products')).filter((name) => name.endsWith('.jpg'))
    expect(images.length).toBeGreaterThan(0)
    expect(images.filter((name) => !existsSync(resolve('public/images/products/thumb', name)))).toEqual([])
  })

  it('yalnızca ürün fotoğrafları için kaynak listesi üretir', () => {
    expect(productSrcset('/images/products/candle-2.jpg')).toBe(
      '/images/products/thumb/candle-2.jpg 400w, /images/products/candle-2.jpg 800w'
    )
    expect(productSrcset('/images/banners/hero-1.jpg')).toBeUndefined()
  })
})
