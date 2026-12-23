/**
 * Koleksiyon dizini kartlarının kapak görselleri. Koleksiyonların kendi fotoğrafı olmadığından
 * ürün fotoğrafları sırayla kullanılır; komşu kartlar farklı ürün türü gösterir.
 */
const COVERS = [
  'perfume-1', 'candle-3', 'cologne-2', 'diffuser-4', 'perfume-7', 'liquid-soap-2', 'perfume-6', 'gift-closed',
  'cologne-4', 'candle-5', 'perfume-8', 'hand-cream-2', 'perfume-11', 'diffuser-3', 'cologne-6', 'perfume-5',
  'candle-4', 'perfume-4', 'gift-bath', 'cologne-3', 'perfume-3', 'diffuser-1', 'perfume-9', 'hair-mist-2',
  'perfume-2', 'candle-1', 'cologne-5', 'perfume-10', 'room-spray-2', 'gift-cologne', 'cologne-1', 'diffuser-2'
]

export function collectionCover(index: number): string {
  return `/images/products/${COVERS[index % COVERS.length]}.jpg`
}
