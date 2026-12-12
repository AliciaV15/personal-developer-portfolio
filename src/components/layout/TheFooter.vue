<script setup>
import { ArrowUp } from 'lucide-vue-next'
import { useLocale } from '@/composables/useLocale'
import { profile } from '@/data/profile'

const { t } = useLocale()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-fg/10">
    <div
      class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-fg/70"
    >
      <span>© {{ year }} {{ profile.name }} · {{ profile.location }}</span>
      <span>{{ t('footer.built') }}</span>
      <a
        href="#home"
        class="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-fg transition duration-300 hover:-translate-y-0.5 hover:border-lime active:scale-95"
      >
        <ArrowUp class="size-4" />
        {{ t('footer.top') }}
      </a>
    </div>
  </footer>
</template>