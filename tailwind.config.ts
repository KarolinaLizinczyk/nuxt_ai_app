// Konfiguracja Tailwind CSS v4
// Ta plik definiuje jak wygląda nasz design system (kolory, spacing, itp.)
import type { Config } from 'tailwindcss'

export default {
  // Dark mode - używamy klasy "dark" na elemencie <html>
  darkMode: 'class',
  // Content - gdzie Tailwind ma szukać klas CSS (pliki Vue, komponenty, etc.)
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue',
  ],
  
  // Theme - tutaj definiujemy kolory, czcionki, breakpointy itp.
  theme: {
    extend: {
      // Rozszerzamy domyślne kolory o własne
      colors: {
        // Statusy aplikacji mają swoje kolory
        status: {
          sent: '#3b82f6',      // Niebieski - wysłane
          interview: '#f59e0b', // Pomarańczowy - rozmowa
          rejected: '#ef4444',  // Czerwony - odrzucone
          accepted: '#10b981',  // Zielony - zaakceptowane
        }
      },
      // Spacing - marginesy i padding
      spacing: {
        '128': '32rem',
      }
    },
  },
  
  // Pluginy - dodatkowe funkcjonalności
  plugins: [],
} satisfies Config
