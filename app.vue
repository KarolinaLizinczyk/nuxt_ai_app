<template>
  <!-- Główny div aplikacji z pełną wysokością ekranu i szarym tłem -->
  <div class="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
    <!-- NuxtRouteAnnouncer - ułatwia dostępność dla screen readerów -->
    <NuxtRouteAnnouncer />
    
    <!-- Header aplikacji -->
    <header class="bg-white shadow-sm border-b border-gray-200 dark:bg-gray-900 dark:border-gray-800">
      <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div>
          <!-- Logo/nazwa aplikacji -->
          <h1 class="text-2xl font-bold text-blue-600 dark:text-blue-400">
            📋 Job Tracker
          </h1>
          <p class="text-gray-600 text-sm mt-1 dark:text-gray-400">
            Śledzenie ofert pracy dla Vue 3 developera
          </p>
        </div>
        <ThemeToggle />
      </nav>
    </header>
    
    <!-- Główna zawartość strony - NuxtLayout zawiera layout dla danej strony -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </main>
  </div>
</template>

<script setup lang="ts">
import ThemeToggle from '~/components/ThemeToggle.vue'
</script>

<style scoped>
/* 
  Opcjonalne: scoped style'y specyficzne dla komponenru app.vue
  Ale zazwyczaj korzystamy z Tailwind i głównego CSS
*/
</style>
