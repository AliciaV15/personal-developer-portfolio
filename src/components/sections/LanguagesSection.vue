<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLocale } from '@/composables/useLocale'
import { spokenLanguages } from '@/data/languages'

gsap.registerPlugin(ScrollTrigger)

const { t, l } = useLocale()
const root = ref(null)
let ctx

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  ctx = gsap.context(() => {
    gsap.utils.toArray('[data-lang]').forEach((card) => {
      gsap
        .timeline({
          scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none reverse' },
        })
        .fromTo(
          card.querySelector('[data-ring]'),
          { '--p': 0 },
          { '--p': 100, duration: 1.4, ease: 'power2.out' },
        )
        .fromTo(
          card.querySelectorAll('[data-level]'),
          { opacity: 0.15, scale: 0.7 },
          { opacity: 1, scale: 1, duration: 0.4, stagger: 0.1, ease: 'back.out(2)' },
          0.3,
        )
    })
  }, root.value)
})

onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <section id="languages" ref="root" class="mx-auto max-w-6xl px-6 py-24">
    <div v-reveal class="mb-12 flex flex-col gap-4">
      <span class="text-sm tracking-[0.2em] text-accent uppercase">{{ t('languages.label') }}</span>
      <h2 class="font-display text-3xl leading-tight sm:text-4xl">
        {{ t('languages.title.pre') }}<span class="text-shimmer animate-shimmer">{{ t('languages.title.hl') }}</span>{{ t('languages.title.post') }}
      </h2>
    </div>

    <div class="grid gap-5 md:grid-cols-2">
      <div
        v-for="(lang, i) in spokenLanguages"
        :key="lang.id"
        data-lang
        v-reveal="{ y: 60, delay: i * 0.12 }"
      >
        <article
          v-tilt="{ max: 5, lift: 8 }"
          class="glass relative flex h-full flex-col items-center gap-6 overflow-hidden rounded-3xl p-8 *:relative before:pointer-events-none before:absolute before:inset-0 before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100 sm:flex-row sm:gap-8"
          :class="
            lang.accent
              ? 'border-neon! shadow-[0_24px_70px_rgb(255_0_85/.3)]! before:bg-[radial-gradient(circle_at_var(--mx)_var(--my),rgb(255_0_85/.25),transparent_55%)]'
              : 'before:bg-[radial-gradient(circle_at_var(--mx)_var(--my),rgb(187_239_31/.22),transparent_55%)] hover:border-lime'
          "
        >
          <div
            data-ring
            aria-hidden="true"
            class="grid size-32 shrink-0 place-items-center rounded-full bg-[image:conic-gradient(from_-90deg,var(--ring)_calc(var(--p)*1%),color-mix(in_srgb,var(--fg)_12%,transparent)_0)] p-1.5 [--p:100]"
            :class="lang.accent ? '[--ring:#FF0055]' : '[--ring:var(--accent-text)]'"
          >
            <div class="grid size-full place-items-center rounded-full bg-bg">
              <span class="font-display text-3xl" :class="lang.accent ? 'text-neon' : 'text-accent'">
                {{ lang.badge }}
              </span>
            </div>
          </div>

          <div class="flex flex-col items-center gap-3 text-center sm:items-start sm:text-left">
            <h3 class="font-display text-2xl">{{ l(lang.name) }}</h3>
            <p class="text-fg/80">{{ l(lang.description) }}</p>

            <ul v-if="lang.scale" class="flex flex-wrap justify-center gap-1.5 sm:justify-start" aria-hidden="true">
              <li
                v-for="level in lang.scale"
                :key="level"
                data-level
                class="rounded-xl px-3 py-1.5 text-xs"
                :class="level === 'C2' ? 'bg-lime font-bold text-ink' : 'bg-lime/25 text-fg'"
              >
                {{ level }}
              </li>
            </ul>

            <span
              v-else-if="lang.native"
              data-level
              class="inline-block rounded-xl bg-neon px-4 py-1.5 text-xs font-bold text-ink"
            >
              {{ t('languages.native') }}
            </span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>