<script setup>
import { useClipboard } from '@vueuse/core'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-vue-next'
import { useLocale } from '@/composables/useLocale'
import { profile } from '@/data/profile'

const { t } = useLocale()
const { copy, copied } = useClipboard({ copiedDuring: 2000, legacy: true })

const link =
  'glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 transition duration-300 hover:-translate-y-1 hover:scale-105 hover:border-lime active:scale-95'
</script>

<template>
  <section id="contact" class="mx-auto max-w-6xl px-6 py-24">
    <div
      v-reveal="{ y: 60, scale: 0.97, duration: 1 }"
      class="glass relative isolate overflow-hidden rounded-[2.5rem] p-8 sm:p-14"
    >
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_90%_100%,rgb(187_239_31/.4),transparent_55%),radial-gradient(circle_at_0%_0%,rgb(239_248_255/.12),transparent_50%)]"
      />

      <div
        aria-hidden="true"
        class="pointer-events-none absolute top-1/2 right-16 hidden -translate-y-1/2 lg:block"
      >
        <div
          class="animate-float size-56 rounded-full bg-[radial-gradient(circle_at_30%_30%,#EFF8FF,#BBEF1F_45%,#0D0303_100%)] shadow-[0_30px_80px_rgb(187_239_31/.45)]"
        />
      </div>

      <span class="text-sm tracking-[0.2em] text-accent uppercase">{{ t('contact.label') }}</span>
      <h2 class="font-display mt-4 text-4xl leading-[1.05] sm:text-6xl">
        {{ t('contact.title.line1') }}<br />
        <span class="text-shimmer animate-shimmer">{{ t('contact.title.hl') }}</span>
      </h2>
      <p class="mt-6 max-w-xl text-lg leading-relaxed text-fg/80">{{ t('contact.text') }}</p>

      <div class="mt-10 flex flex-wrap items-center gap-3">
        <a
          :href="`mailto:${profile.email}`"
          class="inline-flex max-w-full items-center gap-2 rounded-full bg-lime px-7 py-3.5 font-bold break-all text-ink transition duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_14px_40px_rgb(187_239_31/.5)] active:scale-95"
        >
          <Mail class="size-4 shrink-0" />
          {{ profile.email }}
        </a>

        <button type="button" :class="link" @click="copy(profile.email)">
          <Check v-if="copied" class="size-4 text-accent" />
          <Copy v-else class="size-4" />
          <span aria-live="polite">{{ copied ? t('contact.copied') : t('contact.copy') }}</span>
        </button>

        <a :href="profile.links.linkedin" target="_blank" rel="noopener noreferrer" :class="link">
          LinkedIn <ArrowUpRight class="size-4" />
        </a>
        <a :href="profile.links.github" target="_blank" rel="noopener noreferrer" :class="link">
          GitHub <ArrowUpRight class="size-4" />
        </a>
      </div>
    </div>
  </section>
</template>