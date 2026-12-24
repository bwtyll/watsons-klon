export default defineNuxtConfig({
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss', '@pinia/nuxt'],

  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      link: [
        { rel: 'icon', type: 'image/png', href: '/sekme-ikonu.png' },
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/rubik-latin-wght-normal.woff2', crossorigin: '' },
      ],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },

  typescript: {
    strict: true,
  },

  // Derlemede JS, CSS ve yazı dosyaları sıkıştırılır; ilk açılış hızlanır.
  nitro: { compressPublicAssets: true },

  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:3001',
      // Değerler .env içindeki NUXT_PUBLIC_FIREBASE_* değişkenlerinden gelir.
      firebaseApiKey: '',
      firebaseAuthDomain: '',
      firebaseProjectId: '',
      firebaseStorageBucket: '',
      firebaseMessagingSenderId: '',
      firebaseAppId: '',
      firebaseUseEmulator: '',
    },
  },

  routeRules: {
    '/': { ssr: true },
    '/category/**': { ssr: true },
    '/product/**': { ssr: true },
    '/search': { ssr: true },
    '/brand/**': { ssr: true },
    '/campaigns': { ssr: true },
    '/brands': { ssr: true },

    '/about': { prerender: true },
    '/faq': { prerender: true },
    '/contact': { prerender: true },
    '/privacy': { prerender: true },
    '/returns': { prerender: true },
    '/terms': { prerender: true },

    '/cart': { ssr: false },
    '/checkout': { ssr: false },
    '/order-confirmation': { ssr: false },
    '/account/**': { ssr: false },
    '/favorites': { ssr: false },
  },
})
