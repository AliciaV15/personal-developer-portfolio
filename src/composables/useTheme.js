import { ref, watch } from 'vue'

// Siempre empieza en oscuro: no lee la preferencia del sistema ni valores guardados.
// El visitante puede cambiar a claro con el botón, pero al recargar vuelve a oscuro.
const isDark = ref(true)

watch(isDark, (value) => document.documentElement.classList.toggle('dark', value), {
  immediate: true,
})

const toggle = () => (isDark.value = !isDark.value)

export function useTheme() {
  return { isDark, toggle }
}