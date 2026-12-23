import type { LegalSection } from '~/components/organisms/LegalContentSection.vue'

export interface InfoPage {
  slug: string
  title: string
  description: string
  sections: LegalSection[]
  documentNo?: string
  cta?: { label: string; to: string }
}

export const INFO_PAGES: InfoPage[] = [
  { slug: 'yeni-yil-2027', title: 'Yeni Yıl 2027', description: 'Yılbaşına özel koleksiyonlar.', sections: [] },
  { slug: 'leopar-koleksiyonu', title: 'Leopar Koleksiyonu', description: 'Sınırlı sayıda Leopard ev koleksiyonu.', sections: [] },
  { slug: 'golden-hour', title: 'İstanbul Golden Hour', description: 'Gün batımından ilham alan koku serisi.', sections: [] },
  { slug: 'jcr-koleksiyonu', title: 'Yeni JCR Koleksiyonu', description: 'J.C.R. imza serisi.', sections: [] },
  {
    slug: 'heritage-store',
    title: 'Heritage Store',
    description: 'Atölye ruhunu yaşatan miras mağazası konsepti.',
    sections: [
      { heading: 'Konsept', body: 'Heritage Store; ahşap tezgâhlar, cam şişeler ve koku atölyesiyle eczacılık geleneğini anlatan bir mağaza kurgusudur.' },
      { heading: 'Ziyaret', body: 'Bu eğitim projesindeki mağaza bilgileri örnektir. Mağaza listesini mağaza bulucudan inceleyebilirsiniz.' }
    ],
    cta: { label: 'Mağazaları Gör', to: '/stores' }
  },
  {
    slug: 'yonetim-sistemi',
    title: 'Entegre Yönetim Sistemi Kapsamı',
    description: 'Kalite, çevre ve iş güvenliği yaklaşımının örnek kapsam metni.',
    sections: [
      { heading: 'Kapsam', body: 'Koku, kişisel bakım ve ev ürünlerinin tasarımı, hazırlanması ve sunumu süreçleri hedeflenen kapsam içindedir.' },
      { heading: 'Not', body: 'Bu metin ders projesi için yazılmış bir örnektir; herhangi bir belgelendirme veya denetim iddiası taşımaz.' }
    ]
  },
  {
    slug: 'kalite-politikasi',
    documentNo: 'AB-PL-01',
    title: 'Entegre Kalite Politikası',
    description: 'Ürün ve hizmet kalitesine ilişkin örnek ilkeler.',
    sections: [
      { heading: 'İlkeler', body: 'Açık ürün bilgisi, izlenebilir hammadde, düzenli geri bildirim ve sürekli iyileştirme temel ilkelerdir.' },
      { heading: 'Not', body: 'Bu sayfa eğitim amaçlı örnek içeriktir.' }
    ]
  },
  {
    slug: 'kimyasal-yonetimi',
    documentNo: 'AB-PL-02',
    title: 'Kimyasal Yönetim Politikası',
    description: 'İçerik ve ambalaj güvenliğine ilişkin örnek ilkeler.',
    sections: [
      { heading: 'İlkeler', body: 'Kimyasalların güvenli saklanması, etiketlenmesi ve alerjen bilgilerinin açıkça sunulması hedeflenir.' },
      { heading: 'Not', body: 'Bu sayfa eğitim amaçlı örnek içeriktir.' }
    ]
  },
  {
    slug: 'havale-bilgileri',
    title: 'Havale Bilgileri',
    description: 'Havale ile ödeme hakkında bilgilendirme.',
    sections: [
      { heading: 'Gerçek ödeme alınmaz', body: 'Bu site bir ders projesidir. Banka hesabı veya IBAN yayınlanmaz ve hiçbir ödeme kabul edilmez.' },
      { heading: 'Sipariş akışı', body: 'Ödeme adımı yalnızca simülasyondur; sipariş oluşturmak için para göndermeniz gerekmez.' }
    ]
  },
  {
    slug: 'bilgi-toplumu-hizmetleri',
    title: 'Bilgi Toplumu Hizmetleri',
    description: 'Şirket bilgileri sayfasının ders projesindeki karşılığı.',
    sections: [
      { heading: 'Ticari kayıt yok', body: 'Atelier Botanica bir ders projesidir; ticaret sicili, MERSİS numarası veya vergi kaydı bulunmaz.' }
    ]
  },
  {
    slug: 'cerez-politikasi',
    title: 'Çerez Politikası',
    description: 'Tarayıcıda saklanan verilerin açıklaması.',
    sections: [
      { heading: 'Saklanan veriler', body: 'Sepet, favoriler ve oturum bilgisi sitenin çalışması için tarayıcınızın yerel depolamasında tutulur.' },
      { heading: 'Reklam ve izleme', body: 'Sitede reklam veya üçüncü taraf izleme çerezi kullanılmaz.' }
    ],
    cta: { label: 'Gizlilik Politikası', to: '/privacy-policy' }
  },
  {
    slug: 'bosphorus-talks',
    title: 'Bosphorus Talks',
    description: 'Boğaz temalı kokular üzerine editoryal seri.',
    sections: [
      { heading: 'Seri hakkında', body: 'Bosphorus Talks; deniz esintisi, lavanta ve vetiver notalarının şehirle ilişkisini anlatan bir editoryal seridir.' }
    ],
    cta: { label: 'İstanbul Bosphorus Koleksiyonu', to: '/collections/istanbul-bosphorus' }
  },
  {
    slug: 'sevgililer-gunu',
    title: 'Sevgililer Günü’ne Özel',
    description: 'Sevdikleriniz için koku ve bakım hediyesi önerileri.',
    sections: [
      { heading: 'Nasıl seçilir?', body: 'Gün boyu eşlik edecek bir Eau de Parfum, ev için bir mum veya ikisini bir araya getiren hazır bir set iyi bir başlangıçtır.' }
    ],
    cta: { label: 'Hediye Setlerini Gör', to: '/category/hediye-setleri' }
  }
]

export function findInfoPage(slug: string): InfoPage | undefined {
  return INFO_PAGES.find((page) => page.slug === slug)
}
