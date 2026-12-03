<script setup>
import { useDark, useToggle } from '@vueuse/core'
import LanguageSwitch from '@/components/ui/LanguageSwitch.vue'
import { useLocale } from '@/composables/useLocale'
import { profile } from '@/data/profile'
import { featuredProjects, otherProjects } from '@/data/projects'

const isDark = useDark({ selector: 'html', valueDark: 'dark', valueLight: '', initialValue: 'dark' })
const toggle = useToggle(isDark)
const { t, l } = useLocale()
</script>

<template>
  <main class="grid min-h-screen place-items-center p-6">
    <div class="glass w-full max-w-xl rounded-3xl p-10">
      <div class="flex items-center justify-between">
        <LanguageSwitch />
        <button class="rounded-full bg-lime px-5 py-2 font-bold text-ink" @click="toggle()">
          {{ t('theme.toggle') }}
        </button>
      </div>

      <h1 class="font-display mt-8 text-3xl text-lime">{{ profile.name }}</h1>
      <p class="mt-2">{{ l(profile.role) }} · {{ t('nav.projects') }}</p>

      <ul class="mt-6 space-y-3">
        <li v-for="p in featuredProjects" :key="p.id">
          <span class="font-bold">{{ l(p.title) }}</span>
          <span class="block text-sm opacity-80">{{ l(p.summary) }}</span>
        </li>
      </ul>
      <p class="mt-6 text-sm opacity-70">

        {{ t('projects.more') }}: {{ otherProjects.length }}
      </p>
    </div>
  </main>
</template>