export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: false },
  runtimeConfig: { smtpHost: '', smtpPort: 587, smtpUser: '', smtpPassword: '', smtpSecure: false, smtpFrom: '', public: { siteUrl: 'https://florent-huitric.fr', analyticsEnabled: false } },

  modules: [
    '@nuxtjs/tailwindcss',
    '@vueuse/nuxt'
  ],

  app: {
    head: {
      title: 'Astren Orison — Florent Huitric, développeur web',
      htmlAttrs: {
        lang: 'fr'
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Portfolio de Astren Orison — Florent Huitric, développeur web freelance spécialisé en Vue.js, Nuxt, Node.js et applications web modernes.' },
        { name: 'format-detection', content: 'telephone=no' },
        { property: 'og:title', content: 'Astren Orison — Florent Huitric, développeur web' },
        { property: 'og:description', content: 'Portfolio de Astren Orison — Florent Huitric, développeur web freelance' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://florent-huitric.fr' },
        { name: 'twitter:card', content: 'summary_large_image' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ]
    },
    pageTransition: { name: 'page', mode: 'out-in' }
  },

  css: ['~/assets/css/fonts.css', '~/assets/css/main.css', '~/assets/css/experience.css', '~/assets/css/editorial.css'],

  tailwindcss: {
    cssPath: '~/assets/css/tailwind.css',
    configPath: 'tailwind.config.ts'
  },

  nitro: {
    compressPublicAssets: true
  },

  typescript: {
    strict: true
  }
})

