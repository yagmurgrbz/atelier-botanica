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
    to: '/category/yilbasi-ozel',
    promoLabel: 'Yılbaşı Seçkisi',
    promoTitle: 'Özel Tasarım Hediye Kutuları',
    promoLink: '/category/yilbasi-ozel',
    promoImage: '/images/products/gift-set.jpg',
    columns: [
      {
        title: 'Apple Cinnamon',
        links: [
          { label: 'Apple Cinnamon Koleksiyonu', to: '/collections/apple-cinnamon' },
          { label: 'Çubuklu Oda Kokusu', to: '/product/prod-483' },
          { label: 'Mum 210 gr', to: '/product/prod-444' },
          { label: 'Mum 950 gr', to: '/product/prod-356' },
          { label: 'Miniature Kit', to: '/product/prod-359' },
          { label: 'İkili Ev Hediye Seti', to: '/product/prod-520' }
        ]
      },
      {
        title: 'Chestnut Caramel',
        links: [
          { label: 'Chestnut Caramel Koleksiyonu', to: '/collections/chestnut-caramel' },
          { label: 'Çubuklu Oda Kokusu', to: '/product/prod-482' },
          { label: 'Mum 210 gr', to: '/product/prod-443' },
          { label: 'Mum 950 gr', to: '/product/prod-357' },
          { label: 'Miniature Kit', to: '/product/prod-358' },
          { label: 'Saç ve Vücut Misti', to: '/product/prod-506' },
          { label: 'Yılbaşı Tanışma Seti', to: '/product/prod-521' }
        ]
      },
      {
        title: 'Sürprizler',
        links: [
          { label: 'Tüm Yılbaşı Özel', to: '/category/yilbasi-ozel' },
          { label: 'Advent Calendar', to: '/product/prod-360' },
          { label: 'Wish Kit Palo Santo', to: '/product/prod-361' },
          { label: 'Bereket Koleksiyonu', to: '/collections/bereket' },
          { label: 'Bereket Çubuklu Oda Kokusu', to: '/product/prod-486' },
          { label: 'Bereket Mum 210 gr', to: '/product/prod-220' },
          { label: 'Bereket Miniature Kit', to: '/product/prod-436' }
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
          { label: 'Hediye Bulucu', to: '/gift-finder' },
          { label: 'Tüm Hediye Setleri', to: '/category/hediye-setleri' },
          { label: 'Parfüm Hediye Setleri', to: '/category/parfum-hediye-setleri' },
          { label: 'Ev Hediye Setleri', to: '/category/ev-kokusu-setleri' },
          { label: 'Kolonya Hediye Setleri', to: '/category/kolonya-hediye-setleri' },
          { label: 'Vücut Bakım Setleri', to: '/category/banyo-vucut-setleri' },
          { label: 'Avantajlı Hediye Setleri', to: '/category/avantajli-hediye-setleri' },
          { label: 'Mini Hediyeler', to: '/category/mini-hediyeler' },
          { label: 'Lüks Parfüm Hediye Setleri', to: '/category/luks-parfum-hediye-setleri' }
        ]
      },
      {
        title: 'Kime Hediye',
        links: [
          { label: 'Kişiye Özel Hediyeler', to: '/category/kisiye-ozel-hediyeler' },
          { label: 'Erkekler İçin Hediye', to: '/category/erkekler-icin-hediye' },
          { label: 'Kadınlar İçin Hediye', to: '/category/kadinlar-icin-hediye' },
          { label: 'Arkadaşa Hediye', to: '/category/arkadasa-hediye' },
          { label: 'Doğum Günü Hediyeleri', to: '/category/dogum-gunu-hediyeleri' }
        ]
      },
      {
        title: 'Fiyata Göre',
        links: [
          { label: '0 - 4.000 TL', to: '/category/hediye-setleri?priceRange=0-4000' },
          { label: '4.000 - 6.000 TL', to: '/category/hediye-setleri?priceRange=4000-6000' },
          { label: '6.000 TL ve üzeri', to: '/category/hediye-setleri?priceRange=6000%2B' }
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
        title: 'Extrait 100 ml',
        links: [
          { label: 'No:1', to: '/product/prod-465' },
          { label: 'No:2', to: '/product/prod-467' },
          { label: 'No:3', to: '/product/prod-380' },
          { label: 'No:4', to: '/product/prod-382' },
          { label: 'No:5', to: '/product/prod-384' },
          { label: 'No:6', to: '/product/prod-386' },
          { label: 'No:7', to: '/product/prod-388' }
        ]
      },
      {
        title: 'Extrait 10 ml',
        links: [
          { label: 'No:1', to: '/product/prod-466' },
          { label: 'No:2', to: '/product/prod-468' },
          { label: 'No:3', to: '/product/prod-381' },
          { label: 'No:4', to: '/product/prod-383' },
          { label: 'No:5', to: '/product/prod-385' },
          { label: 'No:6', to: '/product/prod-387' },
          { label: 'No:7', to: '/product/prod-389' }
        ]
      },
      {
        title: 'Lüks Parfüm Setleri',
        links: [
          { label: 'Set No:1', to: '/product/prod-390' },
          { label: 'Set No:2', to: '/product/prod-391' },
          { label: 'Set No:3', to: '/product/prod-392' },
          { label: 'Set No:4', to: '/product/prod-393' },
          { label: 'Set No:5', to: '/product/prod-394' },
          { label: 'Set No:6', to: '/product/prod-395' },
          { label: 'Set No:7', to: '/product/prod-396' }
        ]
      },
      {
        title: 'Koleksiyon',
        links: [
          { label: 'Tüm Parfum Artisanal', to: '/collections/parfum-artisanal' },
          { label: 'Travel Case', to: '/product/prod-453' },
          { label: 'Niş Parfümler', to: '/category/nis-parfum' }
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
          { label: 'L\'Atelier Eau de Parfum', to: '/product/prod-441' },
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
    promoLabel: 'Koleksiyonlar',
    promoTitle: 'İstanbul İmza Koleksiyonu',
    promoLink: '/collections/istanbul',
    columns: [
      {
        title: 'İmza Koleksiyonlar',
        links: [
          { label: 'Tüm Koleksiyonlar', to: '/collections' },
          { label: 'Kreasyonlar', to: '/collections?kind=creation' },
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
          { label: 'Amber · Yasemin · Gül · Ice', to: '/collections/amber' },
          { label: 'Greyfurt', to: '/collections/greyfurt' },
          { label: 'Mine Çiçeği & Zencefil', to: '/collections/mine-cicegi-zencefil' },
          { label: 'Limon Otu & Bal', to: '/collections/limon-otu-bal' },
          { label: 'Apple Cinnamon', to: '/collections/apple-cinnamon' },
          { label: 'Chestnut Caramel', to: '/collections/chestnut-caramel' },
          { label: 'Leopard', to: '/collections/leopard' }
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
          { label: 'Gül Kolonyası', to: '/collections/gul' },
          { label: 'Greyfurt Kolonya', to: '/product/prod-378' },
          { label: 'Mine Çiçeği & Zencefil Kolonya', to: '/product/prod-379' }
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
          { label: 'Dev Mumlar', to: '/category/dev-mumlar' },
          { label: 'Ev Aksesuarları', to: '/category/ev-aksesuarlari' },
          { label: 'Çubuklu Oda Kokusu 515 ml', to: '/category/cubuklu-oda-kokusu-515' },
          { label: 'Büyük Mumlar', to: '/category/buyuk-mumlar' },
          { label: 'Şamdan', to: '/category/samdan' },
          { label: 'Araba Kokusu', to: '/category/araba-kokusu' }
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
          { label: 'Duş Jelleri', to: '/category/dus-jelleri' },
          { label: 'Katı Sabunlar', to: '/category/kati-sabun' }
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
