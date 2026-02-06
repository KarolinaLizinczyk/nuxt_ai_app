// https://nuxt.com/docs/api/configuration/nuxt-config

export default defineNuxtConfig({
  // Kompatybilność z Nuxt 3
  compatibilityDate: '2025-07-15',
  
  // Devtools - narzędzia deweloperskie w przeglądarce
  devtools: { enabled: true },
  
  // Konfiguracja CSS
  css: [
    '~/assets/css/main.css', // Importujemy główny plik CSS (tutaj będą dyrektywy Tailwind)
  ],
  
  // Konfiguracja PostCSS (Tailwind v4 + autoprefixer)
  postcss: {
    plugins: {
      '@tailwindcss/postcss': {},  // Tailwind v4 - nowy plugin
      autoprefixer: {},            // Automatycznie dodaje prefiks przeglądarek
    },
  },
  
  // Konfiguracja modułów i integracji
  modules: [
    // Możemy tutaj dodać dodatkowe moduły np. @nuxt/ui, @nuxtjs/tailwindcss
  ],
})
