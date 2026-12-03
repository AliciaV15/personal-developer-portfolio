<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLocale } from '@/composables/useLocale'
import { stripBack, stripFront } from '@/data/stack'

gsap.registerPlugin(ScrollTrigger)

const { t } = useLocale()
const root = ref(null)

const strips = [
  {
    id: 'back',
    items: stripBack,
    box: 'top-[70px] rotate-[2.2deg] bg-neon',
    dir: '[animation-direction:reverse]',
    duration: '55s',
  },
  {
    id: 'front',
    items: stripFront,
    box: 'top-[60px] -rotate-[2.2deg] bg-lime',
    dir: '',
    duration: '45s',
  },
]

const allItems = [...stripBack, ...stripFront].join(', ')


/* ---------- Speed: scroll (acceletares) y hover (stops) ---------- */
const SLOW = 0.25 // Hover speed: 0.25 = 
let boost = 1 // Scroll speed: 1 = normal
const state = {} // by stripe: { el, target, factor }

function setHover(id, event, on) {
  if (event.pointerType && event.pointerType !== 'mouse') return 
  if (state[id]) state[id].target = on ? SLOW : 1
}

function tick() {
  boost += (1 - boost) * 0.06
  Object.values(state).forEach((s) => {
    s.factor += (s.target - s.factor) * 0.08 
    const rate = Math.max(boost * s.factor, 0.05)
    s.el.getAnimations().forEach((a) => (a.playbackRate = rate))
  })
}

let trigger
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  root.value.querySelectorAll('[data-track]').forEach((el) => {
    state[el.dataset.id] = { el, target: 1, factor: 1 }
  })

  trigger = ScrollTrigger.create({
    trigger: root.value,
    start: 'top bottom',
    end: 'bottom top',
    onUpdate: (self) => {

      // 400 = sensibility; 4 =max speed
      boost = Math.max(boost, 1 + Math.min(Math.abs(self.getVelocity()) / 400, 4))
    },
    // El ticker solo trabaja mientras la sección está en pantalla
    onToggle: (self) => (self.isActive ? gsap.ticker.add(tick) : gsap.ticker.remove(tick)),
  })
  if (trigger.isActive) gsap.ticker.add(tick)
})

onBeforeUnmount(() => {
  gsap.ticker.remove(tick)
  trigger?.kill()
})
</script>

<template>
  <section ref="root" class="relative overflow-x-clip py-16">
    <!-- Title -->
    <div v-reveal class="mx-auto max-w-6xl px-6">
      <span class="text-sm tracking-[0.2em] text-accent uppercase">{{ t('strips.label') }}</span>
      <h2 class="font-display mt-2 text-3xl leading-tight sm:text-4xl">
        {{ t('strips.title.pre') }}<span class="text-shimmer animate-shimmer">{{ t('strips.title.hl') }}</span>
      </h2>
    </div>

    <p class="sr-only">{{ allItems }}</p>

    <!-- Crossed stripes -->
    <div v-reveal="{ y: 80, duration: 1 }" class="relative mt-6 h-56" aria-hidden="true">
      <div
        v-for="strip in strips"

        :key="strip.id"
        class="absolute left-[-20%] w-[140%] overflow-hidden py-4 font-bold tracking-widest whitespace-nowrap text-ink shadow-[0_12px_40px_rgb(0_0_0/.35)]"
        :class="strip.box"
        @pointerenter="setHover(strip.id, $event, true)"
        @pointerleave="setHover(strip.id, $event, false)"
      >
        <div
          data-track
          :data-id="strip.id"
          class="animate-marquee flex w-max"
          :class="strip.dir"
          :style="{ animationDuration: strip.duration }"
        >
          <ul v-for="copy in 2" :key="copy" class="flex shrink-0 items-center">
            <li
              v-for="item in strip.items"
              :key="item"
              class="flex items-center text-xl uppercase sm:text-2xl"
            >
              {{ item }}<span class="mx-6 text-[0.7em]">✦</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>