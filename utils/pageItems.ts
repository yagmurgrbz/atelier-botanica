/** Gösterilecek sayfa numaraları: ilk, son ve geçerli sayfanın komşuları. null = atlanan aralık. */
export function pageItems(page: number, totalPages: number): (number | null)[] {
  const items: (number | null)[] = []
  let previous = 0
  for (let n = 1; n <= totalPages; n += 1) {
    if (n !== 1 && n !== totalPages && Math.abs(n - page) > 1) continue
    if (n - previous > 1) items.push(null)
    items.push(n)
    previous = n
  }
  return items
}
