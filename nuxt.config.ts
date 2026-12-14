// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  spaLoadingTemplate: 'spa-loading-template.html',

  css: ['~/assets/css/main.css'],

  postcss: {
    plugins: {
      '@tailwindcss/postcss': {},
    },
  },

  runtimeConfig: {
    googleScriptUrl: process.env.NUXT_GOOGLE_SCRIPT_URL || '',
    public: {
      siteUrl:
        process.env.NUXT_PUBLIC_SITE_URL ||
        'https://conghuyenwedding.chcode.store',
      googleSheetUrl:
        'https://docs.google.com/spreadsheets/d/1NL-f8QylIWcGL1gh0hL1LtO-6AiTZUZDyRs4nBsO0a0/edit?gid=0#gid=0',
    },
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'vi',
      },
      title: 'Thiệp Cưới — Phùng Quang Công & Nguyễn Thị Huyền | 01.01.2027',
      meta: [
        { charset: 'utf-8' },
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no',
        },
        { name: 'theme-color', content: '#6E111E' },
      ],
      link: [
        { key: 'favicon-png', rel: 'icon', type: 'image/png', sizes: '192x192', href: '/favicon.png?v=2' },
        { key: 'favicon-ico', rel: 'icon', type: 'image/x-icon', href: '/favicon.ico?v=2' },
        { key: 'shortcut-icon', rel: 'shortcut icon', type: 'image/x-icon', href: '/favicon.ico?v=2' },
        { key: 'apple-touch-icon', rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png?v=2' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: '',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,400;0,500;0,600;1,400&family=Brygada+1918:wght@400;500;600&family=Mea+Culpa&display=swap',
        },
      ],
    },
  },
})
