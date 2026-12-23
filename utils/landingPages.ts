/**
 * Alt bilgideki tanıtım sayfalarının blok dizilimi. Sayfa düzeni ve bölüm başlıkları
 * referansla aynı sırayı izler; metinler ve görseller özgündür.
 */
export interface LandingLink {
  label: string
  to: string
}

export interface LandingCard {
  image: string
  title: string
  text?: string
  cta?: LandingLink
}

export interface LandingMilestone {
  year: string
  label: string
  title: string
  text: string
  image: string
}

export type LandingBlock =
  | { type: 'quote'; eyebrow: string; quote: string; author: string; image: string }
  | { type: 'hero'; image: string; title: string; eyebrow?: string; text?: string; cta?: LandingLink }
  | { type: 'intro'; title: string; eyebrow?: string; text?: string }
  | { type: 'split'; image: string; title: string; text: string; cta?: LandingLink; reverse?: boolean }
  | { type: 'cards'; columns: 2 | 3 | 4; ratio: string; items: LandingCard[] }
  | { type: 'banner'; image: string; alt: string }
  | { type: 'timeline'; title: string; items: LandingMilestone[] }

export interface LandingPage {
  blocks: LandingBlock[]
  /** Sayfanın altında ürün şeridi gösterilecek koleksiyon. */
  collection?: string
}

const product = (name: string) => `/images/products/${name}.jpg`
const banner = (n: number) => `/images/banners/hero-${n}.jpg`
const discover = (to: string): LandingLink => ({ label: 'Keşfedin', to })

export const LANDING_PAGES: Record<string, LandingPage> = {
  hikayemiz: {
    blocks: [
      { type: 'quote', eyebrow: 'Miras', quote: 'İyi bir koku, sabırla ve özenle hazırlanır.', author: 'Atelier Botanica Atölyesi', image: banner(1) },
      { type: 'split', image: product('cologne-1'), reverse: true, title: 'Eczacılık Geleneği Atelier Botanica’da Yaşıyor', text: 'Atölyemiz, eski eczane laboratuvarlarının ölçülü ve titiz çalışma biçiminden ilham alır. Her formül küçük denemelerle geliştirilir; koku, doku ve kalıcılık ayrı ayrı değerlendirilir.' },
      { type: 'split', image: product('diffuser-1'), title: 'Her İçeriğin Bir Amacı Var', text: 'Bir nota yalnızca güzel koktuğu için değil, bileşimde bir görevi olduğu için yer alır. İçerik listelerini açıkça paylaşır, gereksiz katkılardan kaçınırız.' },
      {
        type: 'timeline',
        title: 'Mirasımız',
        items: [
          { year: '1895', label: 'Başlangıç', title: 'Beyoğlu’nda küçük bir tezgâh', text: 'Hikâyemiz, bitkisel özlerle kişiye özel karışımlar hazırlayan küçük bir eczane kurgusuyla başlar.', image: product('cologne-2') },
          { year: '1920', label: 'Çıraklık', title: 'Çıraklığa giriş', text: 'Ölçmek, süzmek ve dinlendirmek atölyenin ilk dersleri olur. Tarifler özenle deftere işlenir.', image: product('liquid-soap') },
          { year: '1936', label: 'Ortaklık', title: 'Çıraklıktan ortaklığa', text: 'Ustalık paylaşıldıkça atölye büyür; kolonyanın yanına bakım ürünleri eklenir.', image: product('soap-bar-1') },
          { year: '1938', label: 'Lavanta', title: 'Bir ikon doğuyor', text: 'Lavanta ve narenciyeyi buluşturan kolonya, markanın en bilinen kokusu hâline gelir.', image: product('cologne-3') },
          { year: '1939', label: 'Devir', title: 'Tezgâh yeni ellere geçiyor', text: 'Formül arşivi düzenlenir ve yeni kuşağa eksiksiz aktarılır.', image: product('perfume-2') },
          { year: '2026', label: 'Bugün', title: 'Yüzyılı aşan bir bağlılık', text: 'Yeniden doldurulabilir şişeler ve sade ambalajlarla aynı özeni bugüne taşıyoruz.', image: product('perfume-1') }
        ]
      }
    ]
  },
  'heritage-store': {
    blocks: [
      { type: 'intro', eyebrow: 'Atelier Botanica', title: 'Heritage Store', text: 'Geçmiş ile bugünü aynı çatıda buluşturan mağaza kurgumuz: ahşap tezgâhlar, cam şişeler ve koku denemeleri için ayrılmış bir atölye köşesi. Bu eğitim projesindeki mağaza örnektir.' },
      { type: 'banner', image: banner(1), alt: 'Heritage Store atmosferi' },
      { type: 'cards', columns: 3, ratio: '4 / 3', items: [
        { image: product('cologne-4'), title: 'Eczane Tezgâhı' },
        { image: product('candle-1'), title: 'Koku Odası' },
        { image: product('diffuser-2'), title: 'Arşiv Rafları' }
      ] },
      { type: 'split', image: product('gift-home'), title: 'Atölyede Bir Gün', text: 'Ziyaretçiler nota kartlarıyla kokuları karşılaştırabilir, hediye paketini yerinde hazırlatabilir.', cta: { label: 'Mağazaları Gör', to: '/stores' } }
    ]
  },
  'yeni-yil-2027': {
    blocks: [
      { type: 'hero', image: banner(4), eyebrow: 'Celebrate', title: 'Together & Brighter', text: 'Yılbaşına özel, sınırlı sayıda hazırlanan yeni koleksiyonlarımızla sevdiklerinizle bir araya gelmenin sıcaklığını keşfedin.', cta: { label: 'Yılbaşı Koleksiyonunu Keşfedin', to: '/category/yilbasi-ozel' } },
      { type: 'cards', columns: 2, ratio: '1 / 1', items: [
        { image: product('candle-2'), title: 'Apple Cinnamon', text: 'Elma ve tarçının tanıdık sıcaklığı.', cta: discover('/collections/apple-cinnamon') },
        { image: product('candle-3'), title: 'Chestnut Caramel', text: 'Kestane ve karamelle yumuşak bir kış akşamı.', cta: discover('/collections/chestnut-caramel') }
      ] },
      { type: 'split', image: product('gift-closed'), title: 'Her Keşifte Yeni Bir Heyecan', text: 'Advent Calendar’ın her kapağında küçük bir sürpriz saklı. Kendiniz için de, sevdikleriniz için de günleri saymanın keyifli bir yolu.', cta: { label: 'Advent Calendar’ı Keşfedin', to: '/product/prod-360' } },
      { type: 'split', image: product('gift-set'), reverse: true, title: 'Yeni Yıla Güzel Dileklerle', text: 'Wish Kit, dileklerinize eşlik edecek bir koku ritüeli sunar.', cta: { label: 'Wish Kit’i Keşfedin', to: '/product/prod-361' } },
      { type: 'cards', columns: 4, ratio: '7 / 8', items: [
        { image: product('perfume-1'), title: 'İstanbul Koleksiyonu', text: 'Baharatlı ve sıcak notalar.', cta: discover('/collections/istanbul') },
        { image: product('perfume-6'), title: 'İstanbul Golden Hour Koleksiyonu', text: 'Gün batımının altın ışığı.', cta: discover('/collections/istanbul-golden-hour') },
        { image: product('diffuser-4'), title: 'Bereket Koleksiyonu', text: 'Yeni yıl için iyi dilekler.', cta: discover('/collections/bereket') },
        { image: product('perfume-4'), title: 'Parfum Artisanal Koleksiyonu', text: 'Yoğun ve kalıcı özler.', cta: discover('/collections/parfum-artisanal') }
      ] },
      { type: 'intro', title: 'Yeni Yılın Koku Notaları', text: 'Tarçın, elma, kestane, karamel ve amber: kışın sofraya, eve ve hediye paketlerine en çok yakışan notalar.' }
    ]
  },
  'leopar-koleksiyonu': {
    collection: 'leopard',
    blocks: [
      { type: 'split', image: product('candle-5'), title: 'İkonik leopar deseniyle ev dekorasyonunda güçlü bir stil vurgusu', text: 'Sınırlı sayıda üretilen Leopard koleksiyonu, sıcak notalarıyla yaşam alanlarına karakter katar.', cta: discover('/collections/leopard') },
      { type: 'intro', eyebrow: 'Atelier Botanica’dan leopar etkisi', title: 'Deseniyle dikkat çeken, kokusuyla iz bırakan bir seri' },
      { type: 'cards', columns: 2, ratio: '1 / 1', items: [
        { image: product('candle-4'), title: 'Leopard Mum', cta: discover('/product/prod-445') },
        { image: product('diffuser-3'), title: 'Leopard Çubuklu Oda Kokusu', cta: discover('/product/prod-484') }
      ] }
    ]
  },
  'sevgililer-gunu': {
    blocks: [
      { type: 'hero', image: banner(3), eyebrow: 'Sevgiyle paylaş', title: 'Share with Love', cta: { label: 'Alışverişe Başlayın', to: '/category/hediye-setleri' } },
      { type: 'split', image: product('gift-perfume'), title: 'İmza Kokuyu Hediye Edin', text: 'Gün boyu eşlik edecek bir Eau de Parfum, en kişisel hediyelerden biridir.', cta: discover('/category/parfum-hediye-setleri') },
      { type: 'split', image: product('gift-home'), reverse: true, title: 'Evde Birlikte Geçen Akşamlar', text: 'Mum ve oda kokusuyla hazırlanan setler, evdeki anları daha özel kılar.', cta: discover('/category/ev-kokusu-setleri') },
      { type: 'banner', image: banner(2), alt: 'Sevgililer Günü seçkisi' },
      { type: 'intro', title: 'Ayrıcalıklı Servislerimiz' },
      { type: 'cards', columns: 2, ratio: '3 / 2', items: [
        { image: product('gift-closed'), title: 'Hediye Paketi' },
        { image: product('gift-mini'), title: 'Hediye Notu' },
        { image: product('perfume-travel'), title: 'Deneme Boyları' },
        { image: product('gift-cologne'), title: 'Mağazadan Teslim' }
      ] }
    ]
  },
  'golden-hour': {
    collection: 'istanbul-golden-hour',
    blocks: [
      { type: 'banner', image: banner(2), alt: 'İstanbul Golden Hour' },
      { type: 'intro', title: 'İstanbul Golden Hour’ı Hissedin', text: 'Güneş Boğaz’a yaklaşırken şehrin aldığı altın rengi anlatan sıcak ve ışıltılı bir seri.' },
      { type: 'intro', eyebrow: 'İstanbul bathed in golden light', title: 'İstanbul Golden Hour Eau de Parfum', text: 'Turunçgil açılışı, çiçeksi kalp ve amber dip notaları.' },
      { type: 'split', image: product('perfume-6'), reverse: true, title: 'İstanbul Golden Hour Parfüm', text: 'Akşamüstünün yumuşak ışığı gibi tende yavaşça açılır.', cta: discover('/product/prod-111') },
      { type: 'split', image: product('diffuser-5'), title: 'İstanbul Golden Hour Ev Kokusu', text: 'Aynı sıcaklığı yaşam alanınıza taşıyan oda kokuları ve mumlar.', cta: discover('/collections/istanbul-golden-hour') },
      { type: 'split', image: product('body-lotion-1'), reverse: true, title: 'İstanbul Golden Hour Banyo ve Vücut Bakımı', text: 'Kokuyu katman katman taşımak için bakım ürünleri.', cta: discover('/category/banyo-vucut') }
    ]
  },
  'bosphorus-talks': {
    blocks: [
      { type: 'hero', image: banner(1), eyebrow: 'Bosphorus', title: 'Talks', text: 'Boğaz’ı yaşayan ve Boğaz’da yaşayan dostlarımıza sorduk.' },
      { type: 'cards', columns: 4, ratio: '9 / 16', items: ['perfume-9', 'perfume-10', 'perfume-11', 'perfume-7', 'perfume-8', 'cologne-5', 'cologne-6', 'candle-1'].map((name, index) => ({
        image: product(name),
        title: `Boğaz Sohbetleri ${index + 1}`
      })) }
    ]
  },
  'jcr-koleksiyonu': {
    collection: 'jcr-koleksiyonu',
    blocks: [
      { type: 'banner', image: banner(3), alt: 'J.C.R. Koleksiyonu' },
      { type: 'split', image: product('perfume-2'), title: 'Kurucu Ruha Saygıyla', text: 'J.C.R. serisi, eczane tezgâhından parfüm atölyesine uzanan yolculuğu anlatır.', cta: discover('/product/prod-116') },
      { type: 'split', image: product('perfume-3'), reverse: true, title: 'Botanik Bir Karakter', text: 'Aromatik otlar ve odunsu notalar, zamansız bir imza oluşturur.' },
      { type: 'split', image: product('perfume-5'), title: 'Koleksiyonun Ayrıntıları', text: 'Koyu cam, sade etiket ve elle tamamlanan kapak ayrıntıları.' },
      { type: 'banner', image: banner(1), alt: 'Atölye' },
      { type: 'cards', columns: 2, ratio: '3 / 2', items: [
        { image: product('gift-perfume-2'), title: 'Hediye Setleri', cta: discover('/category/hediye-setleri') },
        { image: product('cologne-1'), title: 'Kolonyalar', cta: discover('/category/kolonya') }
      ] }
    ]
  }
}
