<script setup lang="ts">
import NewsletterForm from '../molecules/NewsletterForm.vue'

const emit = defineEmits<{
  subscribe: [email: string]
}>()

const columns = [
  {
    title: 'Hakkımızda',
    links: [
      { label: 'Hikayemiz', to: '/about' },
      { label: 'Mağazalar', to: '/stores' },
      { label: 'Heritage Store', to: '/info/heritage-store' },
      { label: 'Entegre Yönetim Sistemi', to: '/info/yonetim-sistemi' },
      { label: 'Blog Atelier', to: '/blog' },
      { label: 'Entegre Kalite Politikası', to: '/info/kalite-politikasi' },
      { label: 'Kimyasal Yönetim Politikası', to: '/info/kimyasal-yonetimi' }
    ]
  },
  {
    title: 'Popüler Kategoriler',
    links: [
      { label: 'Kolonya 80°', to: '/category/kolonya' },
      { label: 'Çubuklu Oda Kokusu', to: '/category/cubuklu-oda-kokusu' },
      { label: 'Erkek Parfüm', to: '/category/erkek-parfum' },
      { label: 'Kadın Parfüm', to: '/category/kadin-parfum' },
      { label: 'Mumlar', to: '/category/mumlar' },
      { label: 'Kolonyalı Mendil', to: '/category/kolonyali-mendil' }
    ]
  },
  {
    title: 'Müşteri Hizmetleri',
    links: [
      { label: 'Bize Ulaşın', to: '/contact' },
      { label: 'Kurumsal Satış', to: '/corporate' },
      { label: 'Sıkça Sorulan Sorular', to: '/faq' },
      { label: 'KVKK', to: '/privacy-policy' },
      { label: 'Çerez Politikası', to: '/info/cerez-politikasi' },
      { label: 'Teslimat ve Kargo', to: '/shipping' },
      { label: 'Değişim ve İade', to: '/return-policy' },
      { label: 'Havale Bilgileri', to: '/info/havale-bilgileri' },
      { label: 'Bilgi Toplumu Hizmetleri', to: '/info/bilgi-toplumu-hizmetleri' }
    ]
  },
  {
    title: 'Özel Sayfalar',
    links: [
      { label: 'Yeni Yıl 2027', to: '/category/yilbasi-ozel' },
      { label: 'Yeni Leopard Koleksiyonu', to: '/collections/leopard' },
      { label: 'Sevgililer Günü\'ne Özel', to: '/info/sevgililer-gunu' },
      { label: 'İstanbul Golden Hour', to: '/collections/istanbul-golden-hour' },
      { label: 'Bosphorus Talks', to: '/info/bosphorus-talks' },
      { label: '21 Mart Dünya Parfüm Günü', to: '/blog/dunya-parfum-gunu' },
      { label: '8 Mart Dünya Kadınlar Günü', to: '/blog/kadinlar-gunu-hediyeleri' },
      { label: 'Yeni JCR Koleksiyonu', to: '/collections/jcr-koleksiyonu' }
    ]
  }
]
</script>

<template>
  <footer class="site-footer">
    <div class="site-footer__top">
      <div class="container site-footer__newsletter">
        <div>
          <h2 class="site-footer__newsletter-title">Sana özel indirim ve fırsatları kaçırma!</h2>
          <p class="site-footer__newsletter-desc">
            Yeni ürün ve koleksiyon, indirimler ve fırsatları ilk sen öğren
          </p>
        </div>
        <div class="site-footer__newsletter-form">
          <NewsletterForm require-terms @subscribe="emit('subscribe', $event)" />
        </div>
      </div>
    </div>

    <div class="site-footer__bottom">
      <div class="container site-footer__grid">
        <div class="site-footer__brand">
          <p class="site-footer__logo">ATELIER BOTANICA</p>
          <p class="site-footer__logo-sub">DEPUIS 1895</p>
          <p class="site-footer__about">
            1895 yılında kurulan eczane laboratuvarından günümüze uzanan köklü mirasımızla doğal bitkisel özleri, imza parfümleri ve yaşam alanı kokularını modern zanaatkârlıkla buluşturuyoruz.
          </p>
          <div class="site-footer__badges">
            <span class="site-footer__cert">Botanical Lab 1895</span>
            <span class="site-footer__cert">Cruelty Free</span>
          </div>
        </div>

        <div class="site-footer__menus">
          <div v-for="col in columns" :key="col.title" class="site-footer__col">
            <h3 class="site-footer__col-title">{{ col.title }}</h3>
            <ul class="site-footer__list">
              <li v-for="link in col.links" :key="link.label">
                <NuxtLink :to="link.to" class="site-footer__link">{{ link.label }}</NuxtLink>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="container site-footer__legal">
        <span>© 2026 Atelier Botanica. Tüm hakları saklıdır. (Eğitim Amaçlıdır)</span>
        <nav class="site-footer__extra" aria-label="Diğer sayfalar">
          <NuxtLink to="/terms" class="site-footer__link">Kullanım Koşulları</NuxtLink>
          <NuxtLink to="/campaigns" class="site-footer__link">Kampanyalar</NuxtLink>
          <NuxtLink to="/sustainability" class="site-footer__link">Sürdürülebilirlik</NuxtLink>
        </nav>
        <div class="site-footer__payments" aria-label="Ödeme yöntemleri">
          <svg width="36" height="22" viewBox="0 0 36 22" role="img" aria-label="Mastercard">
            <circle cx="13" cy="11" r="8" fill="#eb001b" />
            <circle cx="23" cy="11" r="8" fill="#f79e1b" fill-opacity="0.88" />
          </svg>
          <span class="site-footer__visa">VISA</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer__top {
  background-color: var(--color-bg-footer-top);
  padding: 48px 0 36px;
  border-top: 1px solid var(--color-border);
}

.site-footer__newsletter {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-6);
  align-items: center;
}

@media (min-width: 1024px) {
  .site-footer__newsletter {
    grid-template-columns: 1fr 560px;
  }
}

.site-footer__newsletter-title {
  font-family: var(--font-body);
  font-size: 20px;
  font-weight: 500;
  color: var(--color-text-primary);
  margin-bottom: 6px;
}

.site-footer__newsletter-desc {
  margin: 0;
  font-size: 14px;
  color: var(--color-text-secondary);
}

.site-footer__bottom {
  background-color: var(--color-bg-primary);
  color: var(--color-text-secondary);
  padding: var(--space-10) 0 var(--space-6);
}

.site-footer__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-8);
}

@media (min-width: 1024px) {
  .site-footer__grid {
    grid-template-columns: 1fr 2fr;
    gap: var(--space-10);
  }

  .site-footer__brand {
    border-right: 1px solid var(--color-border-footer);
    padding-right: var(--space-8);
  }
}

.site-footer__logo {
  font-family: var(--font-heading);
  font-size: 22px;
  letter-spacing: 0.16em;
  color: var(--color-text-primary);
  margin: 0;
}

.site-footer__logo-sub {
  font-size: 9px;
  letter-spacing: 0.28em;
  color: var(--color-text-primary);
  margin: 2px 0 var(--space-4);
}

.site-footer__about {
  margin: 0 0 var(--space-5);
  font-size: 13px;
  line-height: 1.65;
}

.site-footer__badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.site-footer__cert {
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 5px 10px;
  border: 1px solid var(--color-border-footer);
  color: var(--color-text-primary);
}

.site-footer__menus {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-6);
}

@media (min-width: 768px) {
  .site-footer__menus {
    grid-template-columns: repeat(4, 1fr);
  }
}

.site-footer__col-title {
  font-family: var(--font-heading);
  font-size: 14px;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--color-text-secondary);
  margin-bottom: var(--space-3);
}

.site-footer__list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.site-footer__link {
  font-size: 13px;
}

.site-footer__link:hover {
  color: var(--color-text-primary);
  text-decoration: underline;
}

.site-footer__legal {
  margin-top: var(--space-8);
  padding-top: var(--space-5);
  border-top: 1px solid var(--color-border-footer);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-3);
  font-size: 12px;
}

.site-footer__extra {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4);
}

.site-footer__payments {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--color-text-primary);
}

.site-footer__visa {
  font-style: italic;
  color: #1a1f71;
  font-size: 13px;
  letter-spacing: 0.04em;
}
</style>
