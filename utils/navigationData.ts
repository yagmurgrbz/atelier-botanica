export interface MegaMenuLink {
  label: string
  to: string
}

export interface MegaMenuColumn {
  title: string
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
    to: '/campaigns',
    promoLabel: 'Yılbaşı Seçkisi',
    promoTitle: 'Özel Tasarım Hediye Kutuları',
    promoLink: '/category/hediye-setleri',
    promoImage: '/images/products/gift-set.jpg',
    columns: [
      {
        title: 'Kış & Tarçın Seçkisi',
        links: [
          { label: 'Çubuklu Oda Kokusu', to: '/category/cubuklu-oda-kokusu' },
          { label: 'Kokulu Mumlar', to: '/category/mumlar' },
          { label: 'Dev Mumlar & Şamdan', to: '/category/dev-mumlar' },
          { label: 'Ev Aksesuarları', to: '/category/ev-aksesuarlari' }
        ]
      },
      {
        title: 'Bereket Koleksiyonu',
        links: [
          { label: 'Bereket Koleksiyonu', to: '/collections/bereket' },
          { label: 'İstanbul Golden Hour', to: '/collections/istanbul-golden-hour' },
          { label: 'Leopard Koleksiyonu', to: '/collections/leopard' },
          { label: 'Saç & Vücut Misti', to: '/category/sac-vucut-misti' }
        ]
      },
      {
        title: 'Sınırlı Sayıda & Fırsatlar',
        links: [
          { label: 'Tüm Kampanyalar', to: '/campaigns' },
          { label: 'İndirimli Hediye Setleri', to: '/category/indirimli-hediye-setleri' },
          { label: 'Parfüm Hediye Setleri', to: '/category/parfum-hediye-setleri' },
          { label: 'Ev Kokusu Setleri', to: '/category/ev-kokusu-setleri' }
        ]
      }
    ]
  },
  {
    label: 'Hediyeler',
    to: '/category/hediye-setleri',
    promoLabel: 'Hediye Sanatı',
    promoTitle: 'Özel Tasarım Hediye Kutuları',
    promoLink: '/category/hediye-setleri',
    promoImage: '/images/products/gift-set-detail.jpg',
    columns: [
      {
        title: 'Hediye Setleri',
        links: [
          { label: 'Tüm Hediye Setleri', to: '/category/hediye-setleri' },
          { label: 'Parfüm Hediye Setleri', to: '/category/parfum-hediye-setleri' },
          { label: 'Ev & Oda Kokusu Setleri', to: '/category/ev-kokusu-setleri' },
          { label: 'Kolonya Hediye Setleri', to: '/category/kolonya-hediye-setleri' },
          { label: 'Banyo & Vücut Setleri', to: '/category/banyo-vucut-setleri' },
          { label: 'İndirimli Hediye Setleri', to: '/category/indirimli-hediye-setleri' }
        ]
      },
      {
        title: 'Kişiye Özel Hediyeler',
        links: [
          { label: 'Kadınlar İçin Hediye', to: '/category/kadin-parfum' },
          { label: 'Erkekler İçin Hediye', to: '/category/erkek-parfum' },
          { label: 'Lüks Niş Hediyeler', to: '/category/nis-parfum' },
          { label: 'Seyahat Boyu Hediyeler', to: '/category/seyahat-boylari' }
        ]
      },
      {
        title: 'Özel Seçkiler',
        links: [
          { label: 'Mini Hediyeler', to: '/category/seyahat-boylari' },
          { label: 'Avantajlı Hediyeler', to: '/category/indirimli-hediye-setleri' },
          { label: 'Lüks Parfüm Hediyeleri', to: '/category/parfum-hediye-setleri' }
        ]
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
        title: 'Artisanal Koleksiyon',
        links: [
          { label: 'Parfum Artisanal Serisi', to: '/collections/parfum-artisanal' },
          { label: 'Niş Parfümler', to: '/category/nis-parfum' },
          { label: 'Collection Atelier', to: '/collections/collection-atelier' }
        ]
      },
      {
        title: 'İmza & Seyahat Boyları',
        links: [
          { label: '1895 İmza Koleksiyonu', to: '/collections/1895' },
          { label: 'J.C.R. Koleksiyonu', to: '/collections/jcr-koleksiyonu' },
          { label: 'Seyahat Boyları (10–12 ml)', to: '/category/seyahat-boylari' }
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
    to: '/collections/istanbul',
    promoLabel: 'Koleksiyonlar',
    promoTitle: 'İstanbul İmza Koleksiyonu',
    promoLink: '/collections/istanbul',
    columns: [
      {
        title: 'İmza Koleksiyonlar',
        links: [
          { label: 'İstanbul İmza', to: '/collections/istanbul' },
          { label: 'İstanbul Golden Hour', to: '/collections/istanbul-golden-hour' },
          { label: 'İstanbul Bosphorus', to: '/collections/istanbul-bosphorus' },
          { label: '1895 İmza', to: '/collections/1895' },
          { label: 'Pera İmza', to: '/collections/pera' },
          { label: 'J.C.R. Koleksiyonu', to: '/collections/jcr-koleksiyonu' },
          { label: 'Parfum Artisanal', to: '/collections/parfum-artisanal' }
        ]
      },
      {
        title: 'Botanik & Özel Seriler',
        links: [
          { label: 'Çırağan', to: '/collections/ciragan' },
          { label: 'Collection Atelier', to: '/collections/collection-atelier' },
          { label: 'Original Formula', to: '/collections/original-formula' },
          { label: 'Botanical', to: '/collections/botanical' },
          { label: 'Bereket', to: '/collections/bereket' },
          { label: 'Japon Koleksiyonu', to: '/collections/japon-koleksiyonu' },
          { label: 'De-Stress', to: '/collections/de-stress' }
        ]
      },
      {
        title: 'Bahçe & Kreasyonlar',
        links: [
          { label: 'Fleur Méditerranéenne', to: '/collections/fleur-mediterraneenne' },
          { label: 'Menthe & Aloe Vera', to: '/collections/menthe-aloe-vera' },
          { label: 'My Beautiful Garden', to: '/collections/my-beautiful-garden' },
          { label: 'Cologne Absolue', to: '/collections/cologne-absolue' },
          { label: 'Green Tea', to: '/collections/green-tea' },
          { label: 'Mandarin', to: '/collections/mandarin' },
          { label: 'Amber · Yasemin · Gül · Ice', to: '/collections/amber' }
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
        links: [
          { label: 'Kolonya', to: '/category/kolonya' },
          { label: 'Kolonyalı Mendil', to: '/category/kolonyali-mendil' }
        ]
      },
      {
        title: 'Kokularına Göre Kolonyalar',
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
        title: 'Ev Kokuları & Mumlar',
        links: [
          { label: 'Tüm Ev Kokuları', to: '/category/ev-kokulari' },
          { label: 'Çubuklu Oda Kokusu', to: '/category/cubuklu-oda-kokusu' },
          { label: 'Ev Parfümleri & Oda Spreyleri', to: '/category/oda-spreyi' },
          { label: 'Kokulu Mumlar', to: '/category/mumlar' },
          { label: 'Dev Mumlar & Şamdan', to: '/category/dev-mumlar' },
          { label: 'Ev Aksesuarları', to: '/category/ev-aksesuarlari' }
        ]
      },
      {
        title: 'Ev Koleksiyonları',
        links: [
          { label: 'İstanbul Koleksiyonu', to: '/collections/istanbul' },
          { label: 'İstanbul Bosphorus', to: '/collections/istanbul-bosphorus' },
          { label: 'Bereket Koleksiyonu', to: '/collections/bereket' },
          { label: 'Leopard Koleksiyonu', to: '/collections/leopard' },
          { label: 'My Beautiful Garden', to: '/collections/my-beautiful-garden' }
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
        title: 'Banyo & Temizlik',
        links: [
          { label: 'Tüm Banyo & Vücut', to: '/category/banyo-vucut' },
          { label: 'Sıvı Sabunlar', to: '/category/sivi-sabun' },
          { label: 'Sıvı Sabun Refill', to: '/category/sivi-sabun-refill' },
          { label: 'Duş Jelleri', to: '/category/dus-jelleri' }
        ]
      },
      {
        title: 'Bakım & Saç',
        links: [
          { label: 'El & Vücut Bakımı', to: '/category/el-vucut-bakimi' },
          { label: 'El Kremleri', to: '/category/el-kremleri' },
          { label: 'Saç & Vücut Misti', to: '/category/sac-vucut-misti' },
          { label: 'Saç Bakım', to: '/category/sac-bakim' }
        ]
      },
      {
        title: 'Bakım Koleksiyonları',
        links: [
          { label: 'Menthe & Aloe Vera', to: '/collections/menthe-aloe-vera' },
          { label: 'De-Stress Koleksiyonu', to: '/collections/de-stress' },
          { label: 'Botanical Koleksiyonu', to: '/collections/botanical' },
          { label: 'Fleur Méditerranéenne', to: '/collections/fleur-mediterraneenne' }
        ]
      }
    ]
  }
]
