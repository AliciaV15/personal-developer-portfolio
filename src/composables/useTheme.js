import { useDark, useToggle } from '@vueuse/core'

// Se crea una sola vez, así el navbar y el menú móvil comparten el mismo estado
const isDark = useDark({
  selector: 'html',
  valueDark: 'dark',
  valueLight: '',
  initialValue: 'dark',
})
const toggle = useToggle(isDark)

export function useTheme() {
  return { isDark, toggle }
}