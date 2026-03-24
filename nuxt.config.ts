// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  components: true,
  devtools: { enabled: true },
  modules: [
    '@nuxt/icon',
  ],
  runtimeConfig: {
    public: {
      frontendUrl: process.env.VITE_FRONTEND_URL || 'https://default-url.com',
      apiUrl: process.env.VITE_API_URL || 'https://default-url.com',
      fileUrl: process.env.VITE_FILE_URL || 'https://default-url.com',
      botApiUrl: process.env.VITE_BOT_API_URL || '',
      botApiToken: process.env.VITE_BOT_API_TOKEN || ''
    }
  },
})
