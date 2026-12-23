/** Fiyatı "₺ 3.500,00" biçiminde yazar; ürün detayında simge sona gelir. */
export function formatLira(value: number, symbolAfter = false): string {
  const number = new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value)
  return symbolAfter ? `${number} ₺` : `₺ ${number}`
}
