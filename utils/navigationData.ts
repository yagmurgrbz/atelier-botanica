/** Türkçe büyük harf kuralı uygulanmaması gereken İngilizce başlıklar (CINNAMON, CİNNAMON olmasın). */
const ENGLISH_TITLES = ['Apple & Cinnamon', 'Chestnut & Caramel', 'Signature Collection', 'Collection Atelier', 'Parfum Artisanal', 'Parfum Artisanal 10 ML']

export function titleLang(title: string): 'en' | undefined {
  return ENGLISH_TITLES.includes(title) ? 'en' : undefined
}

export interface MegaMenuLink {
  label: string
  to: string
}

export interface MegaMenuColumn {
  title: string
  to?: string
  links: MegaMenuLink[]
}

export interface NavMenuItem {
  label: string
  to: string
  promoLabel?: string
  promoTitle?: string
  promoLink?: string
  promoImage?: string
  columns?: MegaMenuColumn[]
}

export const DESKTOP_NAV_ITEMS: NavMenuItem[] = [
  {
    label: 'İndirimli Hediye Setleri',
    to: '/category/indirimli-hediye-setleri'
  },
  {
    label: 'Yılbaşı Özel',
    to: '/category/yilbasi-ozel',
    columns: [
      {
        title: 'Apple & Cinnamon',
        to: '/collections/apple-cinnamon',
        links: [
          { label: 'Çubuklu Oda Kokusu', to: '/product/prod-483' },
          { label: 'Mum 210 GR', to: '/product/prod-444' },
          { label: 'Mum 950 GR', to: '/product/prod-356' },
          { label: 'Miniature Kit', to: '/product/prod-359' }
        ]
      },
      {
        title: 'Chestnut & Caramel',
        to: '/collections/chestnut-caramel',
        links: [
          { label: 'Çubuklu Oda Kokusu', to: '/product/prod-482' },
          { label: 'Mum 210 GR', to: '/product/prod-443' },
          { label: 'Mum 950 GR', to: '/product/prod-357' },
          { label: 'Miniature Kit', to: '/product/prod-358' },
          { label: 'Saç & Vücut Misti', to: '/product/prod-506' }
        ]
      },
      {
        title: 'Sınırlı Sayıda',
        to: '/category/yilbasi-ozel',
        links: [
          { label: 'Advent Calendar', to: '/product/prod-360' },
          { label: 'Wish Kit', to: '/product/prod-361' }
        ]
      },
      {
        title: 'Bereket Koleksiyonu',
        to: '/collections/bereket',
        links: [
          { label: 'Çubuklu Oda Kokusu', to: '/product/prod-486' },
          { label: 'Mum 210 GR', to: '/product/prod-220' },
          { label: 'Miniature Kit', to: '/product/prod-436' }
        ]
      },
      {
        title: 'Hediye Bulucu',
        to: '/gift-finder',
        links: []
      }
    ]
  },
  {
    label: 'Hediyeler',
    to: '/category/hediye-setleri',
    columns: [
      {
        title: 'Hediye Setleri',
        to: '/category/hediye-setleri',
        links: [
          { label: 'Parfüm Hediye Setleri', to: '/category/parfum-hediye-setleri' },
          { label: 'Ev & Oda Kokusu', to: '/category/ev-kokusu-setleri' },
          { label: 'Kolonya Hediye Setleri', to: '/category/kolonya-hediye-setleri' },
          { label: 'Banyo ve Vücut Bakım Setleri', to: '/category/banyo-vucut-setleri' },
          { label: 'Avantajlı Hediye Setleri', to: '/category/avantajli-hediye-setleri' },
          { label: 'Mini Hediyeler', to: '/category/mini-hediyeler' },
          { label: 'Lüks Parfüm Hediye Setleri', to: '/category/luks-parfum-hediye-setleri' }
        ]
      },
      {
        title: 'Kişiye Özel Hediyeler',
        to: '/category/kisiye-ozel-hediyeler',
        links: [
          { label: 'Erkekler İçin Hediye', to: '/category/erkekler-icin-hediye' },
          { label: 'Kadınlar İçin Hediye', to: '/category/kadinlar-icin-hediye' },
          { label: 'Sevdikleriniz İçin Hediye', to: '/category/arkadasa-hediye' },
          { label: 'Özel Güne Hediye', to: '/category/dogum-gunu-hediyeleri' }
        ]
      },
      {
        title: 'Fiyata Göre Hediyeler',
        to: '/category/hediye-setleri',
        links: [
          { label: '4000 TL Altı Hediyeler', to: '/category/hediye-setleri?priceRange=0-4000' },
          { label: '4000 - 6000 TL Arası Hediyeler', to: '/category/hediye-setleri?priceRange=4000-6000' },
          { label: '6000 TL ve Üzeri Hediyeler', to: '/category/hediye-setleri?priceRange=6000%2B' }
        ]
      },
      {
        title: 'Hediye Bulucu',
        to: '/gift-finder',
        links: []
      }
    ]
  },
  {
    label: 'Parfum Artisanal',
    to: '/collections/parfum-artisanal',
    promoLabel: 'Nadir Özler',
    promoTitle: 'Parfum Artisanal Extrait Serisi',
    promoLink: '/collections/parfum-artisanal',
    promoImage: '/images/products/perfume-4.jpg',
    columns: [
      {
        title: 'Parfum Artisanal',
        to: '/collections/parfum-artisanal',
        links: [
          { label: 'Elixir Extrait de Parfum No:1', to: '/product/prod-465' },
          { label: 'Elixir Extrait de Parfum No:2', to: '/product/prod-467' },
          { label: 'Elixir Extrait de Parfum No:3', to: '/product/prod-380' },
          { label: 'Elixir Extrait de Parfum No:4', to: '/product/prod-382' },
          { label: 'Elixir Extrait de Parfum No:5', to: '/product/prod-384' },
          { label: 'Elixir Extrait de Parfum No:6', to: '/product/prod-386' },
          { label: 'Elixir Extrait de Parfum No:7', to: '/product/prod-388' }
        ]
      },
      {
        title: 'Parfum Artisanal 10 ML',
        to: '/collections/parfum-artisanal',
        links: [
          { label: 'Elixir Extrait de Parfum No:1', to: '/product/prod-466' },
          { label: 'Elixir Extrait de Parfum No:2', to: '/product/prod-468' },
          { label: 'Elixir Extrait de Parfum No:3', to: '/product/prod-381' },
          { label: 'Elixir Extrait de Parfum No:4', to: '/product/prod-383' },
          { label: 'Elixir Extrait de Parfum No:5', to: '/product/prod-385' },
          { label: 'Elixir Extrait de Parfum No:6', to: '/product/prod-387' },
          { label: 'Elixir Extrait de Parfum No:7', to: '/product/prod-389' },
          { label: 'Parfum Artisanal Travel Case', to: '/product/prod-453' }
        ]
      },
      {
        title: 'Parfum Artisanal Hediye Setleri',
        to: '/category/luks-parfum-hediye-setleri',
        links: [
          { label: 'Elixir Extrait de Parfum Set No:1', to: '/product/prod-390' },
          { label: 'Elixir Extrait de Parfum Set No:2', to: '/product/prod-391' },
          { label: 'Elixir Extrait de Parfum Set No:3', to: '/product/prod-392' },
          { label: 'Elixir Extrait de Parfum Set No:4', to: '/product/prod-393' },
          { label: 'Elixir Extrait de Parfum Set No:5', to: '/product/prod-394' },
          { label: 'Elixir Extrait de Parfum Set No:6', to: '/product/prod-395' },
          { label: 'Elixir Extrait de Parfum Set No:7', to: '/product/prod-396' }
        ]
      }
    ]
  },
  {
    label: 'Parfüm',
    to: '/category/parfum',
    promoLabel: 'İmza Seçki',
    promoTitle: '1895 & Signature Parfümleri',
    promoLink: '/collections/signature-collection',
    promoImage: '/images/products/perfume-1.jpg',
    columns: [
      {
        title: 'Parfüm',
        to: '/category/parfum',
        links: [
          { label: 'Niş Parfüm', to: '/category/nis-parfum' },
          { label: 'Orijinal Boy Parfümler', to: '/category/orijinal-boy-parfumler' },
          { label: 'Mini Boy Parfümler', to: '/category/mini-boy-parfumler' },
          { label: 'Seyahat Boy Parfümler', to: '/category/seyahat-boylari' },
          { label: 'Kadın Parfüm', to: '/category/kadin-parfum' },
          { label: 'Erkek Parfüm', to: '/category/erkek-parfum' },
          { label: 'Unisex Parfümler', to: '/category/unisex-parfum' },
          { label: 'İndirimli Parfümler', to: '/category/indirimli-parfumler' }
        ]
      },
      {
        title: 'Signature Collection',
        to: '/collections/signature-collection',
        links: [
          { label: 'J.C.R. Eau de Parfum', to: '/product/prod-116' },
          { label: 'İstanbul Eau de Parfum', to: '/product/prod-001' },
          { label: 'İstanbul Extrait de Parfum', to: '/product/prod-109' },
          { label: 'İstanbul Bosphorus Eau de Parfum', to: '/product/prod-126' },
          { label: '1895 Eau de Parfum', to: '/product/prod-003' },
          { label: 'Pera Eau de Parfum', to: '/product/prod-002' },
          { label: 'Golden Hour Eau de Parfum', to: '/product/prod-111' }
        ]
      },
      {
        title: 'Collection Atelier',
        to: '/collections/collection-atelier',
        links: [
          { label: 'Majesté Eau de Parfum', to: '/product/prod-112' },
          { label: 'No.94 Eau de Parfum', to: '/product/prod-129' },
          { label: 'J.C. Reboul Eau de Parfum', to: '/product/prod-135' },
          { label: 'Amourose Eau de Parfum', to: '/product/prod-149' },
          { label: 'Tugra Eau de Parfum', to: '/product/prod-142' },
          { label: 'Eau Mystique Eau de Parfum', to: '/product/prod-143' },
          { label: 'Bisous Eau de Parfum', to: '/product/prod-144' },
          { label: 'Oud Royal Eau de Parfum', to: '/product/prod-145' }
        ]
      }
    ]
  },
  {
    label: 'Koleksiyonlar',
    to: '/collections',
    columns: [
      {
        title: 'Koleksiyonlar',
        to: '/collections',
        links: [
          { label: 'İstanbul Golden Hour', to: '/collections/istanbul-golden-hour' },
          { label: 'İstanbul İmza Koleksiyonu', to: '/collections/istanbul' },
          { label: '1895 İmza Koleksiyonu', to: '/collections/1895' },
          { label: 'Pera İmza Koleksiyonu', to: '/collections/pera' },
          { label: 'Fleur Mediterraneenne', to: '/collections/fleur-mediterraneenne' },
          { label: 'Menthe & Aloe Vera', to: '/collections/menthe-aloe-vera' },
          { label: 'De-Stress', to: '/collections/de-stress' },
          { label: 'Bereket', to: '/collections/bereket' },
          { label: 'İstanbul Bosphorus', to: '/collections/istanbul-bosphorus' },
          { label: 'Çırağan', to: '/collections/ciragan' },
          { label: 'Collection Atelier', to: '/collections/collection-atelier' },
          { label: 'Japon Koleksiyonu', to: '/collections/japon-koleksiyonu' },
          { label: 'Cologne Absolue', to: '/collections/cologne-absolue' },
          { label: 'J.C.R. Koleksiyonu', to: '/collections/jcr-koleksiyonu' },
          { label: 'My Beautiful Garden', to: '/collections/my-beautiful-garden' }
        ]
      },
      {
        title: 'Kreasyonlar',
        to: '/collections?kind=creation',
        links: [
          { label: 'Yeşil Çay', to: '/collections/green-tea' },
          { label: 'Mandalina', to: '/collections/mandarin' },
          { label: 'Limon Otu & Bal', to: '/collections/limon-otu-bal' },
          { label: 'Greyfurt', to: '/collections/greyfurt' },
          { label: 'Mine Çiçeği & Zencefil', to: '/collections/mine-cicegi-zencefil' },
          { label: 'Amber', to: '/collections/amber' },
          { label: 'Yasemin', to: '/collections/yasemin' },
          { label: 'Gül', to: '/collections/gul' },
          { label: 'Ice', to: '/collections/ice' }
        ]
      }
    ]
  },
  {
    label: 'Kolonya 80°',
    to: '/category/kolonya',
    promoLabel: 'Kolonya 80°',
    promoTitle: 'Asırlık Eczacılık Kolonyaları',
    promoLink: '/category/kolonya',
    promoImage: '/images/products/cologne-1.jpg',
    columns: [
      {
        title: 'Kolonya',
        to: '/category/kolonya',
        links: [
          { label: 'Kolonya', to: '/category/kolonya' },
          { label: 'Kolonyalı Mendil', to: '/category/kolonyali-mendil' }
        ]
      },
      {
        title: 'Kokularına Göre Kolonyalar',
        to: '/category/kolonya',
        links: [
          { label: 'İkonik Lavanta Kolonyası', to: '/product/prod-029' },
          { label: 'Yeşil Çay Kolonyası 200 ml', to: '/product/prod-031' },
          { label: 'Mandalina Kolonyası 200 ml', to: '/product/prod-032' },
          { label: 'Amber Kolonyası 200 ml', to: '/product/prod-181' },
          { label: 'Gül Kolonyası', to: '/collections/gul' }
        ]
      }
    ]
  },
  {
    label: 'Ev Dekorasyonu',
    to: '/category/ev-kokulari',
    promoLabel: 'Ev Atmosferi',
    promoTitle: 'Leopard Ev Koleksiyonu',
    promoLink: '/collections/leopard',
    promoImage: '/images/products/candle-2.jpg',
    columns: [
      {
        title: 'Ev Dekorasyonu',
        to: '/category/ev-kokulari',
        links: [
          { label: 'Çubuklu Oda Kokusu', to: '/category/cubuklu-oda-kokusu' },
          { label: 'Ev Parfümleri ve Oda Spreyleri', to: '/category/oda-spreyi' },
          { label: 'Ev Aksesuarları', to: '/category/ev-aksesuarlari' }
        ]
      },
      {
        title: 'Kokulu Mumlar',
        to: '/category/mumlar',
        links: [
          { label: 'Mumlar', to: '/category/mumlar' },
          { label: 'Büyük Mumlar', to: '/category/buyuk-mumlar' },
          { label: 'Dev Mumlar', to: '/category/dev-mumlar' },
          { label: 'Şamdan', to: '/category/samdan' }
        ]
      },
      {
        title: 'Koleksiyonlar',
        to: '/collections',
        links: [
          { label: 'İstanbul Koleksiyonu', to: '/collections/istanbul' },
          { label: 'İstanbul Bosphorus', to: '/collections/istanbul-bosphorus' },
          { label: 'Home Exclusive', to: '/category/ev-kokulari' },
          { label: 'Bereket Koleksiyonu', to: '/collections/bereket' },
          { label: 'My Beautiful Garden', to: '/collections/my-beautiful-garden' }
        ]
      },
      {
        title: 'Leopard',
        to: '/collections/leopard',
        links: [
          { label: 'Leopard Mum', to: '/product/prod-445' },
          { label: 'Leopard Çubuklu Oda Kokusu', to: '/product/prod-484' },
          { label: 'Çubuklu Oda Kokusu 515', to: '/category/cubuklu-oda-kokusu-515' },
          { label: 'Leopard Lüks Ev Hediye Seti', to: '/product/prod-518' }
        ]
      }
    ]
  },
  {
    label: 'Banyo ve Vücut',
    to: '/category/banyo-vucut',
    promoLabel: 'Günlük Ritüel',
    promoTitle: 'Botanik Banyo & Vücut Bakımı',
    promoLink: '/category/banyo-vucut',
    promoImage: '/images/products/liquid-soap.jpg',
    columns: [
      {
        title: 'Saç & Vücut Misti',
        to: '/category/sac-vucut-misti',
        links: [
          { label: 'Saç & Vücut Misti', to: '/category/sac-vucut-misti' }
        ]
      },
      {
        title: 'Banyo ve Vücut',
        to: '/category/banyo-vucut',
        links: [
          { label: 'Sıvı Sabunlar', to: '/category/sivi-sabun' },
          { label: 'Sıvı Sabun Refill', to: '/category/sivi-sabun-refill' },
          { label: 'El ve Vücut Losyonları', to: '/category/el-vucut-bakimi' },
          { label: 'El Kremleri', to: '/category/el-kremleri' },
          { label: 'Duş Jelleri', to: '/category/dus-jelleri' },
          { label: 'Saç Bakım Ürünleri', to: '/category/sac-bakim' }
        ]
      }
    ]
  }
]
