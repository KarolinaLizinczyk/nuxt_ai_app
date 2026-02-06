/**
 * Composable useFilters
 * 
 * Ten plik zawiera logikę filtrowania i sortowania ofert pracy.
 * Działa w parze z useJobs - bierze listę ofert i zwraca przefiltrowaną/posortowaną
 */

import { ref, computed } from 'vue'
import type { ComputedRef } from 'vue'

/**
 * Typ Job - musimy zaimportować z useJobs
 * Alternatywnie definiujemy tutaj na nowo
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
 * Typ SortOrder - jak sortujemy
 */
type SortOrder = 'asc' | 'desc'

/**
 * useFilters - composable do filtrowania i sortowania
 * @param {Ref<Job[]>} jobsList - reactive lista ofert pracy (z useJobs)
 * @returns {Object} - obiekty filtrów i funcje do nich
 */
export const useFilters = (jobsList: any) => {
  /**
   * FILTERY - REACTIVE STATE
   * 
   * Każdy filter jest reactive ref'em
   * Gdy się zmienią, komponenty automatycznie się przeliczają
   */

  // Filtr statusu - który status chcemy zobaczyć
  // null oznacza "bez filtra" (pokazuj wszystkie)
  const selectedStatus = ref<Job['status'] | null>(null)

  // Filtr firmy - szukamy konkretnej firmy
  const selectedCompany = ref<string | null>(null)

  // Sortowanie - po jakim polu sortujemy
  const sortBy = ref<'date' | 'company' | 'title'>('date')

  // Kierunek sortowania - rosnąco czy malejąco
  const sortOrder = ref<SortOrder>('desc')

  // Szukanie - wpisany tekst w polu wyszukiwania
  const searchQuery = ref<string>('')

  /**
   * COMPUTED PROPERTIES
   */

  /**
   * uniqueCompanies
   * Zwraca listę unikatowych firm z ofert
   * Użyteczne do wypełnienia dropdown'u z filtrami firm
   */
  const uniqueCompanies = computed(() => {
    // Set automatycznie usuwa duplikaty
    const companies = new Set(jobsList.value.map((job: Job) => job.company))
    // Zamieniamy Set na Array i sortujemy alfabetycznie
    return Array.from(companies).sort()
  })

  /**
   * filteredJobs
   * 
   * Główna logika filtrowania
   * Kroki:
   * 1. Filtr po statusie (jeśli wybrany)
   * 2. Filtr po firmie (jeśli wybrana)
   * 3. Filtr po szukaniu (title, company, location)
   */
  const filteredJobs = computed(() => {
    // Zaczynamy z pełną listą
    let result = [...jobsList.value]

    // Krok 1: Filtr po statusie
    if (selectedStatus.value) {
      result = result.filter(job => job.status === selectedStatus.value)
    }

    // Krok 2: Filtr po firmie
    if (selectedCompany.value) {
      result = result.filter(job => job.company === selectedCompany.value)
    }

    // Krok 3: Filtr po szukaniu (case-insensitive)
    if (searchQuery.value.trim()) {
      const query = searchQuery.value.toLowerCase()
      result = result.filter(job => 
        job.title.toLowerCase().includes(query) ||
        job.company.toLowerCase().includes(query) ||
        job.location.toLowerCase().includes(query) ||
        job.description.toLowerCase().includes(query)
      )
    }

    return result
  })

  /**
   * sortedJobs
   * 
   * Sortowanie wyfiltrowanych wyników
   * Bierze filteredJobs i sortuje je
   */
  const sortedJobs = computed(() => {
    // Kopiujemy aby nie modyfikować oryginału
    const jobs = [...filteredJobs.value]

    // Zmienna do przechowywania wartości sortowania
    let getValue = (job: Job) => {
      if (sortBy.value === 'date') {
        // Sortowanie po dacie - zamieniamy string na Date
        return new Date(job.applicationDate).getTime()
      } else if (sortBy.value === 'company') {
        // Sortowanie po firmie - zwracamy tekst
        return job.company.toLowerCase()
      } else {
        // Sortowanie po tytule stanowiska
        return job.title.toLowerCase()
      }
    }

    // Sortujemy za pomocą Array.sort
    jobs.sort((a, b) => {
      const valueA = getValue(a)
      const valueB = getValue(b)

      // Porównanie
      if (valueA < valueB) {
        return sortOrder.value === 'asc' ? -1 : 1
      }
      if (valueA > valueB) {
        return sortOrder.value === 'asc' ? 1 : -1
      }
      return 0
    })

    return jobs
  })

  /**
   * FUNKCJE DO ZMIANY FILTRÓW
   */

  /**
   * setStatusFilter()
   * Ustawia filtr statusu
   */
  const setStatusFilter = (status: Job['status'] | null) => {
    // Jeśli klikniemy na ten sam status, usuwamy filtr
    selectedStatus.value = selectedStatus.value === status ? null : status
  }

  /**
   * setCompanyFilter()
   * Ustawia filtr firmy
   */
  const setCompanyFilter = (company: string | null) => {
    selectedCompany.value = selectedCompany.value === company ? null : company
  }

  /**
   * setSortBy()
   * Zmienia pole sortowania
   */
  const setSortBy = (field: 'date' | 'company' | 'title') => {
    // Jeśli już sortujemy po tym polu, zmieniamy kierunek
    if (sortBy.value === field) {
      sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc'
    } else {
      // Inaczej, zmieniamy pole i ustawiamy domyślnie malejąco
      sortBy.value = field
      sortOrder.value = 'desc'
    }
  }

  /**
   * setSearchQuery()
   * Ustawia tekst wyszukiwania
   */
  const setSearchQuery = (query: string) => {
    searchQuery.value = query
  }

  /**
   * clearFilters()
   * Usuwa wszystkie filtry
   */
  const clearFilters = () => {
    selectedStatus.value = null
    selectedCompany.value = null
    searchQuery.value = ''
    sortBy.value = 'date'
    sortOrder.value = 'desc'
  }

  /**
   * hasActiveFilters
   * Zwraca true jeśli ma aktywne filtry (status lub szukanie)
   * Przydatne do pokazywania przycisku "Wyczyść filtry"
   */
  const hasActiveFilters = computed(() => {
    return Boolean(
      selectedStatus.value ||
      selectedCompany.value ||
      searchQuery.value.trim()
    )
  })

  /**
   * ZWRÓCENIE Z COMPOSABLE'U
   */
  return {
    // State (filtry)
    selectedStatus,
    selectedCompany,
    sortBy,
    sortOrder,
    searchQuery,

    // Computed (wyniki)
    uniqueCompanies,
    filteredJobs,
    sortedJobs,
    hasActiveFilters,

    // Funkcje
    setStatusFilter,
    setCompanyFilter,
    setSortBy,
    setSearchQuery,
    clearFilters,
  }
}
