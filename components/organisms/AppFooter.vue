<script setup lang="ts">
import NewsletterForm from '../molecules/NewsletterForm.vue'

const emit = defineEmits<{
  subscribe: [email: string]
}>()

const columns = [
  {
    title: 'Popüler Kategoriler',
    links: [
      { label: 'Parfüm', to: '/category/parfum' },
      { label: 'Kolonya', to: '/category/kolonya' },
      { label: 'Ev Kokuları', to: '/category/ev-kokulari' },
      { label: 'Banyo & Vücut', to: '/category/banyo-vucut' },
      { label: 'Hediye Setleri', to: '/category/hediye-setleri' }
    ]
  },
  {
    title: 'Müşteri Hizmetleri',
    links: [
      { label: 'İletişim', to: '/contact' },
      { label: 'Sıkça Sorulan Sorular', to: '/faq' },
      { label: 'İade ve Değişim Koşulları', to: '/return-policy' },
      { label: 'Mağazalarımız', to: '/stores' }
    ]
  },
  {
    title: 'Kurumsal & Yasal',
    links: [
      { label: 'Hikayemiz', to: '/about' },
      { label: 'Kampanyalar', to: '/campaigns' },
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
          <h2 class="site-footer__newsletter-title">Koku Dünyamızdan Haberdar Olun</h2>
          <p class="site-footer__newsletter-desc">
            Yeni koleksiyonlar, özel etkinlikler ve ayrıcalıklı kampanyalar için bültenimize katılın.
          </p>
        </div>
        <div class="site-footer__newsletter-form">
          <NewsletterForm @subscribe="emit('subscribe', $event)" />
        </div>
      </div>
    </div>

    <div class="site-footer__bottom">
      <div class="container site-footer__grid">
        <div class="site-footer__brand">
          <p class="site-footer__logo">ATELIER BOTANICA</p>
          <p class="site-footer__about">
            1895 eczacılık mirasını modern koku sanatıyla buluşturan eğitim amaçlı ön yüz klonu.
          </p>
        </div>
        <div v-for="col in columns" :key="col.title" class="site-footer__col">
          <h3 class="site-footer__col-title">{{ col.title }}</h3>
          <ul class="site-footer__list">
            <li v-for="link in col.links" :key="link.to">
              <NuxtLink :to="link.to" class="site-footer__link">{{ link.label }}</NuxtLink>
            </li>
          </ul>
        </div>
      </div>
      <div class="container site-footer__legal">
        <span>© 2026 Atelier Botanica — Web Programlama Dönem Projesi (Eğitim Amaçlıdır)</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer__top {
  background-color: var(--color-bg-footer-top);
  padding: var(--space-10) 0;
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
    grid-template-columns: 1fr 480px;
  }
}

.site-footer__newsletter-title {
  font-size: var(--text-2xl);
  color: var(--color-text-primary);
  margin-bottom: var(--space-2);
}

.site-footer__newsletter-desc {
  margin: 0;
  font-size: var(--text-sm);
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

@media (min-width: 768px) {
  .site-footer__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .site-footer__grid {
    grid-template-columns: 1.4fr 1fr 1fr 1fr;
  }
}

.site-footer__logo {
  font-family: var(--font-heading);
  font-size: 22px;
  letter-spacing: 0.14em;
  color: var(--color-text-primary);
  margin: 0 0 var(--space-3);
}

.site-footer__about {
  margin: 0;
  font-size: var(--text-sm);
  line-height: 1.6;
}

.site-footer__col-title {
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.12em;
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
  font-size: var(--text-sm);
}

.site-footer__link:hover {
  color: var(--color-text-primary);
  text-decoration: underline;
}

.site-footer__legal {
  margin-top: var(--space-8);
  padding-top: var(--space-5);
  border-top: 1px solid var(--color-border);
  font-size: var(--text-xs);
}
</style>
