<script setup>
import { ref } from 'vue'
import { Moon, Sun } from 'lucide-vue-next'
import { useTheme } from '@/composables/useTheme'
import { useLocale } from '@/composables/useLocale'

const { isDark, toggle } = useTheme()
const { t } = useLocale()

// Cada click cambia la key del anillo y reinicia su animación
const clicks = ref(0)
function onClick() {
  clicks.value++
  toggle()
}
</script>

<template>
  <button
    type="button"
    class="glass relative grid size-11 place-items-center rounded-full transition duration-200 hover:scale-110 active:scale-90"
    :aria-label="t('theme.toggle')"
    :aria-pressed="isDark"
    @click="onClick"
  >
    <span
      v-if="clicks"
      :key="clicks"
      class="animate-ring pointer-events-none absolute inset-0 rounded-full border-2 border-lime"
    />
    <Moon
      class="absolute size-5 transition-all duration-500 ease-out"

      :class="isDark ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'"
    />
    <Sun
      class="absolute size-5 transition-all duration-500 ease-out"
      :class="isDark ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'"
    />
  </button>
</template>