<script setup>
import { ref, watch } from 'vue'
import { useMediaQuery, useWindowScroll } from '@vueuse/core'
import LanguageSwitch from '@/components/ui/LanguageSwitch.vue'
import ThemeToggle from '@/components/ui/ThemeToggle.vue'
import MobileMenu from '@/components/layout/MobileMenu.vue'
import { useLocale } from '@/composables/useLocale'
import { useScrollSpy } from '@/composables/useScrollSpy'
import { navIds } from '@/data/nav'

const { t } = useLocale()
const { y } = useWindowScroll()
const { active } = useScrollSpy(['home', ...navIds])

const open = ref(false)
// Si se agranda la ventana con el menú abierto, se cierra solo
const isDesktop = useMediaQuery('(min-width: 768px)')
watch(isDesktop, (value) => value && (open.value = false))
</script>

<template>
  <header class="fixed inset-x-0 top-4 z-50 px-4">
    <nav
      class="glass mx-auto flex items-center justify-between rounded-full pr-2 pl-6 transition-all duration-500"
      :class="y > 24 ? 'max-w-4xl py-1.5' : 'max-w-5xl py-2.5'"
    >
      <a href="#home" class="font-display text-lg font-bold">
        AV<span class="text-lime">.</span>
      </a>

      <!-- Enlaces (escritorio) -->
      <ul class="hidden items-center gap-1 md:flex">

        <li v-for="id in navIds" :key="id">
          <a
            :href="`#${id}`"
            class="rounded-full px-4 py-2 text-sm font-medium transition duration-300"
            :class="active === id ? 'bg-lime text-ink' : 'text-fg/75 hover:bg-fg/10 hover:text-fg'"
          >
            {{ t(`nav.${id}`) }}
          </a>
        </li>
      </ul>

      <div class="flex items-center gap-2">
        <div class="hidden md:block"><LanguageSwitch /></div>
        <ThemeToggle />
        <a
          href="#contact"
          class="hidden rounded-full bg-lime px-5 py-2.5 text-sm font-bold text-ink transition duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgb(187_239_31/.5)] active:scale-95 lg:inline-block"
        >
          {{ t('nav.hire') }}
        </a>

        <!-- Hamburguesa que se convierte en X -->
        <button
          type="button"
          class="glass relative grid size-11 place-items-center rounded-full transition active:scale-90 md:hidden"
          :aria-label="open ? t('nav.closeMenu') : t('nav.menu')"
          :aria-expanded="open"
          @click="open = !open"
        >
          <span
            class="absolute h-0.5 w-5 rounded bg-fg transition-all duration-300"
            :class="open ? 'rotate-45' : '-translate-y-1.5'"

          />
          <span
            class="absolute h-0.5 w-5 rounded bg-fg transition-all duration-300"
            :class="open ? 'scale-x-0 opacity-0' : ''"
          />
          <span
            class="absolute h-0.5 w-5 rounded bg-fg transition-all duration-300"
            :class="open ? '-rotate-45' : 'translate-y-1.5'"
          />
        </button>
      </div>
    </nav>

    <MobileMenu :open="open" :active="active" @close="open = false" />
  </header>
</template>