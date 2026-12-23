import type { Product, ProductVariant } from '../types'

/**
 * Listelerde, hızlı önizlemede ve ürün sayfasında ilk seçili gelen varyant.
 * Başlıkta hacim yazıyorsa ("... 125 ml") o hacim, yoksa ilk varyant seçilir.
 */
export function getDefaultVariant(
  product: Pick<Product, 'title' | 'variants'>
): ProductVariant | undefined {
  const match = /(\d+)\s*(?:ml|gr)\b/i.exec(product.title)
  const volume = match ? Number(match[1]) : undefined
  return product.variants.find((v) => v.volumeMl === volume) ?? product.variants[0]
}
