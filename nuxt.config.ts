// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // 固定本機開發 port，避免與其他專案搶 3000（方便設定 Supabase redirect 白名單）。
  devServer: { port: 3100 },

  modules: ['@nuxtjs/supabase'],

  css: ['~/assets/css/main.css'],

  // Tailwind CSS v4 via PostCSS (Nuxt's built-in postcss pipeline).
  // Avoids the @tailwindcss/vite plugin clashing with Vue SFC modules.
  postcss: {
    plugins: {
      '@tailwindcss/postcss': {},
    },
  },

  // https://supabase.nuxtjs.org/getting-started/introduction
  supabase: {
    // Unauthenticated users are sent to /login; OAuth & magic-link
    // callbacks land on /confirm. /login and /confirm are public.
    redirectOptions: {
      login: '/login',
      callback: '/confirm',
      exclude: ['/login', '/confirm'],
    },
  },

  runtimeConfig: {
    // Server-only; never exposed to the client.
    anthropicApiKey: process.env.ANTHROPIC_API_KEY,
  },

  app: {
    head: {
      title: 'Coffee Bean Tracker',
      meta: [
        { charset: 'utf-8' },
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1, viewport-fit=cover',
        },
        { name: 'description', content: '淺焙咖啡豆品飲與沖煮筆記' },
      ],
    },
  },
})
