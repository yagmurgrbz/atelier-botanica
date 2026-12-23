/** Ürün görsellerinin 400 piksellik kopyası vardır; kartlar küçük ekranda onu indirir. */
export function productSrcset(src: string): string | undefined {
  const match = /^\/images\/products\/([^/]+\.jpg)$/.exec(src)
  return match ? `/images/products/thumb/${match[1]} 400w, ${src} 800w` : undefined
}
