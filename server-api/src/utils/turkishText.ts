const TURKISH_CHAR_MAP: Record<string, string> = {
  ç: 'c',
  ğ: 'g',
  ı: 'i',
  i: 'i',
  ö: 'o',
  ş: 's',
  ü: 'u'
}

/**
 * Türkçe karakterleri dikkate alarak metni küçük harfe çevirir ve ASCII karşılığına normalize eder.
 * Örn: "İstanbul Tarçın" -> "istanbul tarcin"
 */
export function normalizeTurkishText(input: string): string {
  const lower = input.trim().toLocaleLowerCase('tr-TR')
  let result = ''
  for (const ch of lower) {
    result += TURKISH_CHAR_MAP[ch] ?? ch
  }
  return result
}

export function matchesTurkishSearch(haystack: string, query: string): boolean {
  const normalizedQuery = normalizeTurkishText(query)
  if (!normalizedQuery) return true

  const rawMatch = haystack.toLocaleLowerCase('tr-TR').includes(query.trim().toLocaleLowerCase('tr-TR'))
  if (rawMatch) return true

  return normalizeTurkishText(haystack).includes(normalizedQuery)
}
