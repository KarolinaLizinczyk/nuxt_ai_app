<template>
  <!-- 
    JobCard.vue - Komponent wyświetlający jedną ofertę pracy
    
    Props:
      - job: Job - dane oferty (title, company, status, etc.)
    
    Emits:
      - updateStatus - gdy zmieni się status
      - deleteJob - gdy usunie się ofertę
  -->
  
  <div
    class="job-card border-l-4 bg-white text-gray-900 shadow-sm dark:bg-gray-800 dark:text-gray-100 dark:border dark:border-gray-700 dark:shadow-md dark:ring-1 dark:ring-gray-700/60"
    :class="[statusBorderColor, compact ? 'p-3' : 'p-6']"
  >
    <!-- Górny rząd: Stanowisko i Status -->
    <div :class="compact ? 'flex justify-between items-start mb-2' : 'flex justify-between items-start mb-3'">
      <div class="flex-1">
        <!-- Stanowisko (tytuł) -->
        <h3 :class="compact ? 'text-sm font-semibold text-gray-900 dark:text-gray-100' : 'text-xl font-bold text-gray-900 dark:text-gray-100'">
          {{ job.title }}
        </h3>
        <!-- Firma -->
        <p :class="compact ? 'text-xs text-blue-600 dark:text-blue-400 font-medium mt-0.5' : 'text-blue-600 dark:text-blue-400 font-semibold mt-1'">
          {{ job.company }}
        </p>
      </div>
      
      <!-- Badge statusu - zmienia kolor w zależności od statusu -->
      <span
        v-if="!compact"
        :class="compact ? 'px-2 py-0.5 rounded-full text-xs font-medium ml-2' : 'px-3 py-1 rounded-full text-sm font-medium ml-4'"
        class="text-sm"
      >
        {{ statusLabel }}
      </span>
    </div>
    
    <!-- Informacje o lokalizacji i wynagrodzeniu -->
    <div
      v-if="!compact"
      class="grid grid-cols-2 gap-4 mb-4 text-sm text-gray-600 dark:text-gray-400"
    >
      <!-- Lokalizacja -->
      <div class="flex items-center">
        <span class="text-lg mr-2">📍</span>
        <span>{{ job.location }}</span>
      </div>
      
      <!-- Wynagrodzenie -->
      <div class="flex items-center">
        <span class="text-lg mr-2">💰</span>
        <span>{{ job.salary }}</span>
      </div>
    </div>
    
    <!-- Data aplikacji -->
    <p v-if="!compact" class="text-xs text-gray-500 dark:text-gray-400 mb-4">
      📅 Aplikacja: {{ formatDate(job.applicationDate) }}
    </p>
    
    <!-- Opis stanowiska -->
    <p v-if="!compact" class="text-gray-700 dark:text-gray-300 mb-4 line-clamp-2">
      {{ job.description }}
    </p>
    
    <!-- Przyciski akcji -->
    <div :class="compact ? 'flex gap-1 flex-wrap' : 'flex gap-2 flex-wrap'">
      <!-- Dropdown do zmiany statusu -->
      <div class="relative">
        <button
          @click="showStatusMenu = !showStatusMenu"
          :class="compact ? 'btn-secondary text-[11px] px-2 py-0.5 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700' : 'btn-secondary text-sm dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700'"
          aria-label="Zmień status"
          title="Zmień status"
        >
          <span class="sr-only">Zmień status</span>
          <svg
            class="h-4 w-4"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              d="M10 2a1 1 0 0 1 1 1v2.07a7 7 0 1 1-2 0V3a1 1 0 0 1 1-1zm0 5a5 5 0 1 0 5 5 5 5 0 0 0-5-5z"
            />
          </svg>
        </button>
        
        <!-- Menu statusów -->
        <div
          v-if="showStatusMenu"
          class="absolute top-full mt-1 left-0 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-max dark:bg-gray-900 dark:border-gray-700"
        >
          <button
            v-for="status in statuses"
            :key="status"
            @click="selectStatus(status)"
            :class="[
              'block w-full text-left hover:bg-gray-100 dark:hover:bg-gray-800',
              compact ? 'px-3 py-1.5 text-xs' : 'px-4 py-2',
              job.status === status ? 'bg-blue-100 dark:bg-blue-900/40 font-semibold' : ''
            ]"
          >
            {{ getStatusLabel(status) }}
          </button>
        </div>
      </div>
      
      <!-- Przycisk usunięcia -->
      <button
        @click="deleteThisJob"
        :class="compact ? 'px-2 py-0.5 text-[11px] bg-red-100 text-red-800 rounded-lg hover:bg-red-200 transition-colors dark:bg-red-900/40 dark:text-red-200 dark:hover:bg-red-900/60' : 'px-4 py-2 text-sm bg-red-100 text-red-800 rounded-lg hover:bg-red-200 transition-colors dark:bg-red-900/40 dark:text-red-200 dark:hover:bg-red-900/60'"
        aria-label="Usuń"
        title="Usuń"
      >
        <span class="sr-only">Usuń</span>
        <svg
          class="h-4 w-4"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fill-rule="evenodd"
            d="M8 2a1 1 0 0 0-1 1v1H4a1 1 0 1 0 0 2h1v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V6h1a1 1 0 1 0 0-2h-3V3a1 1 0 0 0-1-1H8zm1 4a1 1 0 0 1 1 1v7a1 1 0 1 1-2 0V7a1 1 0 0 1 1-1zm4 1a1 1 0 1 0-2 0v7a1 1 0 1 0 2 0V7z"
            clip-rule="evenodd"
          />
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * JobCard.vue - Komponent karty oferty pracy
 * 
 * Odpowiada za wyświetlanie jednej oferty pracy z:
 * - Tytułem stanowiska
 * - Nazwą firmy
 * - Lokalizacją
 * - Wynagrodzeniem
 * - Statusem aplikacji
 * - Przyciskami do zmiany statusu i usunięcia
 */

import { ref, computed } from 'vue'

/**
 * Typ Job - struktura oferty pracy
 */
interface Job {
  id: number
  title: string
  company: string
  location: string
  status: 'wysłane' | 'rozmowa' | 'odrzucone' | 'zaakceptowane'
  applicationDate: string
  salary: string
  description: string
}

/**
 * Props - dane przekazane do komponentu
 * defineProps to makro Vue 3 (pracuje z <script setup>)
 */
const props = defineProps<{
  job: Job
  compact?: boolean
}>()

/**
 * Emits - события które komponent emituje do rodzica
 * defineEmits definiuje co komponent może wysyłać
 */
const emit = defineEmits<{
  updateStatus: [payload: { id: number; status: Job['status'] }]
  deleteJob: [id: number]
}>()

/**
 * LOCAL STATE - stan lokalny komponentu
 */

// Czy menu statusów jest otwarte
const showStatusMenu = ref(false)

// Lista dostępnych statusów
const statuses: Job['status'][] = ['wysłane', 'rozmowa', 'zaakceptowane', 'odrzucone']

/**
 * COMPUTED PROPERTIES
 */

/**
 * statusLabel - zwraca polskojęzyczną etykietę statusu
 */
const statusLabel = computed(() => {
  return getStatusLabel(props.job.status)
})

/**
 * statusBadgeClass - klasy CSS dla badge'a statusu
 * Zmienia kolor w zależności od statusu
 */
const statusBadgeClass = computed(() => {
  const baseClass = 'inline-block px-3 py-1 rounded-full text-sm font-medium'
  
  switch (props.job.status) {
    case 'wysłane':
      return `${baseClass} bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-200`
    case 'rozmowa':
      return `${baseClass} bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-200`
    case 'zaakceptowane':
      return `${baseClass} bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-200`
    case 'odrzucone':
      return `${baseClass} bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200`
    default:
      return baseClass
  }
})

/**
 * statusBorderColor - kolor obramowania karty zmieniający się ze statusem
 * Prawe obramowanie (border-l) zmienia się wg statusu
 */
const statusBorderColor = computed(() => {
  switch (props.job.status) {
    case 'wysłane':
      return 'border-blue-500'
    case 'rozmowa':
      return 'border-yellow-500'
    case 'zaakceptowane':
      return 'border-green-500'
    case 'odrzucone':
      return 'border-red-500'
    default:
      return 'border-gray-300'
  }
})

/**
 * FUNKCJE
 */

/**
 * formatDate() - formatuje datę do czytelnego formatu
 * Przekształca "2026-02-01" na "1 Feb 2026"
 */
const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString('pl-PL', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

/**
 * getStatusLabel() - zwraca polską etykietę dla statusu
 */
const getStatusLabel = (status: Job['status']): string => {
  const labels: Record<Job['status'], string> = {
    wysłane: '📤 Wysłane',
    rozmowa: '💬 Rozmowa',
    zaakceptowane: '✅ Zaakceptowane',
    odrzucone: '❌ Odrzucone',
  }
  return labels[status]
}

/**
 * selectStatus() - wywoływane gdy wyberze się nowy status z menu
 */
const selectStatus = (status: Job['status']) => {
  // Emitujemy obiekt zawierający ID aplikacji oraz wybrany status
  // Dzięki temu rodzic nie musi polegać na zewnętrznym `job` w zamknięciu
  if (props.job?.id !== undefined) {
    emit('updateStatus', { id: props.job.id, status })
  } else {
    console.warn('⚠️ Nie można zmienić statusu: brak danych job')
  }
  showStatusMenu.value = false
}

/**
 * deleteThisJob() - wysyła event do usunięcia tej oferty
 */
const deleteThisJob = () => {
  // Potwierdzenie przed usunięciem
  if (confirm(`Czy na pewno chcesz usunąć: "${props.job?.title}"?`)) {
    // Upewniamy się, że ID istnieje zanim je wyemitujemy
    if (props.job?.id !== undefined) {
      emit('deleteJob', props.job.id)
    }
  }
}
</script>

<style scoped>
/**
 * Scoped styles - te style dotyczy tylko tego komponentu
 * 
 * line-clamp-2 - pokazuje max 2 linie tekstu, reszta przycina się z ...
 */

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
