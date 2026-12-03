<script setup>
import { watch } from 'vue'
import { onKeyStroke, useScrollLock } from '@vueuse/core'
import LanguageSwitch from '@/components/ui/LanguageSwitch.vue'
import { useLocale } from '@/composables/useLocale'
import { navIds } from '@/data/nav'

const props = defineProps({ open: Boolean, active: String })
const emit = defineEmits(['close'])
const { t } = useLocale()

// Bloquea el scroll de la página mientras el menú está abierto
const locked = useScrollLock(document.body)
watch(() => props.open, (value) => (locked.value = value), { immediate: true })

onKeyStroke('Escape', () => props.open && emit('close'))
</script>

<template>
  <!-- Teleport: el backdrop-filter del navbar rompería el "fixed" si quedara dentro -->
  <Teleport to="body">
    <div
      class="bg-bg/85 fixed inset-0 z-40 flex flex-col justify-center px-8 backdrop-blur-2xl transition-all duration-500 md:hidden"
      :class="open ? 'visible opacity-100' : 'invisible opacity-0'"
      :inert="!open"
      role="dialog"
      aria-modal="true"
    >
      <nav class="flex flex-col gap-3">
        <a
          v-for="(id, i) in navIds"
          :key="id"

          :href="`#${id}`"
          class="font-display text-4xl transition-all duration-500"
          :class="[
            open ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0',
            active === id ? 'text-fg underline decoration-lime decoration-4 underline-offset-8' : 'text-fg/70',
          ]"
          :style="{ transitionDelay: open ? `${150 + i * 70}ms` : '0ms' }"
          @click="emit('close')"
        >
          <span class="text-fg/50 mr-3 text-base">0{{ i + 1 }}</span>{{ t(`nav.${id}`) }}
        </a>
      </nav>

      <div
        class="mt-10 transition-all duration-500"
        :class="open ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'"
        :style="{ transitionDelay: open ? '550ms' : '0ms' }"
      >
        <LanguageSwitch />
      </div>
    </div>
  </Teleport>
</template>