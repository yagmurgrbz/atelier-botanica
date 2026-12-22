<script setup lang="ts">
import { computed, ref } from 'vue'
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import CollectionHero from '~/components/organisms/CollectionHero.vue'
import FaqAccordion, { type FaqItem } from '~/components/organisms/FaqAccordion.vue'
import Breadcrumb from '~/components/molecules/Breadcrumb.vue'

definePageMeta({
  layout: false
})

const title = 'Sıkça Sorulan Sorular | Atelier Botanica'
const description =
  'Sipariş, kargo, ücretsiz teslimat, iade koşulları, refill kullanımı ve müşteri hizmetleri hakkında sıkça sorulan sorular.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
  ogImage: '/images/banners/hero-1.jpg'
})

const searchQuery = ref('')

const faqItems: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Siparişim ne zaman kargoya verilir?',
    answer:
      'Hafta içi saat 15:00’e kadar verilen siparişler aynı iş günü, sonraki siparişler ise ertesi iş günü kargoya teslim edilir.'
  },
  {
    id: 'faq-2',
    question: 'Ücretsiz kargo alt limiti nedir?',
    answer:
      '1.500 TL ve üzeri tüm siparişlerinizde standart kargo ücretsizdir. 1.500 TL altındaki siparişlerde standart kargo ücreti 89,90 TL olarak uygulanır.'
  },
  {
    id: 'faq-3',
    question: 'Aynı gün teslimat seçeneği hangi bölgelerde geçerlidir?',
    answer:
      'İstanbul içi seçili ilçelerde hafta içi saat 11:00’e kadar verilen siparişlerde Aynı Gün Teslimat seçeneği sunulmaktadır.'
  },
  {
    id: 'faq-4',
    question: 'Ürün iadesi veya değişimi nasıl yapılır?',
    answer:
      'Teslimat tarihinden itibaren 14 gün içinde ambalajı açılmamış, koruyucu bandı bozulmamış ve kullanılmamış ürünleri faturanız ile birlikte ücretsiz iade edebilirsiniz.'
  },
  {
    id: 'faq-5',
    question: 'İade ücretim ne zaman hesabıma yatar?',
    answer:
      'İade ettiğiniz ürünler depomuza ulaşıp incelendikten sonra 3 iş günü içinde onaylanır ve ödeme yöntemine bağlı olarak 2-7 iş günü içinde hesabınıza iade edilir.'
  },
  {
    id: 'faq-6',
    question: 'Hediye paketi ve hediye notu ekleyebilir miyim?',
    answer:
      'Evet, sepet ve ödeme adımlarında hediye paketi seçeneğini işaretleyebilir ve alıcıya özel hediye notunuzu iletebilirsiniz.'
  },
  {
    id: 'faq-7',
    question: 'Refill (yedek şişe) ürünleri nasıl kullanılır?',
    answer:
      'Çubuklu oda kokusu, sıvı sabun ve kolonya refill ambalajlarımız, mevcut cam şişenizi yeniden doldurmanız için pratik dökme başlığı ile sunulmaktadır.'
  },
  {
    id: 'faq-8',
    question: 'Siparişimi nasıl takip edebilirim?',
    answer:
      'Üye olarak verdiğiniz siparişlerin durumunu Hesabım > Siparişlerim sayfasından anlık olarak takip edebilirsiniz.'
  },
  {
    id: 'faq-9',
    question: 'Üye olmadan misafir olarak alışveriş yapabilir miyim?',
    answer:
      'Evet, ödeme adımında "Misafir Olarak Devam Et" seçeneğini kullanarak üyelik oluşturmadan siparişinizi tamamlayabilirsiniz.'
  },
  {
    id: 'faq-10',
    question: 'Kupon kodumu nerede kullanabilirim?',
    answer:
      'Sepetim sayfasındaki "Kupon Kodu" alanına indirim kodunuzu girerek sepet tutarınıza anında indirim uygulayabilirsiniz.'
  },
  {
    id: 'faq-11',
    question: 'Çubuklu oda kokusunun yayılımını nasıl artırabilirim?',
    answer:
      'Çubukları haftada bir kez ters çevirerek koku yoğunluğunu tazeleyebilirsiniz. Daha hafif bir yayılım için daha az sayıda çubuk kullanabilirsiniz.'
  },
  {
    id: 'faq-12',
    question: 'Ürünleriniz hayvanlar üzerinde test ediliyor mu?',
    answer:
      'Hayır. Atelier Botanica olarak hiçbir ürünümüzde ve ham maddemizde hayvanlar üzerinde test yapmıyoruz.'
  },
  {
    id: 'faq-13',
    question: 'Mağazada kişiselleştirme ve şişe dolumu yapıyor musunuz?',
    answer:
      'Nişantaşı Flagship ve Beyoğlu Tarihi Konsept mağazalarımızda seçili parfüm ve kolonyalar için refill dolum ve isim baskı hizmeti sunuyoruz.'
  },
  {
    id: 'faq-14',
    question: 'Kurumsal hediye siparişleri için nasıl iletişime geçebilirim?',
    answer:
      'Kurumsal Satış sayfamızdaki talep formunu doldurarak veya kurumsal@atelierbotanica.edu adresine yazarak özel teklif alabilirsiniz.'
  },
  {
    id: 'faq-15',
    question: 'Ürünlerin son kullanma tarihi ve saklama koşulları nelerdir?',
    answer:
      'Parfüm ve kolonya ürünleri doğrudan güneş ışığından uzak, serin ve kuru bir ortamda saklandığında açıldıktan sonra 24-36 ay boyunca koku kalitesini korur.'
  }
]

const filteredFaqItems = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return faqItems
  return faqItems.filter(
    (item) =>
      item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q)
  )
})
</script>

<template>
  <DefaultPageShell>
    <CollectionHero
      eyebrow="Yardım Merkezi"
      title="Sıkça Sorulan Sorular"
      description="Sipariş, teslimat, iade, refill ve ürün bakımı hakkında merak edilenler."
    />

    <div class="container static-page">
      <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'SSS' }]" />

      <div class="faq-contact-grid">
        <div class="faq-contact-card">
          <p class="faq-contact-card__label">Müşteri Hizmetleri</p>
          <p class="faq-contact-card__value">0850 555 18 95</p>
          <p class="faq-contact-card__sub">Hafta içi 09:00 - 18:00</p>
        </div>
        <div class="faq-contact-card">
          <p class="faq-contact-card__label">Hızlı Destek</p>
          <p class="faq-contact-card__value">Canlı Destek & WhatsApp</p>
          <p class="faq-contact-card__sub">Sipariş ve teslimat takibi</p>
        </div>
        <div class="faq-contact-card">
          <p class="faq-contact-card__label">E-posta</p>
          <p class="faq-contact-card__value">destek@atelierbotanica.edu</p>
          <p class="faq-contact-card__sub">24 saat içinde dönüş</p>
        </div>
      </div>

      <div class="faq-search-bar">
        <input
          v-model="searchQuery"
          type="search"
          class="faq-search-bar__input"
          placeholder="Sıkça sorulan sorularda ara (örn: kargo, iade, refill)..."
          aria-label="Sıkça sorulan sorularda ara"
        />
      </div>

      <div class="static-page__content">
        <FaqAccordion :items="filteredFaqItems" />
        <p v-if="filteredFaqItems.length === 0" class="faq-empty">
          Aramanızla eşleşen soru bulunamadı.
        </p>
      </div>
    </div>
  </DefaultPageShell>
</template>

<style scoped>
.static-page {
  padding-top: var(--space-6);
  padding-bottom: var(--space-12);
}

.faq-contact-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);
  margin-top: var(--space-6);
  max-width: 820px;
  margin-left: auto;
  margin-right: auto;
}

@media (min-width: 768px) {
  .faq-contact-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.faq-contact-card {
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
  padding: var(--space-5);
  text-align: center;
}

.faq-contact-card__label {
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-accent-gold);
  margin-bottom: var(--space-2);
}

.faq-contact-card__value {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text-primary);
}

.faq-contact-card__sub {
  margin-top: var(--space-1);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.faq-search-bar {
  max-width: 820px;
  margin: var(--space-6) auto 0;
}

.faq-search-bar__input {
  width: 100%;
  padding: var(--space-3) var(--space-1);
  border: 0;
  border-bottom: 1px solid var(--color-text-primary);
  background-color: transparent;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  color: var(--color-text-primary);
}

.faq-search-bar__input:focus {
  outline: none;
  border-color: var(--color-text-primary);
}

.static-page__content {
  margin-top: var(--space-6);
}

.faq-empty {
  text-align: center;
  padding: var(--space-8) 0;
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
</style>
