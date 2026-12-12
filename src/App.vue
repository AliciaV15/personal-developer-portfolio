<script setup>
import { nextTick, watch } from 'vue'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import AuroraBackground from '@/components/background/AuroraBackground.vue'
import TheNavbar from '@/components/layout/TheNavbar.vue'
import TheFooter from '@/components/layout/TheFooter.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import TechStripes from '@/components/sections/TechStripes.vue'
import AboutSection from '@/components/sections/AboutSection.vue'
import StackSection from '@/components/sections/StackSection.vue'
import ProjectsSection from '@/components/sections/ProjectsSection.vue'
import LanguagesSection from '@/components/sections/LanguagesSection.vue'
import ContactSection from '@/components/sections/ContactSection.vue'
import { useLocale } from '@/composables/useLocale'
import { useDocumentMeta } from '@/composables/useDocumentMeta'
import CursorGlow from '@/components/ui/CursorGlow.vue'

useDocumentMeta()

const { locale } = useLocale()

watch(locale, () => nextTick(() => ScrollTrigger.refresh()))
</script>

<template>
  <AuroraBackground />
  <TheNavbar />
  <CursorGlow />

  <main class="overflow-x-clip">
    <HeroSection />
    <TechStripes />
    <AboutSection />
    <StackSection />
    <ProjectsSection />
    <LanguagesSection />
    <ContactSection />

  </main>

  <TheFooter />
</template>