<script setup>
import { nextTick, watch } from 'vue'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import AuroraBackground from '@/components/background/AuroraBackground.vue'
import TheNavbar from '@/components/layout/TheNavbar.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import TechStripes from '@/components/sections/TechStripes.vue'
import AboutSection from '@/components/sections/AboutSection.vue'
import StackSection from '@/components/sections/StackSection.vue'
import { useLocale } from '@/composables/useLocale'
import { navIds } from '@/data/nav'

const { t, locale } = useLocale()

// Secciones que aún no tienen componente real
const pending = navIds.filter((id) => !['about', 'stack'].includes(id))

watch(locale, () => nextTick(() => ScrollTrigger.refresh()))
</script>

<template>
  <AuroraBackground />
  <TheNavbar />

  <main>
    <HeroSection />
    <TechStripes />
    <AboutSection />
    <StackSection />

    <!-- Secciones de prueba: las iremos reemplazando por las reales -->
    <section

      v-for="id in pending"
      :id="id"
      :key="id"
      class="grid min-h-screen place-items-center px-6"
    >
      <h2 v-reveal class="font-display text-4xl">{{ t(`nav.${id}`) }}</h2>
    </section>
  </main>
</template>