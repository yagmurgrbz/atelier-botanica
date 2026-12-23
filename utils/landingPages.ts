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
  | { type: 'hero'; image: string; title: string; eyebrow?: string; text?: string; cta?: LandingLink; light?: boolean; boxed?: boolean }
  | { type: 'intro'; title: string; eyebrow?: string; text?: string; cta?: LandingLink }
  | {
      type: 'split'
      image: string
      title: string
      text: string
      eyebrow?: string
      cta?: LandingLink
      reverse?: boolean
      /** full: ekran genişliği, box: çerçeveli kutu, band: açık gri şerit. */
      variant?: 'full' | 'box' | 'band'
      tone?: 'red' | 'gold'
    }
  | { type: 'cards'; columns: 2 | 3 | 4; ratio: string; items: LandingCard[]; framed?: boolean }
  | { type: 'duo'; items: LandingCard[] }
  | { type: 'notes'; eyebrow: string; title: string; items: { title: string; text: string }[] }
  | {
      type: 'showcase'
      eyebrow: string
      title: string
      images: [string, string]
      /** Vitrindeki iki ürün ve tema görselleri. */
      cards: [{ id: string; image: string }, { id: string; image: string }]
    }
  | { type: 'mosaic'; images: string[] }
  | { type: 'map'; label: string }
  | { type: 'banner'; image: string; alt: string }
  | { type: 'timeline'; title: string; items: LandingMilestone[] }

export interface LandingPage {
  blocks: LandingBlock[]
  /** Sayfanın altında ürün şeridi gösterilecek koleksiyon. */
  collection?: string
  /** Sayfa zemini. */
  tone?: 'gold'
}

const product = (name: string) => `/images/products/${name}.jpg`
const banner = (n: number) => `/images/banners/hero-${n}.jpg`
const art = (name: string) => `/images/pages/${name}.svg`
const discover = (to: string): LandingLink => ({ label: 'Keşfedin', to })

export const LANDING_PAGES: Record<string, LandingPage> = {
  hikayemiz: {
    blocks: [
      { type: 'quote', eyebrow: 'Miras', quote: 'İyi bir koku, sabırla ve özenle hazırlanır.', author: 'Atelier Botanica Atölyesi', image: banner(1) },
      { type: 'split', variant: 'band', image: product('cologne-1'), reverse: true, title: 'Eczacılık Geleneği Atelier Botanica’da Yaşıyor', text: 'Atölyemiz, eski eczane laboratuvarlarının ölçülü ve titiz çalışma biçiminden ilham alır. Her formül küçük denemelerle geliştirilir; koku, doku ve kalıcılık ayrı ayrı değerlendirilir.' },
      { type: 'split', variant: 'band', image: art('heritage-raf'), title: 'Her İçeriğin Bir Amacı Var', text: 'Bir nota yalnızca güzel koktuğu için değil, bileşimde bir görevi olduğu için yer alır. İçerik listelerini açıkça paylaşır, gereksiz katkılardan kaçınırız.' },
      {
        type: 'timeline',
        title: 'Mirasımız',
        items: [
          { year: '1895', label: 'Başlangıç', title: 'Beyoğlu’nda küçük bir tezgâh', text: 'Hikâyemiz, bitkisel özlerle kişiye özel karışımlar hazırlayan küçük bir eczane kurgusuyla başlar.', image: art('heritage-raf') },
          { year: '1920', label: 'Çıraklık', title: 'Çıraklığa giriş', text: 'Ölçmek, süzmek ve dinlendirmek atölyenin ilk dersleri olur. Tarifler özenle deftere işlenir.', image: product('liquid-soap') },
          { year: '1936', label: 'Ortaklık', title: 'Çıraklıktan ortaklığa', text: 'Ustalık paylaşıldıkça atölye büyür; kolonyanın yanına bakım ürünleri eklenir.', image: product('soap-bar-1') },
          { year: '1938', label: 'Lavanta', title: 'Bir ikon doğuyor', text: 'Lavanta ve narenciyeyi buluşturan kolonya, markanın en bilinen kokusu hâline gelir.', image: product('cologne-3') },
          { year: '1939', label: 'Devir', title: 'Tezgâh yeni ellere geçiyor', text: 'Formül arşivi düzenlenir ve yeni kuşağa eksiksiz aktarılır.', image: art('jcr-1') },
          { year: '2026', label: 'Bugün', title: 'Yüzyılı aşan bir bağlılık', text: 'Yeniden doldurulabilir şişeler ve sade ambalajlarla aynı özeni bugüne taşıyoruz.', image: product('perfume-1') }
        ]
      }
    ]
  },
  'heritage-store': {
    blocks: [
      { type: 'intro', eyebrow: 'Atelier Botanica', title: 'Heritage Store', text: 'Geçmiş ile bugünü aynı çatıda buluşturan mağaza kurgumuz: ahşap tezgâhlar, cam şişeler ve koku denemeleri için ayrılmış bir atölye köşesi. Bu eğitim projesindeki mağaza örnektir.' },
      { type: 'banner', image: art('heritage-raf'), alt: 'Heritage Store rafları' },
      { type: 'intro', title: '“Eczane tezgâhının sakinliğini bugünün mağazasına taşımak istedik.”', text: 'Atelier Botanica tasarım ekibi' },
      { type: 'cards', columns: 3, ratio: '1 / 1', framed: true, items: [
        { image: art('heritage-raf'), title: 'Geçmişten Günümüze Bir Yolculuk', text: 'Raflar, eski eczanelerin düzenini anımsatan bir sırayla yerleştirildi.' },
        { image: product('gift-home'), title: 'Özel Konsept Mağazacılık Deneyimi', text: 'Nota kartlarıyla kokular karşılaştırılabilir, hediye paketi yerinde hazırlanabilir.' },
        { image: product('cologne-4'), title: 'Kişiye Özel Ürün Yolculuğu', text: 'Şişe seçimi ve etikete isim yazımı mağaza kurgusunun parçasıdır.' }
      ] },
      { type: 'split', image: art('jcr-2'), title: 'Atölyede Bir Gün', text: 'Gün, tezgâhtaki deneme şişelerinin hazırlanmasıyla başlar. Ziyaretçiler koku ailelerini tanır, sevdikleri notaları birlikte seçer.', cta: { label: 'Mağazaları Gör', to: '/stores' } },
      { type: 'map', label: 'Harita alanı (örnek mağaza, gerçek konum yoktur)' }
    ]
  },
  'yeni-yil-2027': {
    blocks: [
      { type: 'hero', image: banner(4), eyebrow: 'Celebrate', title: 'Together & Brighter', text: 'Yılbaşına özel, sınırlı sayıda hazırlanan yeni koleksiyonlarımızla sevdiklerinizle bir araya gelmenin sıcaklığını keşfedin.', cta: { label: 'Yılbaşı Koleksiyonunu Keşfedin', to: '/category/yilbasi-ozel' } },
      { type: 'intro', title: '', text: 'Işıkların yandığı, sofraların kurulduğu günlerde evinize eşlik edecek kokuları ve hediyeleri bir araya getirdik.' },
      { type: 'duo', items: [
        { image: product('candle-2'), title: 'Apple Cinnamon', text: 'Elma ve tarçının tanıdık sıcaklığı.', cta: discover('/collections/apple-cinnamon') },
        { image: product('candle-3'), title: 'Chestnut Caramel', text: 'Kestane ve karamelle yumuşak bir kış akşamı.', cta: discover('/collections/chestnut-caramel') }
      ] },
      { type: 'split', variant: 'full', reverse: true, image: art('advent'), title: 'Her Keşifte Yeni Bir Heyecan', text: 'Advent Calendar’ın her kapağında küçük bir sürpriz saklı. Kendiniz için de, sevdikleriniz için de günleri saymanın keyifli bir yolu.', cta: { label: 'Advent Calendar’ı Keşfedin', to: '/product/prod-360' } },
      { type: 'split', variant: 'full', image: art('wish-kit'), title: 'Yeni Yıla Güzel Dileklerle', text: 'Wish Kit, dileklerinize eşlik edecek bir koku ritüeli sunar.', cta: { label: 'Wish Kit’i Keşfedin', to: '/product/prod-361' } },
      { type: 'cards', columns: 4, ratio: '7 / 8', framed: true, items: [
        { image: product('perfume-1'), title: 'İstanbul Koleksiyonu', text: 'Baharatlı ve sıcak notalar.', cta: discover('/collections/istanbul') },
        { image: art('golden-parfum'), title: 'İstanbul Golden Hour Koleksiyonu', text: 'Gün batımının altın ışığı.', cta: discover('/collections/istanbul-golden-hour') },
        { image: product('diffuser-4'), title: 'Bereket Koleksiyonu', text: 'Yeni yıl için iyi dilekler.', cta: discover('/collections/bereket') },
        { image: product('perfume-4'), title: 'Parfum Artisanal Koleksiyonu', text: 'Yoğun ve kalıcı özler.', cta: discover('/collections/parfum-artisanal') }
      ] },
      { type: 'notes', eyebrow: 'Kutlamalara eşlik eden notalar', title: 'Yeni Yılın Koku Notaları', items: [
        { title: 'Kırmızı Elma', text: 'Canlı ve meyvemsi açılış.' },
        { title: 'Tarçın & Karanfil', text: 'Baharatlı, sıcak bir kalp.' },
        { title: 'Kestane', text: 'Yumuşak ve kavrulmuş dokunuş.' },
        { title: 'Karamel', text: 'Tatlı ve sarıp sarmalayan iz.' },
        { title: 'Çam', text: 'Orman serinliği.' },
        { title: 'Vanilya & Amber', text: 'Kalıcı, huzurlu kapanış.' }
      ] }
    ]
  },
  'leopar-koleksiyonu': {
    collection: 'leopard',
    blocks: [
      { type: 'split', image: art('leopar-ortam'), eyebrow: 'Atelier Botanica’dan leopar etkisi', title: 'İkonik leopar deseniyle ev dekorasyonunda güçlü bir stil vurgusu', text: 'Sınırlı sayıda üretilen Leopard koleksiyonu, desenli camı ve sıcak notalarıyla yaşam alanlarına karakter katar.' },
      { type: 'showcase', eyebrow: 'Atelier Botanica’dan leopar etkisi', title: 'İkonik leopar deseniyle ev dekorasyonunda güçlü bir stil vurgusu', images: [art('leopar-ortam'), art('leopar-masa')], cards: [{ id: 'prod-445', image: art('leopar-mum') }, { id: 'prod-484', image: art('leopar-difuzor') }] },
      { type: 'intro', title: '', text: 'Leopard koleksiyonu mum ve çubuklu oda kokusu formlarını bir araya getirir. Desen, evde tek başına dekoratif bir obje gibi durur; koku ise odayı yavaşça sarar.' }
    ]
  },
  'sevgililer-gunu': {
    blocks: [
      { type: 'hero', light: true, image: art('sevgi-hero'), eyebrow: 'Sevgiyle paylaş', title: 'Share with Love', cta: { label: 'Alışverişe Başlayın', to: '/category/hediye-setleri' } },
      { type: 'split', variant: 'box', tone: 'red', image: art('sevgi-kutu'), title: 'Sınırlı Sayıda', text: 'Sevgililer Günü’ne özel hazırlanan hediye setleriyle kutlamayı paylaşın.', cta: discover('/category/parfum-hediye-setleri') },
      { type: 'split', variant: 'box', tone: 'red', reverse: true, image: art('sevgi-bakim'), title: 'Paylaşılacak Bir Koku', text: 'Birlikte seçilen bir koku, o günü her kullanımda hatırlatır.', cta: discover('/category/parfum') },
      { type: 'banner', image: banner(2), alt: 'Sevgililer Günü seçkisi' },
      { type: 'intro', title: 'Ayrıcalıklı Servislerimiz' },
      { type: 'cards', columns: 2, ratio: '3 / 2', items: [
        { image: art('sevgi-kutu'), title: 'Hediye Paketi', text: 'Sepette hediye paketi seçeneğini işaretleyin.' },
        { image: product('gift-mini'), title: 'Hediye Notu', text: 'Siparişinize kendi cümlelerinizi ekleyin.' },
        { image: product('diffuser-2'), title: 'Mağazalarımız', text: 'Kokuları yerinde deneyerek seçin.' },
        { image: product('gift-closed'), title: 'Hızlı Teslimat', text: 'Seçili bölgelerde aynı gün teslimat.' }
      ] }
    ]
  },
  'golden-hour': {
    collection: 'istanbul-golden-hour',
    tone: 'gold',
    blocks: [
      { type: 'banner', image: art('golden-hero'), alt: 'İstanbul’da gün batımı' },
      { type: 'intro', title: 'İstanbul Golden Hour’ı Hissedin', text: 'Güneş Boğaz’a yaklaşırken şehrin aldığı altın rengi anlatan sıcak ve ışıltılı bir seri.' },
      { type: 'banner', image: art('golden-genis'), alt: 'İstanbul Golden Hour parfümü' },
      { type: 'intro', eyebrow: 'İstanbul bathed in golden light', title: 'İstanbul Golden Hour Eau de Parfum', text: 'Turunçgil açılışı, çiçeksi kalp ve amber dip notaları.', cta: discover('/product/prod-111') },
      { type: 'mosaic', images: [1, 2, 3, 4, 5, 6, 7].map((i) => art(`golden-${i}`)) },
      { type: 'split', variant: 'box', tone: 'gold', reverse: true, image: art('golden-parfum'), title: 'İstanbul Golden Hour Parfüm', text: 'Akşamüstünün yumuşak ışığı gibi tende yavaşça açılır.', cta: discover('/product/prod-111') },
      { type: 'split', variant: 'box', tone: 'gold', image: art('golden-ev'), title: 'İstanbul Golden Hour Ev Kokusu', text: 'Aynı sıcaklığı yaşam alanınıza taşıyan oda kokuları ve mumlar.', cta: discover('/collections/istanbul-golden-hour') },
      { type: 'split', variant: 'box', tone: 'gold', reverse: true, image: art('golden-bakim'), title: 'İstanbul Golden Hour Banyo ve Vücut Bakımı', text: 'Kokuyu katman katman taşımak için bakım ürünleri.', cta: discover('/category/banyo-vucut') }
    ]
  },
  'bosphorus-talks': {
    blocks: [
      { type: 'hero', boxed: true, image: art('bosphorus-dalga'), eyebrow: 'Bosphorus', title: 'Talks', text: 'Boğaz’ı yaşayan ve Boğaz’da yaşayan dostlarımıza sorduk.' },
      { type: 'cards', columns: 4, ratio: '9 / 16', items: ['Sabah Vapuru', 'Kıyıda Balıkçı', 'Akşam Yürüyüşü', 'Yalı Bahçesi', 'İskele Kahvesi', 'Gece Işıkları', 'Lodos Günü', 'Erguvan Zamanı'].map((title, index) => ({
        image: art(`bosphorus-${index + 1}`),
        title,
        cta: discover('/collections/istanbul-bosphorus')
      })) }
    ]
  },
  'jcr-koleksiyonu': {
    collection: 'jcr-koleksiyonu',
    blocks: [
      { type: 'banner', image: art('jcr-hero'), alt: 'J.C.R. koleksiyonu illüstrasyonu' },
      { type: 'split', variant: 'box', tone: 'gold', image: art('jcr-1'), title: 'Kurucu Ruha Saygıyla', text: 'J.C.R. serisi, eczane tezgâhından parfüm atölyesine uzanan yolculuğu anlatır.', cta: discover('/product/prod-116') },
      { type: 'split', variant: 'box', tone: 'gold', reverse: true, image: art('jcr-2'), title: 'Zamanda Bir Yolculuk', text: 'Aromatik otlar ve odunsu notalar, zamansız bir imza oluşturur.', cta: discover('/collections/jcr-koleksiyonu') },
      { type: 'split', variant: 'box', tone: 'gold', image: art('jcr-3'), title: 'Büyüleyici Nadir ve Değerli İçerikler', text: 'Koyu cam, sade etiket ve özenle seçilen özler koleksiyonun ayrıntılarını oluşturur.', cta: discover('/category/parfum') },
      { type: 'banner', image: art('jcr-yolculuk'), alt: 'Zamanda bir yolculuk' },
      { type: 'cards', columns: 2, ratio: '3 / 2', items: [
        { image: art('sevgi-kutu'), title: 'Hediye Paketi', text: 'Sepette hediye paketi seçeneğini işaretleyin.' },
        { image: art('jcr-2'), title: 'Hızlı Teslimat', text: 'Seçili bölgelerde aynı gün teslimat.' },
        { image: art('heritage-raf'), title: 'Mağazalarımız', text: 'Koleksiyonu yerinde deneyin.', cta: discover('/stores') },
        { image: art('leopar-masa'), title: 'Diğer Ev Koleksiyonları', text: 'Mum ve oda kokularını inceleyin.', cta: discover('/category/ev-dekorasyonu') }
      ] }
    ]
  }
}
