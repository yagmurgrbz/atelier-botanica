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
      { label: 'Mağazalarımız', to: '/stores' },
      { label: 'Sürdürülebilirlik', to: '/sustainability' },
      { label: 'Kampanyalar', to: '/campaigns' },
      { label: 'Kurumsal Satış', to: '/corporate' }
    ]
  },
  {
    title: 'Popüler Kategoriler',
    links: [
      { label: 'Parfüm', to: '/category/parfum' },
      { label: 'Kolonya', to: '/category/kolonya' },
      { label: 'Ev Kokuları', to: '/category/ev-kokulari' },
      { label: 'Kokulu Mumlar', to: '/category/mumlar' },
      { label: 'Banyo & Vücut', to: '/category/banyo-vucut' },
      { label: 'Hediye Setleri', to: '/category/hediye-setleri' }
    ]
  },
  {
    title: 'Müşteri Hizmetleri',
    links: [
      { label: 'İletişim', to: '/contact' },
      { label: 'Sıkça Sorulan Sorular', to: '/faq' },
      { label: 'Teslimat ve Kargo', to: '/shipping' },
      { label: 'İade ve Değişim Koşulları', to: '/return-policy' }
    ]
  },
  {
    title: 'Özel Sayfalar',
    links: [
      { label: 'İstanbul Koleksiyonu', to: '/collections/istanbul' },
      { label: '1895 Koleksiyonu', to: '/collections/1895' },
      { label: 'Gizlilik Politikası', to: '/privacy-policy' },
      { label: 'Kullanım Koşulları', to: '/terms' }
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
            1895 yılından bu yana eczacılık mirasını doğal bitkisel özler ve modern koku sanatıyla buluşturan eğitim amaçlı ön yüz klonu.
          </p>
          <div class="site-footer__badges">
            <span class="site-footer__cert">Botanical Heritage</span>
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
        <div class="site-footer__payments">
          <span>MASTERCARD</span>
          <span>VISA</span>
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
  font-family: var(--font-body);
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-text-primary);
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

.site-footer__payments {
  display: flex;
  gap: var(--space-3);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: var(--color-text-primary);
}
</style>
