const turkishDateFormatter = new Intl.DateTimeFormat('tr-TR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric'
})

/**
 * ISO tarih dizesini Türkçe uzun tarih biçimine çevirir (ör. "22 Aralık 2026").
 * Geçerli bir ISO/tarih dizesi değilse gelen metni olduğu gibi döndürür.
 */
export function formatTurkishDate(value: string): string {
  const trimmed = value.trim()
  if (!trimmed) return ''

  const parsed = new Date(trimmed)
  if (Number.isNaN(parsed.getTime())) {
    return trimmed
  }

  return turkishDateFormatter.format(parsed)
}
