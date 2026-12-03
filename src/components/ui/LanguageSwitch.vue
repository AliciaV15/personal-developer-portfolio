<script setup>
import { useLocale } from '@/composables/useLocale'

const { locale, setLocale, t } = useLocale()
const options = ['en', 'es']
</script>

<template>
  <div
    class="glass relative inline-grid grid-cols-2 rounded-full p-1"
    role="group"
    :aria-label="t('lang.label')"
  >
     <!-- The lime pill that slides between EN and ES -->
    <span
      aria-hidden="true"
      class="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-lime shadow-[0_0_18px_rgb(187_239_31/.55)] transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)]"
      :class="locale === 'es' ? 'translate-x-full' : 'translate-x-0'"
    />
    <button
      v-for="code in options"
      :key="code"
      type="button"
      class="relative z-10 w-12 rounded-full py-1.5 text-sm font-bold uppercase transition duration-300 active:scale-90"
      :class="locale === code ? 'text-ink' : 'text-fg/70 hover:text-fg'"
      :aria-pressed="locale === code"
      @click="setLocale(code)"
    >
      {{ code }}
    </button>
  </div>
</template>