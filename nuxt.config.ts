// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  css: ['~/assets/css/main.css'],

  postcss: {
    plugins: {
      '@tailwindcss/postcss': {},
    },
  },

  runtimeConfig: {
    googleScriptUrl: process.env.NUXT_GOOGLE_SCRIPT_URL || '',
    public: {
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
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#6E111E' },
        {
          name: 'description',
          content:
            'Trân trọng kính mời Quý khách tới dự Lễ Thành Hôn của Phùng Quang Công và Nguyễn Thị Huyền — Ngày 01/01/2027 tại Lạng Sơn & Bắc Ninh.',
        },
        {
          property: 'og:title',
          content: 'Thiệp Cưới — Phùng Quang Công & Nguyễn Thị Huyền (01.01.2027)',
        },
        {
          property: 'og:description',
          content:
            'Kính mời bạn chung vui trong ngày trọng đại của Phùng Quang Công & Nguyễn Thị Huyền vào ngày 01/01/2027 tại Bắc Ninh và Lạng Sơn.',
        },
        {
          property: 'og:image',
          content: '/2aoboripotxdhwrhxtoefbwt2hbdp0bj7gtjdcmg5.jpg',
        },
        { property: 'og:type', content: 'website' },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: '',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Brygada+1918:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Mea+Culpa&display=swap',
        },
      ],
    },
  },
})
