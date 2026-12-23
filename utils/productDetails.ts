import type { Product } from '~/types'

export interface ScentPerformanceInfo {
  longevityLabel: string
  longevityLevel: number
  sillageLabel: string
  sillageLevel: number
}

export interface ProductFaqEntry {
  question: string
  answer: string
}

const DECOR_CATEGORIES = new Set(['samdan', 'ev-aksesuarlari'])

const SCENT_BEARING_CATEGORIES = new Set([
  'parfum',
  'kadin-parfum',
  'erkek-parfum',
  'unisex-parfum',
  'nis-parfum',
  'seyahat-boylari',
  'kolonya',
  'klasik-kolonya',
  'imza-kolonya',
  'ev-kokulari',
  'cubuklu-oda-kokusu',
  'oda-spreyi',
  'mumlar',
  'dev-mumlar',
  'buyuk-mumlar',
  'araba-kokusu',
  'sac-vucut-misti'
])

export function getScentPerformance(product: Product): ScentPerformanceInfo | null {
  if (!SCENT_BEARING_CATEGORIES.has(product.categorySlug)) {
    return null
  }

  const slug = product.categorySlug
  if (slug === 'nis-parfum' || slug.includes('parfum') || slug === 'seyahat-boylari') {
    const isIntense = product.scentFamily === 'Oryantal' || product.scentFamily === 'Odunsu'
    return {
      longevityLabel: isIntense ? 'Yüksek (8–10 Saat)' : 'Orta-Yüksek (6–8 Saat)',
      longevityLevel: isIntense ? 5 : 4,
      sillageLabel: isIntense ? 'Belirgin' : 'Dengeli',
      sillageLevel: isIntense ? 4 : 3
    }
  }

  if (slug.includes('kolonya') || slug === 'sac-vucut-misti') {
    return {
      longevityLabel: 'Orta (3–5 Saat)',
      longevityLevel: 3,
      sillageLabel: 'Ferah & Yumuşak',
      sillageLevel: 2
    }
  }

  return {
    longevityLabel: 'Ortamda Kalıcı',
    longevityLevel: 4,
    sillageLabel: 'Dengeli Yayılım',
    sillageLevel: 4
  }
}

export function getProductIngredients(product: Product): string {
  const notes = [...product.scentNotes.top, ...product.scentNotes.heart, ...product.scentNotes.base].join(', ')
  if (DECOR_CATEGORIES.has(product.categorySlug)) {
    return 'Dekoratif aksesuardır; koku bileşeni içermez.'
  }
  if (product.categorySlug.includes('mum')) {
    return `Doğal bitkisel balmumu karışımı, pamuklu fitil, ${notes} esansiyel yağ bileşenleri.`
  }
  if (product.categorySlug.includes('sabun') || product.categorySlug.includes('dus') || product.categorySlug.includes('sac-bakim')) {
    return `Aqua (Water), Sodium Coco-Sulfate, Glycerin, Cocamidopropyl Betaine, ${notes} botanik özleri, Citric Acid.`
  }
  if (product.categorySlug.includes('el-') || product.categorySlug.includes('vucut')) {
    return `Aqua (Water), Butyrospermum Parkii (Shea) Butter, Glycerin, Cetearyl Alcohol, ${notes} aromatik özleri, Tocopherol (Vitamin E).`
  }
  return `Alcohol Denat., Parfum (Fragrance), Aqua (Water), ${notes} doğal esans bileşenleri, Limonene, Linalool.`
}

export function getProductUsage(product: Product): string {
  if (DECOR_CATEGORIES.has(product.categorySlug)) {
    return 'Yumuşak, kuru bir bezle silin. Yanan mumu gözetimsiz bırakmayın.'
  }
  if (product.categorySlug === 'araba-kokusu') {
    return 'Aparatı havalandırma ızgarasına veya aynaya sabitleyin; koku azaldığında yedek dolumu değiştirin. Cilde uygulamayın.'
  }
  if (product.categorySlug.includes('mum')) {
    return 'İlk yakışta mum yüzeyinin tamamen erimesi için 2–3 saat yakılması önerilir. Her kullanım öncesi fitili 5 mm kısaltın; yanıcı maddelerden uzak tutun.'
  }
  if (product.categorySlug.includes('oda-kokusu') || product.categorySlug === 'ev-kokulari') {
    return 'Rattan çubukları şişeye yerleştirin. Koku yoğunluğunu artırmak için çubukları haftada bir kez ters çevirin.'
  }
  if (product.categorySlug.includes('kolonya')) {
    return 'Avuç içine veya bileklere uygulayarak ferahlayın. Serin ve doğrudan güneş ışığı almayan yerde muhafaza edin.'
  }
  if (product.categorySlug.includes('sabun') || product.categorySlug.includes('dus')) {
    return 'Islak cilde nazikçe masaj yaparak uygulayın ve bol su ile durulayın.'
  }
  return 'Temiz cilde, özellikle nabız noktalarına (bilek, boyun ve kulak arkası) 15–20 cm mesafeden püskürtün. Göz ile temasından kaçının.'
}

export function getProductFaqs(product: Product): ProductFaqEntry[] {
  return [
    {
      question: `${product.title} hangi koku ailesine aittir?`,
      answer: `${product.scentFamily} koku ailesindedir. Üst notalarda ${product.scentNotes.top.join(', ')}, kalp notalarında ${product.scentNotes.heart.join(', ')} bulunur.`
    },
    {
      question: 'Hediye paketi ve sipariş notu eklenebilir mi?',
      answer: 'Evet, eğitim amaçlı ödeme akışında sipariş notu eklenebilmektedir.'
    },
    {
      question: 'Teslimat ve iade koşulları nelerdir?',
      answer: '1.500 TL ve üzeri siparişlerde standart kargo ücretsizdir. Ambalajı açılmamış ürünlerde 14 gün içinde iade hakkı sunulur.'
    }
  ]
}
