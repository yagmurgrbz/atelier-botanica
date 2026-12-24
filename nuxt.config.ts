export default defineNuxtConfig({
  compatibilityDate: '2025-03-01',
  devtools: { enabled: true },
  buildDir:
    process.env.NUXT_BUILD_DIR ||
    (process.argv.some((arg) => arg === 'build' || arg === 'generate') ? '.nuxt-build' : '.nuxt'),

  devServer: {
    port: 3000,
    host: 'localhost'
  },

  modules: ['@pinia/nuxt'],

  features: {
    // Bileşen stilleri HTML içine yazılır; ilk boyamayı bekleten ek CSS istekleri kalkar.
    inlineStyles: true
  },

  css: ['~/assets/css/tokens.css', '~/assets/css/main.css'],

  // Bileşen önizlemesi yalnızca geliştirme sunucusunda rota olur; üretim derlemesine girmez.
  $production: {
    ignore: ['pages/ui-preview.vue']
  },

  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'tr' },
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=Work+Sans:wght@300;400;500;600&display=optional',
          media: 'print',
          onload: "this.media='all'"
        }
      ]
    }
  },

  typescript: {
    strict: true
  },

  runtimeConfig: {
    public: {
      apiBaseUrl: process.env.NUXT_PUBLIC_API_BASE_URL || 'http://localhost:3001/api',
      firebaseApiKey: process.env.NUXT_PUBLIC_FIREBASE_API_KEY || '',
      firebaseAuthDomain: process.env.NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
      firebaseProjectId: process.env.NUXT_PUBLIC_FIREBASE_PROJECT_ID || '',
      firebaseStorageBucket: process.env.NUXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
      firebaseMessagingSenderId: process.env.NUXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
      firebaseAppId: process.env.NUXT_PUBLIC_FIREBASE_APP_ID || '',
      // Yalnızca yerel deneme: 'demo-' ile başlayan projede Firebase Emulator'a bağlanır.
      firebaseUseEmulator: process.env.NUXT_PUBLIC_FIREBASE_USE_EMULATOR || ''
    }
  },

  routeRules: {
    '/images/**': { headers: { 'cache-control': 'public, max-age=604800' } },
    '/': { ssr: true },
    '/category/**': { ssr: true },
    '/product/**': { ssr: true },
    '/search': { ssr: true },
    '/collections/**': { ssr: true },
    '/brands/**': { ssr: true },
    '/campaigns': { ssr: true },
    '/stores': { ssr: true },
    '/info/**': { ssr: true },
    '/blog/**': { ssr: true },
    '/about': { prerender: true },
    '/sustainability': { prerender: true },
    '/shipping': { prerender: true },
    '/corporate': { prerender: true },
    '/faq': { prerender: true },
    '/contact': { prerender: true },
    '/privacy-policy': { prerender: true },
    '/return-policy': { prerender: true },
    '/terms': { prerender: true },
    '/gift-finder': { prerender: true },
    '/cart': { ssr: false },
    '/checkout': { ssr: false },
    '/order-confirmation/**': { ssr: false },
    '/login': { ssr: false },
    '/register': { ssr: false },
    '/forgot-password': { ssr: false },
    '/account': { ssr: false },
    '/account/**': { ssr: false }
  },

  nitro: {
    compressPublicAssets: true,
    prerender: {
      // routeRules içinde prerender: true olan 10 SSG sayfası önceden derlenir;
      // dinamik SSR rotaları (/category/*, /collections/*, /product/*) çalışma zamanında Express API ile sunulur.
      crawlLinks: false
    }
  }
})
