<script setup>
import { useWindowScroll } from '@vueuse/core'

const { y } = useWindowScroll()

// speed: cuánto se mueve cada orbe al hacer scroll (parallax).
// El lima domina; el rosa es solo un acento pequeño.
const orbs = [
  { pos: 'top-[-120px] right-[-120px]', size: 'size-[520px]', color: 'bg-lime', opacity: 'opacity-30 dark:opacity-40', speed: -0.1, delay: '0s' },
  { pos: 'top-[55%] left-[-160px]', size: 'size-[420px]', color: 'bg-lime', opacity: 'opacity-25 dark:opacity-35', speed: -0.18, delay: '-5s' },
  { pos: 'top-[25%] right-[6%]', size: 'size-[260px]', color: 'bg-neon', opacity: 'opacity-15 dark:opacity-30', speed: -0.26, delay: '-9s' },
  { pos: 'bottom-[-160px] left-[35%]', size: 'size-[460px]', color: 'bg-lime', opacity: 'opacity-25 dark:opacity-30', speed: -0.06, delay: '-3s' },
]
</script>

<template>
  <div class="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
    <!-- Grilla que se desvanece hacia abajo -->
    <div
      class="bg-grid absolute inset-0 mask-[radial-gradient(ellipse_at_50%_15%,#000_15%,transparent_70%)]"
    />

    <!-- Capa exterior: parallax con el scroll. Capa interior: deriva continua. -->
    <div
      v-for="(orb, i) in orbs"
      :key="i"
      class="absolute"
      :class="orb.pos"
      :style="{ transform: `translate3d(0, ${y * orb.speed}px, 0)` }"
    >
      <div
        class="animate-drift rounded-full blur-[120px]"

        :class="[orb.size, orb.color, orb.opacity]"
        :style="{ animationDelay: orb.delay }"
      />
    </div>
  </div>
</template>