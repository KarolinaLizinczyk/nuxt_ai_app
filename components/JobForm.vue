<template>
  <!-- 
    JobForm.vue - Formularz do dodawania nowej aplikacji
    
    Pozwala na:
    - Wpisanie stanowiska
    - Wpisanie nazwy firmy
    - Wpisanie lokalizacji
    - Wpisanie pensji
    - Wpisanie opisu
    - Wybranie daty aplikacji
    
    Emits:
      - submit(formData) - gdy zostanie wysłany formularz
  -->
  
  <div class="bg-white rounded-lg shadow-md p-6 mb-6 dark:bg-gray-900 dark:border dark:border-gray-800">
    <!-- Tytuł sekcji -->
    <h2 class="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4">
      ➕ Dodaj Nową Aplikację
    </h2>
    
    <!-- Formularz -->
    <form @submit.prevent="submitForm" class="space-y-4">
      <!-- Siatka pól formularza -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <!-- 1. Stanowisko (obowiązkowe) -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Stanowisko *
          </label>
          <input
            v-model="formData.title"
            type="text"
            placeholder="np. Vue.js Developer"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900 dark:text-gray-100 dark:placeholder:text-gray-500 dark:border-gray-700"
            required
          />
          <!-- Komunikat o błędzie walidacji -->
          <p v-if="errors.title" class="text-red-600 text-sm mt-1">
            {{ errors.title }}
          </p>
        </div>
        
        <!-- 2. Firma (obowiązkowe) -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Firma *
          </label>
          <input
            v-model="formData.company"
            type="text"
            placeholder="np. TechCorp"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900 dark:text-gray-100 dark:placeholder:text-gray-500 dark:border-gray-700"
            required
          />
          <p v-if="errors.company" class="text-red-600 text-sm mt-1">
            {{ errors.company }}
          </p>
        </div>
        
        <!-- 3. Lokalizacja (obowiązkowe) -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Lokalizacja *
          </label>
          <input
            v-model="formData.location"
            type="text"
            placeholder="np. Warszawa (hybrydowa)"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900 dark:text-gray-100 dark:placeholder:text-gray-500 dark:border-gray-700"
            required
          />
          <p v-if="errors.location" class="text-red-600 text-sm mt-1">
            {{ errors.location }}
          </p>
        </div>
        
        <!-- 4. Pensja (obowiązkowe) -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Pensja *
          </label>
          <input
            v-model="formData.salary"
            type="text"
            placeholder="np. 12 000 - 16 000 PLN"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900 dark:text-gray-100 dark:placeholder:text-gray-500 dark:border-gray-700"
            required
          />
          <p v-if="errors.salary" class="text-red-600 text-sm mt-1">
            {{ errors.salary }}
          </p>
        </div>
        
        <!-- 5. Data aplikacji (obowiązkowe) -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Data aplikacji *
          </label>
          <input
            v-model="formData.applicationDate"
            type="date"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900 dark:text-gray-100 dark:border-gray-700"
            required
          />
          <p v-if="errors.applicationDate" class="text-red-600 text-sm mt-1">
            {{ errors.applicationDate }}
          </p>
        </div>
        
        <!-- 6. Status (obowiązkowe) -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Status *
          </label>
          <select
            v-model="formData.status"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900 dark:text-gray-100 dark:border-gray-700"
            required
          >
            <option value="">-- Wybierz status --</option>
            <option value="wysłane">📤 Wysłane</option>
            <option value="rozmowa">💬 Rozmowa</option>
            <option value="zaakceptowane">✅ Zaakceptowane</option>
            <option value="odrzucone">❌ Odrzucone</option>
          </select>
          <p v-if="errors.status" class="text-red-600 text-sm mt-1">
            {{ errors.status }}
          </p>
        </div>
      </div>
      
      <!-- 7. Opis (opcjonalny, zajmuje całą szerokość) -->
      <div>
        <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
          Opis stanowiska
        </label>
        <textarea
          v-model="formData.description"
          placeholder="Opis stanowiska i wymagania..."
          rows="3"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900 dark:text-gray-100 dark:placeholder:text-gray-500 dark:border-gray-700"
        ></textarea>
      </div>
      
      <!-- Komunikat o błędzie formularza -->
      <div v-if="submitError" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg dark:bg-red-900/40 dark:border-red-900/60 dark:text-red-200">
        {{ submitError }}
      </div>
      
      <!-- Komunikat o sukcesie -->
      <div v-if="showSuccess" class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg dark:bg-green-900/40 dark:border-green-900/60 dark:text-green-200">
        ✅ Aplikacja dodana pomyślnie!
      </div>
      
      <!-- Przyciski -->
      <div class="flex gap-2">
        <!-- Przycisk submit -->
        <button
          type="submit"
          :disabled="isSubmitting"
          class="btn-primary disabled:opacity-50 disabled:cursor-not-allowed dark:bg-blue-500 dark:hover:bg-blue-600"
        >
          {{ isSubmitting ? 'Dodawanie...' : '✓ Dodaj Aplikację' }}
        </button>
        
        <!-- Przycisk reset (wyczyść formularz) -->
        <button
          type="button"
          @click="resetForm"
          class="btn-secondary dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700"
        >
          Wyczyść
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
/**
 * JobForm.vue - Formularz do dodawania nowej aplikacji
 * 
 * Odpowiada za:
 * - Zbieranie danych o nowej aplikacji
 * - Walidację formularza
 * - Wysyłanie danych do rodzica
 * - Feedback użytkownikowi (błędy, sukces)
 */

import { ref, reactive } from 'vue'

/**
 * Interface dla FormData
 * Definiuje strukturę danych, które zbieramy
 */
interface FormData {
  title: string
  company: string
  location: string
  salary: string
  applicationDate: string
  status: 'wysłane' | 'rozmowa' | 'zaakceptowane' | 'odrzucone' | ''
  description: string
}

/**
 * Emits - zdarzenia wysyłane do rodzica
 */
const emit = defineEmits<{
  submit: [formData: Omit<FormData, 'status'> & { status: FormData['status'] }]
}>()

/**
 * LOCAL STATE - stan lokalny formularza
 */

// Dane formularza - reactive() zmienia obiekt w reactive
const formData = reactive<FormData>({
  title: '',
  company: '',
  location: '',
  salary: '',
  applicationDate: new Date().toISOString().split('T')[0], // Dzisiejsza data
  status: 'wysłane', // Domyślny status
  description: '',
})

// Błędy walidacji dla każdego pola
const errors = reactive<Partial<Record<keyof FormData, string>>>({})

// Czy formularz się wysyła (do pokazania loading stanu)
const isSubmitting = ref(false)

// Błąd przy wysyłaniu
const submitError = ref<string | null>(null)

// Pokazanie komunikatu o sukcesie
const showSuccess = ref(false)

/**
 * FUNKCJE
 */

/**
 * validateForm() - waliduje formularz
 * Zwraca true jeśli formularz jest ważny
 */
const validateForm = (): boolean => {
  // Czyścimy poprzednie błędy
  Object.keys(errors).forEach(key => {
    delete errors[key as keyof FormData]
  })

  let isValid = true

  // Sprawdzamy każde pole
  if (!formData.title.trim()) {
    errors.title = 'Stanowisko jest wymagane'
    isValid = false
  }

  if (!formData.company.trim()) {
    errors.company = 'Nazwa firmy jest wymagana'
    isValid = false
  }

  if (!formData.location.trim()) {
    errors.location = 'Lokalizacja jest wymagana'
    isValid = false
  }

  if (!formData.salary.trim()) {
    errors.salary = 'Pensja jest wymagana'
    isValid = false
  }

  if (!formData.applicationDate) {
    errors.applicationDate = 'Data jest wymagana'
    isValid = false
  }

  if (!formData.status) {
    errors.status = 'Status jest wymagany'
    isValid = false
  }

  return isValid
}

/**
 * submitForm() - wysyła formularz do rodzica
 */
const submitForm = async () => {
  // Czyścimy poprzednie komunikaty
  submitError.value = null
  showSuccess.value = false

  // Walidujemy
  if (!validateForm()) {
    submitError.value = 'Proszę uzupełnić wymagane pola'
    return
  }

  // Symulujemy wysyłanie (opóźnienie dla lepszego UX)
  isSubmitting.value = true

  try {
    // Czekamy krótko (symulacja)
    await new Promise(resolve => setTimeout(resolve, 500))

    // Wysyłamy dane do rodzica
    // Typ asercji - upewniamy się, że status ma wartość
    emit('submit', {
      ...formData,
      status: formData.status as Exclude<FormData['status'], ''>
    })

    // Pokazujemy komunikat sukcesu
    showSuccess.value = true

    // Po 2 sekundach czyścimy formularz
    setTimeout(() => {
      resetForm()
      showSuccess.value = false
    }, 2000)
  } catch (err) {
    submitError.value = 'Błąd przy dodawaniu aplikacji'
  } finally {
    isSubmitting.value = false
  }
}

/**
 * resetForm() - czyści formularz
 */
const resetForm = () => {
  formData.title = ''
  formData.company = ''
  formData.location = ''
  formData.salary = ''
  formData.applicationDate = new Date().toISOString().split('T')[0]
  formData.status = 'wysłane'
  formData.description = ''
  errors.title = undefined
  errors.company = undefined
  errors.location = undefined
  errors.salary = undefined
  errors.applicationDate = undefined
  errors.status = undefined
}
</script>

<style scoped>
/**
 * Scoped styles dla JobForm
 */

/* Responsive grid */
@media (max-width: 768px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
