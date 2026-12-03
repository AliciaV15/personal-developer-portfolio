<script setup>
import { useDark, useToggle } from '@vueuse/core'
const isDark = useDark({
  selector: 'html',
  valueDark: 'dark',
  valueLight: '',
  initialValue: 'dark',
})
const toggle = useToggle(isDark)
</script>

<template>
  <main class="grid min-h-screen place-items-center">
    <div class="rounded-3xl p-10 text-center glass">
      <h1 class="font-display text-4xl text-lime">Portfolio listo</h1>
      <button class="mt-6 rounded-full bg-lime px-6 py-3 font-bold text-ink" @click="toggle()">
        Cambiar tema
      </button>
    </div>
  </main>
</template>
