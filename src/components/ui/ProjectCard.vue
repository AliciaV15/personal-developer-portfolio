<script setup>
import { ArrowUpRight, Lock } from 'lucide-vue-next'
import { useLocale } from '@/composables/useLocale'

defineProps({
  project: { type: Object, required: true },
  index: { type: Number, default: 0 },
})
defineEmits(['open'])

const { t, l } = useLocale()
</script>

<template>
  <article
    v-tilt="{ max: 5, lift: 8 }"
    class="glass group relative isolate flex h-full min-h-60 flex-col justify-between gap-8 overflow-hidden rounded-3xl p-8 hover:border-lime"
  >
    <span
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_var(--mx,80%)_var(--my,0%),rgb(187_239_31/.25),transparent_55%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
    />

    <div>
      <div class="font-display flex items-center gap-2 text-xs tracking-wide uppercase">
        <span :class="project.category === 'ai' ? 'text-neon' : 'text-accent'">
          {{ String(index + 1).padStart(2, '0') }} · {{ t(`projects.filters.${project.category}`) }}
        </span>
        <Lock v-if="project.private" class="size-3.5 text-fg/60" :title="t('projects.privateRepo')" />
      </div>

      <h3 class="font-display mt-3 text-xl leading-snug">
        <button
          type="button"
          class="text-left after:absolute after:inset-0 after:content-['']"
          @click="$emit('open', project)"
        >
          {{ l(project.title) }}
        </button>
      </h3>
      <p class="mt-2 leading-relaxed text-fg/80">{{ l(project.summary) }}</p>
    </div>

    <div class="flex items-center justify-between gap-4 text-sm">
      <span class="text-fg/60">{{ project.stack.slice(0, 3).join(' · ') }}</span>
      <span class="inline-flex shrink-0 items-center gap-1 text-accent">
        {{ t('projects.details') }}
        <ArrowUpRight
          class="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </span>
    </div>
  </article>
</template>