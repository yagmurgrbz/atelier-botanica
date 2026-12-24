/** Liste sayfalarının altındaki tanıtım metni. */
export function listingSeoText(name: string, description?: string): { title: string; body: string } {
  return {
    title: `${name} Seçkisi`,
    body: [
      description ?? '',
      `${name} sayfasındaki ürünleri koku ailesine, fiyat aralığına ve hacme göre süzebilir, fiyata ya da yeniliğe göre sıralayabilirsiniz.`,
      'Her ürünün sayfasında koku notalarını, boy seçeneklerini ve stok durumunu görebilir; beğendiklerinizi favorilerinize ekleyip sepetinizde bir araya getirebilirsiniz.'
    ]
      .filter(Boolean)
      .join(' ')
  }
}
