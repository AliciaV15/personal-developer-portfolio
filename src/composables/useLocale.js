import { watch } from 'vue'
import { useStorage } from '@vueuse/core'
import { ui } from '@/i18n/ui'

// Estado compartido por toda la app. Recuerda la elección del visitante
// y, la primera vez, usa el idioma de su navegador.
const locale = useStorage(
  'portfolio-locale',
  typeof navigator !== 'undefined' && navigator.language?.startsWith('es') ? 'es' : 'en',
)

watch(locale, (value) => (document.documentElement.lang = value), { immediate: true })

const get = (obj, path) => path.split('.').reduce((acc, key) => acc?.[key], obj)

export function useLocale() {
  // Texto de la interfaz: t('nav.about')
  const t = (path) => get(ui[locale.value], path) ?? path

  // Texto de los datos: l(project.title) -> { en, es } -> string
  const l = (field) =>
    field && typeof field === 'object' ? (field[locale.value] ?? field.en) : field

  const setLocale = (value) => (locale.value = value)

  return { locale, t, l, setLocale }
}