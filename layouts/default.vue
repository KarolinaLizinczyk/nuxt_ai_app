<template>
  <!-- 
    Domyślny layout dla wszystkich stron
    Layout to szablon, który zawija zawartość każdej strony
    <slot /> to miejsce, gdzie umieszcza się zawartość danej strony
  -->
  <div class="min-h-screen bg-gray-50 dark:bg-gray-950">
    <!-- Zawartość strony wstawiamy tutaj za pomocą <slot /> -->
    <slot />
  </div>
</template>

<script setup lang="ts">
/*
  <script setup> - syntax cukrowy w Vue 3 dla Composition API
  Wszystko zdefiniowane w tym bloku jest automatycznie dostępne w template'u
  
  lang="ts" oznacza, że używamy TypeScript
*/

// Tutaj moglibyśmy umieścić logikę wspólną dla wszystkich stron
// Na razie layout jest prosty - tylko wrapper
</script>

<style scoped>
/*
  scoped - style'y definiowane tutaj będą obowiązywać tylko dla tego komponentu
  i jego dzieci
*/
</style>
