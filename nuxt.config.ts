export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: false },

  // Valeurs remplies au démarrage par les variables d'environnement :
  // NUXT_SMTP_HOST, NUXT_SMTP_PORT, NUXT_SMTP_USER, NUXT_SMTP_PASS, NUXT_SMTP_TO
  runtimeConfig: {
    smtp: {
      host: '',
      port: '465',
      user: '',
      pass: '',
      to: ''
    },
    public: {
      siteUrl: 'https://florent-huitric.fr'
    }
  },

  modules: [
    '@nuxtjs/tailwindcss',
    '@vueuse/nuxt',
    '@nuxt/image'
  ],

  app: {
    head: {
      title: 'Florent Huitric - Développeur Web Fullstack',
      htmlAttrs: {
        lang: 'fr'
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Portfolio de Florent Huitric - Développeur Web Fullstack freelance spécialisé en Vue.js, Nuxt, Node.js et applications web modernes.' },
        { name: 'format-detection', content: 'telephone=no' },
        { property: 'og:title', content: 'Florent Huitric - Développeur Web Fullstack' },
        { property: 'og:description', content: 'Portfolio de Florent Huitric - Développeur Web Fullstack freelance' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://florent-huitric.fr' },
        { name: 'twitter:card', content: 'summary_large_image' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap' }
      ]
    },
    pageTransition: { name: 'page', mode: 'out-in' }
  },

  css: ['~/assets/css/main.css'],

  tailwindcss: {
    cssPath: '~/assets/css/tailwind.css',
    configPath: 'tailwind.config.ts'
  },

  image: {
    quality: 80,
    format: ['webp', 'avif', 'png', 'jpg']
  },

  nitro: {
    compressPublicAssets: true
  },

  typescript: {
    strict: true
  }
})
