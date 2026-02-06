<template>
  <button
    type="button"
    class="group inline-flex items-center gap-3"
    @click="toggleDarkMode"
    :aria-pressed="isDark"
    :aria-label="isDark ? 'Przełącz na tryb jasny' : 'Przełącz na tryb ciemny'"
    title="Przełącz tryb"
  >
    <span class="text-sm font-medium text-gray-700 dark:text-gray-300">
      {{ isDark ? 'Ciemny' : 'Jasny' }}
    </span>
    <span
      class="relative inline-flex h-7 w-12 items-center rounded-full border transition-colors duration-200"
      :class="isDark ? 'bg-blue-600 border-blue-600' : 'bg-gray-200 border-gray-300'"
    >
      <span
        class="inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-200"
        :class="isDark ? 'translate-x-5' : 'translate-x-1'"
      />
    </span>
  </button>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'

/**
 * DARK MODE
 */
const isDark = ref(false)

const applyDarkMode = (enabled: boolean) => {
  isDark.value = enabled
  if (process.client) {
    document.documentElement.classList.toggle('dark', enabled)
    localStorage.setItem('theme', enabled ? 'dark' : 'light')
  }
}

const toggleDarkMode = () => {
  applyDarkMode(!isDark.value)
}

onMounted(() => {
  if (process.client) {
    const stored = localStorage.getItem('theme')
    if (stored === 'dark' || stored === 'light') {
      applyDarkMode(stored === 'dark')
    } else {
      applyDarkMode(window.matchMedia('(prefers-color-scheme: dark)').matches)
    }
  }
})
</script>
