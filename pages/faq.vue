<script setup lang="ts">
import { computed, ref } from 'vue'
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import AppIcon from '~/components/atoms/AppIcon.vue'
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
      'İstanbul içi seçili ilçelerde hafta içi saat 12:00’ye kadar verilen siparişlerde Aynı Gün Teslimat seçeneği sunulmaktadır.'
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
    <div class="container faq-page">
      <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Sıkça Sorulan Sorular' }]" />
      <h1 class="sr-only">Sıkça Sorulan Sorular</h1>

      <ul class="support-row">
        <li>
          <AppIcon name="map-pin" :size="30" />
          <p>Müşteri Hizmetleri</p>
          <p><strong>0850 000 18 95</strong></p>
        </li>
        <li>
          <AppIcon name="user" :size="30" />
          <p>Whatsapp Danışma Hattı</p>
          <p><strong>0530 000 18 95</strong></p>
        </li>
        <li>
          <AppIcon name="bag" :size="30" />
          <p>Bize Yazın</p>
          <p><strong>destek@atelierbotanica.example</strong></p>
        </li>
      </ul>

      <input
        v-model="searchQuery"
        type="search"
        class="faq-search-bar__input"
        placeholder="Sıkça Sorulan Sorularda Ara"
        aria-label="Sıkça sorulan sorularda ara"
      />

      <FaqAccordion :items="filteredFaqItems" />
      <p v-if="filteredFaqItems.length === 0" class="faq-empty">Aramanızla eşleşen soru bulunamadı.</p>
    </div>
  </DefaultPageShell>
</template>

<style scoped>
.faq-page {
  padding-top: var(--space-6);
  padding-bottom: var(--space-12);
}

.support-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: var(--space-4);
  margin: var(--space-8) 0;
  padding: 0 0 var(--space-6);
  border-bottom: 1px solid var(--color-border);
  list-style: none;
  text-align: center;
  font-size: var(--text-sm);
  overflow-wrap: anywhere;
}

.support-row p {
  margin: var(--space-2) 0 0;
}

.faq-search-bar__input {
  width: 100%;
  padding: var(--space-3) 0;
  margin-bottom: var(--space-4);
  border: 0;
  border-bottom: 1px solid var(--color-text-primary);
  font-size: var(--text-sm);
}

.faq-empty {
  padding: var(--space-6) 0;
  text-align: center;
}
</style>
