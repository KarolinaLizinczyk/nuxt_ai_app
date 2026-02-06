<template>
  <!-- 
    pages/index.vue - Główna strona aplikacji
    
    Ta strona zawiera:
    - Formularz do dodawania nowych aplikacji
    - Filtry i sortowanie
    - Listę ofert pracy
    - Statystyki
    
    Logika:
    - Wczytuje dane z useJobs composable
    - Filtruje dane przy pomocy useFilters composable
    - Obsługuje dodawanie, aktualizowanie i usuwanie ofert
  -->

  <div class="space-y-8">
    <!-- ========================================
         SEKCJA 2: FORMULARZ DODAWANIA (POPUP)
         ======================================== -->
    <div class="flex items-center justify-between gap-3">
      <h2 class="text-lg font-semibold text-gray-800 dark:text-gray-100">Nowa aplikacja</h2>
      <button
        type="button"
        class="px-4 py-2 rounded-lg text-sm font-medium border transition-colors bg-blue-600 text-white border-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:border-blue-500 dark:hover:bg-blue-600"
        @click="showAddForm = true"
      >
        Dodaj nową aplikację
      </button>
    </div>

    <!-- Modal z formularzem -->
    <div
      v-if="showAddForm"
      class="fixed inset-0 z-50 flex items-center justify-center"
      aria-modal="true"
      role="dialog"
    >
      <!-- Overlay -->
      <div
        class="absolute inset-0 bg-black/50"
        @click="showAddForm = false"
      ></div>

      <!-- Modal content -->
      <div class="relative w-full max-w-3xl mx-4">
        <div class="bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-200 dark:border-gray-800">
          <div class="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-800">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100">
              ➕ Dodaj Nową Aplikację
            </h3>
            <button
              type="button"
              class="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              @click="showAddForm = false"
              aria-label="Zamknij"
              title="Zamknij"
            >
              ✕
            </button>
          </div>
          <div class="p-6">
            <JobForm @submit="handleAddJob" />
          </div>
        </div>
      </div>
    </div>

    <!-- ========================================
         SEKCJA 3: FILTRY I SORTOWANIE
         ======================================== -->
    <FilterBar
      :unique-companies="filters.uniqueCompanies.value"
      :has-active-filters="filters.hasActiveFilters.value"
      @set-status-filter="filters.setStatusFilter"
      @set-company-filter="filters.setCompanyFilter"
      @set-search-query="filters.setSearchQuery"
      @set-sort-by="filters.setSortBy"
      @clear-filters="filters.clearFilters"
    />

    <!-- ========================================
         SEKCJA 4: LICZBA OFERT
         ======================================== -->
    <div v-if="jobs.jobs.length > 0" class="text-gray-600 dark:text-gray-400">
      <p class="text-sm">
        Pokazuję <strong>{{ filters.sortedJobs.value.length }}</strong> z <strong>{{ jobs.totalJobs }}</strong> ofert
        <span v-if="filters.hasActiveFilters.value">
          (znaleziono {{ filters.sortedJobs.value.length }} wyników)
        </span>
      </p>
    </div>

    <!-- ========================================
         SEKCJA 5: LISTA OFERT
         ======================================== -->

    <!-- Brak ofert komunikat -->
    <div
      v-if="jobs.jobs.length === 0"
      class="bg-yellow-50 border border-yellow-200 rounded-lg p-8 text-center dark:bg-yellow-900/30 dark:border-yellow-900/50"
    >
      <p class="text-yellow-800 text-lg dark:text-yellow-200">
        📝 Brak ofert pracy.
      </p>
    </div>

    <!-- Brak wyników po filtrowaniu komunikat -->
    <div
      v-else-if="filters.sortedJobs.value.length === 0 && filters.hasActiveFilters.value"
      class="bg-orange-50 border border-orange-200 rounded-lg p-8 text-center dark:bg-orange-900/30 dark:border-orange-900/50"
    >
      <p class="text-orange-800 text-lg dark:text-orange-200">
        🔍 Nie znaleziono ofert spełniających kryteria. Spróbuj zmienić filtry.
      </p>
      <button
        @click="filters.clearFilters"
        class="mt-4 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600"
      >
        Wyczyść filtry
      </button>
    </div>

    <!-- Lista ofert pracy -->
    <div
      v-else
      class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4"
    >
      <!-- Kolumny kanbana -->
      <div
        v-for="column in kanbanColumns"
        :key="column.key"
        class="bg-gray-50 border border-gray-200 rounded-lg p-4 transition-colors dark:bg-gray-900 dark:border-gray-800"
        :class="dragOverColumn === column.key ? 'ring-2 ring-blue-400 bg-blue-50 dark:bg-blue-900/30' : ''"
        @dragover.prevent="handleDragOver(column.key)"
        @dragleave="handleDragLeave"
        @drop="handleDrop(column.key)"
      >
        <div class="flex items-center justify-between mb-3">
          <h3 class="text-sm font-semibold text-gray-800 dark:text-gray-100">
            {{ column.title }}
          </h3>
          <span class="text-xs font-medium px-2 py-1 rounded-full bg-white border border-gray-200 text-gray-600 dark:bg-gray-950 dark:border-gray-800 dark:text-gray-400">
            {{ groupedJobs[column.key].length }}
          </span>
        </div>

        <div class="space-y-3">
          <div
            v-for="job in groupedJobs[column.key]"
            :key="job.id"
            class="cursor-grab active:cursor-grabbing"
            draggable="true"
            @dragstart="handleDragStart(job.id)"
            @dragend="handleDragEnd"
          >
            <JobCard
              :job="job"
              compact
              @update-status="(payload) => { if (payload?.id) jobs.updateJobStatus(payload.id, payload.status) }"
              @delete-job="(id) => { if (typeof id === 'number') jobs.deleteJob(id) }"
            />
          </div>

          <div v-if="groupedJobs[column.key].length === 0" class="text-xs text-gray-500 dark:text-gray-400">
            Brak aplikacji w tej kolumnie
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * pages/index.vue - Główna strona aplikacji
 * 
 * Ta strona jest punktem wejścia do aplikacji.
 * Zawiera całą logikę zarządzania ofertami pracy.
 * 
 * Struktura:
 * 1. Statystyki (liczba aplikacji, rozmów, itd.)
 * 2. Formularz dodawania nowej aplikacji
 * 3. Filtry i sortowanie
 * 4. Lista ofert
 */

import { onMounted, computed, ref } from 'vue'
import { useJobs } from '~/composables/useJobs'
import { useFilters } from '~/composables/useFilters'

/**
 * COMPOSABLES - Logika biznesowa
 */

// Composable do zarządzania ofertami pracy
const jobs = useJobs()

// Composable do filtrowania i sortowania
// Przekazujemy mu reactive liste z useJobs
const filters = useFilters(jobs.jobs)

/**
 * UI FLAGS
 */
const showAddForm = ref(false)


/**
 * KANBAN
 */
const kanbanColumns = [
  { key: 'wysłane', title: '📤 Wysłane' },
  { key: 'rozmowa', title: '💬 Rozmowa' },
  { key: 'zaakceptowane', title: '✅ Zaakceptowane' },
  { key: 'odrzucone', title: '❌ Odrzucone' },
] as const

const groupedJobs = computed(() => {
  const groups = {
    wysłane: [] as typeof filters.sortedJobs.value,
    rozmowa: [] as typeof filters.sortedJobs.value,
    zaakceptowane: [] as typeof filters.sortedJobs.value,
    odrzucone: [] as typeof filters.sortedJobs.value,
  }

  for (const job of filters.sortedJobs.value) {
    if (job.status in groups) {
      groups[job.status as keyof typeof groups].push(job)
    }
  }

  return groups
})

/**
 * DRAG & DROP
 */
const draggingJobId = ref<number | null>(null)
const dragOverColumn = ref<null | (typeof kanbanColumns[number]['key'])>(null)

const handleDragStart = (jobId: number) => {
  draggingJobId.value = jobId
}

const handleDragEnd = () => {
  draggingJobId.value = null
  dragOverColumn.value = null
}

const handleDragOver = (columnKey: typeof kanbanColumns[number]['key']) => {
  dragOverColumn.value = columnKey
}

const handleDragLeave = () => {
  dragOverColumn.value = null
}

const handleDrop = (columnKey: typeof kanbanColumns[number]['key']) => {
  if (draggingJobId.value === null) return
  jobs.updateJobStatus(draggingJobId.value, columnKey)
  draggingJobId.value = null
  dragOverColumn.value = null
}

/**
 * LIFECYCLE HOOKS
 */

/**
 * onMounted() - uruchamia się gdy komponent się montuje
 * Wczytujemy dane z pliku JSON
 */
onMounted(async () => {
  // Wczytujemy dane ofert z pliku data/jobs.json
  await jobs.loadJobs()
  console.log('✅ Strona załadowana')

})

/**
 * FUNKCJE OBSŁUGI ZDARZEŃ
 */

/**
 * handleAddJob() - obsługuje dodanie nowej aplikacji
 * Wywoływane gdy formularz się submituje
 */
const handleAddJob = (newJobData: any) => {
  // Dodajemy nową aplikację za pomocą composable
  const newJob = jobs.addJob(newJobData)
  console.log('✅ Nowa aplikacja dodana:', newJob.title)
}
</script>

<style scoped>
/**
 * Scoped styles dla strony index
 * 
 * Definiujemy style specyficzne dla tej strony
 */

/* Responsive grid dla statystyk */
@media (max-width: 768px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
