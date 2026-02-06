/**
 * Composable useJobs
 * 
 * Ten plik zawiera logikę zarządzania ofertami pracy.
 * Composable to funkcja Vue 3, która enkapsuluje reactive state i logikę biznesową.
 * 
 * Dlaczego composable? 
 * - Pozwala na ponowne wykorzystanie logiki między komponentami
 * - Oddziela logikę biznesową od UI
 * - Łatwiej testować
 */

import { ref, computed, reactive } from 'vue'

/**
 * Typ Job - opisuje strukturę oferty pracy
 * interface to TypeScript feature, który definiuje kształt obiektu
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
 * useJobs - composable do zarządzania ofertami pracy
 * @returns {Object} obiekty i funkcje do pracy z ofertami
 */
export const useJobs = () => {
  /**
   * REACTIVE STATE
   * ref() - tworzy reactive referencję do wartości
   * Gdy zmieni się wartość, komponenty automatycznie się renderują na nowo
   */

  // Lista wszystkich ofert pracy
  const jobs = ref<Job[]>([])

  // Czy dane są w trakcie ładowania
  const isLoading = ref(false)

  // Czy jest błąd przy ładowaniu danych
  const error = ref<string | null>(null)

  /**
   * loadJobs()
   * 
   * Wczytuje oferty z pliku data/jobs.json
   * W produkcji byłoby to API call: const response = await $fetch('/api/jobs')
   */
  const loadJobs = async () => {
    isLoading.value = true
    error.value = null

    try {
      // Dynamicznie importujemy dane z JSON'a
      // W produkcji: const jobs = await $fetch('/api/jobs')
      const jobsData = await import('~/data/jobs.json')
      jobs.value = jobsData.default as Job[]
      console.log('✅ Oferty załadowane:', jobs.value.length)
    } catch (err) {
      // Jeśli coś się nie uda, zapisujemy błąd
      error.value = 'Nie udało się załadować ofert pracy'
      console.error('❌ Błąd ładowania ofert:', err)
    } finally {
      // finally - wykonuje się zawsze, niezależnie od wyniku
      isLoading.value = false
    }
  }

  /**
   * addJob()
   * 
   * Dodaje nową aplikację do listy
   * @param {Object} newJobData - dane nowej aplikacji (bez ID)
   * @returns {Job} - dodana aplikacja z ID
   */
  const addJob = (newJobData: Omit<Job, 'id'>) => {
    // Generujemy nowe ID - bierzemy najwyższe ID i dodajemy 1
    const newId = jobs.value.length > 0
      ? Math.max(...jobs.value.map(j => j.id)) + 1
      : 1

    // Tworzymy nową aplikację z ID
    const newJob: Job = {
      id: newId,
      ...newJobData,
    }

    // Dodajemy do listy
    jobs.value.push(newJob)
    console.log('✅ Aplikacja dodana:', newJob.title)
    
    return newJob
  }

  /**
   * updateJobStatus()
   * 
   * Zmienia status aplikacji
   * @param {number} jobId - ID aplikacji
   * @param {string} newStatus - nowy status
   */
  const updateJobStatus = (jobId: number, newStatus: Job['status']) => {
    // Szukamy aplikacji o danym ID
    const job = jobs.value.find(j => j.id === jobId)

    if (job) {
      // Zmieniamy status
      const oldStatus = job.status
      job.status = newStatus
      console.log(`✅ Status zmieniony: ${oldStatus} → ${newStatus}`)
    } else {
      console.warn(`⚠️ Nie znaleziono aplikacji o ID: ${jobId}`)
    }
  }

  /**
   * deleteJob()
   * 
   * Usuwa aplikację z listy
   * @param {number} jobId - ID aplikacji do usunięcia
   */
  const deleteJob = (jobId: number) => {
    const index = jobs.value.findIndex(j => j.id === jobId)

    if (index !== -1) {
      // splice usuwa element z tablicy
      const deletedJob = jobs.value.splice(index, 1)[0]
      console.log('✅ Aplikacja usunięta:', deletedJob.title)
    } else {
      console.warn(`⚠️ Nie znaleziono aplikacji o ID: ${jobId}`)
    }
  }

  /**
   * updateJob()
   * 
   * Aktualizuje całą aplikację
   * @param {number} jobId - ID aplikacji
   * @param {Object} updates - obiekt z polami do aktualizacji
   */
  const updateJob = (jobId: number, updates: Partial<Omit<Job, 'id'>>) => {
    const job = jobs.value.find(j => j.id === jobId)

    if (job) {
      // Object.assign kopiuje właściwości z updates do job
      Object.assign(job, updates)
      console.log('✅ Aplikacja zaktualizowana:', jobId)
    }
  }

  /**
   * COMPUTED PROPERTIES
   * computed() - tworzy właściwość, która automatycznie się przelicza
   * gdy zmienią się jej zależności
   */

  // Liczba wszystkich aplikacji
  const totalJobs = computed(() => jobs.value.length)

  // Liczba aplikacji po każdym statusie
  const jobsByStatus = computed(() => {
    const counts = {
      wysłane: 0,
      rozmowa: 0,
      odrzucone: 0,
      zaakceptowane: 0,
    }

    // Iterujemy po każdej aplikacji i liczymy statusy
    jobs.value.forEach(job => {
      counts[job.status]++
    })

    return counts
  })

  // Lista wysyłanych aplikacji (wysłane + rozmowa + zaakceptowane)
  const activeApplications = computed(() => {
    return jobs.value.filter(job => 
      job.status === 'wysłane' || 
      job.status === 'rozmowa' || 
      job.status === 'zaakceptowane'
    )
  })

  // Liczba aktywnych aplikacji
  const activeCount = computed(() => activeApplications.value.length)

  // Liczba odrzuconych aplikacji
  const rejectedCount = computed(() => 
    jobs.value.filter(job => job.status === 'odrzucone').length
  )

  /**
   * ZWRÓCENIE Z COMPOSABLE'U
   * 
   * Zwracamy obiekty i funkcje, które komponenty mogą używać
   * Wszystkie muszą być dostępne w szablonie
   */
  return {
    // State
    jobs,
    isLoading,
    error,

    // Funkcje
    loadJobs,
    addJob,
    updateJobStatus,
    deleteJob,
    updateJob,

    // Computed
    totalJobs,
    jobsByStatus,
    activeApplications,
    activeCount,
    rejectedCount,
  }
}
