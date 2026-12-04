<script setup>
import { useLocale } from '@/composables/useLocale'
import { pillars } from '@/data/stack'

const { t, l } = useLocale()

const numberColor = { frontend: 'text-accent', backend: 'text-fg', ai: 'text-neon' }
</script>

<template>
  <section id="stack" class="mx-auto max-w-6xl px-6 py-24">
    <div v-reveal class="mb-12 flex flex-col gap-4">
      <span class="text-sm tracking-[0.2em] text-accent uppercase">{{ t('stack.label') }}</span>
      <h2 class="font-display text-3xl leading-tight sm:text-4xl">
        {{ t('stack.title.pre') }}<span class="text-outline">{{ t('stack.title.hl') }}</span>{{ t('stack.title.post') }}
      </h2>
    </div>

    <div v-reveal.children="{ y: 60 }" class="grid gap-5 md:grid-cols-3">
      <div v-for="pillar in pillars" :key="pillar.id">
        <article
          v-tilt
          class="glass relative flex h-full flex-col gap-4 overflow-hidden rounded-3xl p-8 *:relative before:pointer-events-none before:absolute before:inset-0 before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100"
          :class="
            pillar.accent
              ? 'border-neon! shadow-[0_24px_70px_rgb(255_0_85/.3)]! before:bg-[radial-gradient(circle_at_var(--mx)_var(--my),rgb(255_0_85/.25),transparent_55%)]'
              : 'before:bg-[radial-gradient(circle_at_var(--mx)_var(--my),rgb(187_239_31/.22),transparent_55%)] hover:border-lime'
          "
        >
          <span class="font-display text-5xl" :class="numberColor[pillar.id]">{{ pillar.number }}</span>

          <h3 class="font-display text-xl">{{ l(pillar.title) }}</h3>
          <p class="leading-relaxed text-fg/80">{{ l(pillar.description) }}</p>
          <ul class="mt-auto flex flex-wrap gap-2 pt-2">
            <li v-for="item in pillar.items" :key="item" class="chip cursor-default">{{ item }}</li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>