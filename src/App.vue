<script setup>
import AuroraBackground from '@/components/background/AuroraBackground.vue'
import TheNavbar from '@/components/layout/TheNavbar.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import { useLocale } from '@/composables/useLocale'
import { navIds } from '@/data/nav'

const { t } = useLocale()
</script>

<template>
  <AuroraBackground />
  <TheNavbar />

  <main>
    <HeroSection />

    <!-- Secciones de prueba: las iremos reemplazando por las reales -->
    <section
      v-for="id in navIds"
      :id="id"
      :key="id"
      class="grid min-h-screen place-items-center px-6"
    >
      <h2 class="font-display text-4xl">{{ t(`nav.${id}`) }}</h2>
    </section>
  </main>
</template>