import type { InfoPage } from './infoPages'

export const BLOG_POSTS: InfoPage[] = [
  {
    slug: 'dunya-parfum-gunu',
    title: '21 Mart Dünya Parfüm Günü',
    description: 'Koku piramidini tanımak için kısa bir rehber.',
    sections: [
      { heading: 'Üst notalar', body: 'İlk sıkışta duyulan narenciye ve yeşil notalar kısa sürede uçar.' },
      { heading: 'Kalp ve dip notalar', body: 'Çiçek ve baharat notaları kokunun karakterini kurar; odunsu ve amber notalar ise en uzun süre kalır.' }
    ],
    cta: { label: 'Parfümleri Keşfet', to: '/category/parfum' }
  },
  {
    slug: 'kadinlar-gunu-hediyeleri',
    title: '8 Mart Dünya Kadınlar Günü',
    description: 'Koku ve bakım hediyesi seçerken dikkat edilecekler.',
    sections: [
      { heading: 'Alışkanlıkları düşünün', body: 'Parfüm kullanmayı seven biri için seyahat boyu, evde vakit geçirmeyi seven biri için oda kokusu daha uygun olabilir.' },
      { heading: 'Set tercih edin', body: 'Emin değilseniz küçük boylardan oluşan bir set farklı kokuları deneme fırsatı verir.' }
    ],
    cta: { label: 'Kadınlar İçin Hediyeler', to: '/category/kadinlar-icin-hediye' }
  }
]

export function findBlogPost(slug: string): InfoPage | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug)
}
