<script setup>
import { useLocale } from '@/composables/useLocale'

const { locale, setLocale, t } = useLocale()
const options = ['en', 'es']
</script>

<template>
  <div class="glass inline-flex rounded-full p-1" role="group" :aria-label="t('lang.label')">
    <button
      v-for="code in options"
      :key="code"
      type="button"
      class="rounded-full px-3 py-1.5 text-sm font-bold uppercase transition"
      :class="locale === code ? 'bg-lime text-ink' : 'text-fg/70 hover:text-fg'"
      :aria-pressed="locale === code"
      @click="setLocale(code)"
    >
      {{ code }}
    </button>
  </div>
</template>