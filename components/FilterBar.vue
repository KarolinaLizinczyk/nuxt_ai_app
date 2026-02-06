<template>
  <!-- 
    FilterBar.vue - Komponent z filtrami i sortowaniem
    
    Props:
      - uniqueCompanies: string[] - lista firm z ofert
      - hasActiveFilters: boolean - czy są aktywne filtry
    
    Emits:
      - setStatusFilter(status) - zmiana filtra statusu
      - setCompanyFilter(company) - zmiana filtra firmy
      - setSearchQuery(query) - zmiana tekstu wyszukiwania
      - setSortBy(field) - zmiana pola sortowania
      - clearFilters() - wyczyszczenie wszystkich filtrów
  -->
  
  <div class="bg-white rounded-lg shadow-md p-6 mb-6 dark:bg-gray-900 dark:border dark:border-gray-800">
    <!-- Tytuł sekcji filtrów -->
    <h2 class="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4">
      🔍 Filtry i Sortowanie
    </h2>
    
    <!-- Główna siatka filtrów -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
      <!-- 1. Wyszukiwanie tekstowe -->
      <div>
        <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
          Szukaj
        </label>
        <input
          type="text"
          placeholder="Stanowisko, firma..."
          class="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900 dark:text-gray-100 dark:placeholder:text-gray-500 dark:border-gray-700"
          @input="$emit('setSearchQuery', $event.target.value)"
        />
      </div>
      
      <!-- 2. Filtr statusu -->
      <div>
        <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
          Status
        </label>
        <select
          class="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900 dark:text-gray-100 dark:border-gray-700"
          @change="handleStatusChange"
        >
          <option value="">-- Wszystkie --</option>
          <option value="wysłane">📤 Wysłane</option>
          <option value="rozmowa">💬 Rozmowa</option>
          <option value="zaakceptowane">✅ Zaakceptowane</option>
          <option value="odrzucone">❌ Odrzucone</option>
        </select>
      </div>
      
      <!-- 3. Filtr firmy -->
      <div>
        <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
          Firma
        </label>
        <select
          class="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900 dark:text-gray-100 dark:border-gray-700"
          @change="handleCompanyChange"
        >
          <option value="">-- Wszystkie --</option>
          <option v-for="company in uniqueCompanies" :key="company" :value="company">
            {{ company }}
          </option>
        </select>
      </div>
      
      <!-- 4. Sortowanie -->
      <div>
        <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
          Sortuj po
        </label>
        <select
          class="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900 dark:text-gray-100 dark:border-gray-700"
          @change="handleSortChange"
        >
          <option value="date">Data (najnowsze)</option>
          <option value="company">Firma</option>
          <option value="title">Stanowisko</option>
        </select>
      </div>
    </div>
    
    <!-- Przycisk czyszczenia filtrów (pojawia się gdy są aktywne filtry) -->
    <div v-if="hasActiveFilters" class="flex justify-end">
      <button
        @click="$emit('clearFilters')"
        class="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm font-semibold dark:bg-red-900/40 dark:text-red-200 dark:hover:bg-red-900/60"
      >
        ✕ Wyczyść filtry
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * FilterBar.vue - Komponent z filtrami i sortowaniem ofert
 * 
 * Odpowiada za:
 * - Szukanie po tekście (stanowisko, firma, lokalizacja)
 * - Filtrowanie po statusie
 * - Filtrowanie po firmie
 * - Sortowanie (data, firma, stanowisko)
 * - Przycisk do czyszczenia filtrów
 */

import { ref } from 'vue'

/**
 * Props - dane z rodzica
 */
defineProps<{
  uniqueCompanies: string[]
  hasActiveFilters: boolean
}>()

/**
 * Emits - zdarzenia wysyłane do rodzica
 */
const emit = defineEmits<{
  setStatusFilter: [status: string | null]
  setCompanyFilter: [company: string | null]
  setSearchQuery: [query: string]
  setSortBy: [field: string]
  clearFilters: []
}>()

/**
 * LOCAL STATE - stan lokalny
 */

// Przechowujemy wybrany status (aby go wyświetlić w select'ie)
const selectedStatus = ref('')

// Przechowujemy wybraną firmę
const selectedCompany = ref('')

/**
 * FUNKCJE OBSŁUGI ZDARZEŃ
 */

/**
 * handleStatusChange() - obsługuje zmianę filtra statusu
 */
const handleStatusChange = (event: Event) => {
  const target = event.target as HTMLSelectElement
  const value = target.value
  // Jeśli wartość jest pusta, wysyłamy null (wyczyść filtr)
  emit('setStatusFilter', value ? (value as any) : null)
}

/**
 * handleCompanyChange() - obsługuje zmianę filtra firmy
 */
const handleCompanyChange = (event: Event) => {
  const target = event.target as HTMLSelectElement
  const value = target.value
  // Jeśli wartość jest pusta, wysyłamy null (wyczyść filtr)
  emit('setCompanyFilter', value || null)
}

/**
 * handleSortChange() - obsługuje zmianę pola sortowania
 */
const handleSortChange = (event: Event) => {
  const target = event.target as HTMLSelectElement
  emit('setSortBy', target.value)
}
</script>

<style scoped>
/**
 * Scoped styles dla FilterBar
 * Definiujemy style specyficzne dla tego komponentu
 */

/* Responsive grid - na mniejszych ekranach 1 kolumna, na dużych 4 */
@media (max-width: 640px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
