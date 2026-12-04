<script setup>
import { useLocale } from '@/composables/useLocale'
import { experience } from '@/data/experience'

const { t, l } = useLocale()
</script>

<template>
  <section id="about" class="mx-auto max-w-6xl px-6 py-24">
    <div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
      <div v-reveal.left class="flex flex-col gap-5">
        <span class="text-sm tracking-[0.2em] text-accent uppercase">{{ t('about.label') }}</span>
        <h2 class="font-display text-3xl leading-tight sm:text-4xl">
          {{ t('about.title.pre') }}<span class="text-shimmer animate-shimmer">{{ t('about.title.hl') }}</span>{{ t('about.title.post') }}
        </h2>
        <p class="text-lg leading-relaxed text-fg/80">{{ t('about.text') }}</p>
        <ul class="flex flex-wrap gap-2">
          <li v-for="chip in t('about.chips')" :key="chip" class="chip cursor-default">
            {{ chip }}
          </li>
        </ul>
      </div>

      <div v-reveal.right>
        <article
          v-tilt="{ max: 5, lift: 8 }"
          class="glass relative overflow-hidden rounded-3xl p-8 *:relative before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_var(--mx)_var(--my),rgb(187_239_31/.22),transparent_55%)] before:opacity-0 before:transition-opacity before:duration-300 hover:border-lime hover:before:opacity-100"
        >
          <h3 class="font-display mb-8 text-lg">{{ t('about.experience') }}</h3>


          <ol class="relative flex flex-col gap-8 border-l border-fg/20 pl-8">
            <li v-for="(job, i) in experience" :key="job.id" class="relative">
              <span
                class="absolute top-1.5 -left-[2.4rem] size-3 rounded-full ring-4 ring-bg"
                :class="i === 0 ? 'bg-lime' : 'bg-fg/60'"
              />
              <span class="text-sm" :class="i === 0 ? 'text-accent' : 'text-fg/60'">
                {{ l(job.period) }}
              </span>
              <div class="font-display mt-1 text-lg leading-snug">{{ l(job.role) }}</div>
              <div class="mt-1 text-fg/70">{{ job.company }} · {{ l(job.place) }}</div>
            </li>
          </ol>
        </article>
      </div>
    </div>
  </section>
</template>