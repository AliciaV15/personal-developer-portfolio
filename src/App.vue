<script setup>
import AuroraBackground from '@/components/background/AuroraBackground.vue'
import TheNavbar from '@/components/layout/TheNavbar.vue'
import { useLocale } from '@/composables/useLocale'
import { profile } from '@/data/profile'
import { navIds } from '@/data/nav'

const { t, l } = useLocale()
</script>

<template>
  <AuroraBackground />
  <TheNavbar />

  <main>
    <section id="home" class="grid min-h-screen place-items-center px-6 pt-28">
      <div class="glass rounded-3xl p-10 text-center">
        <h1 class="font-display text-4xl text-fg">{{ profile.name }}</h1>
        <p class="mt-3">{{ l(profile.role) }}</p>
      </div>
    </section>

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