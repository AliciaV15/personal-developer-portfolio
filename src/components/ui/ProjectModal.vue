<script setup>
import { nextTick, ref, watch } from 'vue'
import { onKeyStroke, useScrollLock } from '@vueuse/core'
import { ExternalLink, GitBranch, Lock, X } from 'lucide-vue-next'
import { useLocale } from '@/composables/useLocale'

const props = defineProps({ project: Object, open: Boolean })
const emit = defineEmits(['close'])
const { t, l } = useLocale()

const closeBtn = ref(null)
const locked = useScrollLock(document.body)
let opener = null

watch(
  () => props.open,
  async (isOpen) => {
    locked.value = isOpen
    const app = document.getElementById('app')
    if (isOpen) {
      opener = document.activeElement
      
      app?.setAttribute('inert', '')
      await nextTick()
      requestAnimationFrame(() => closeBtn.value?.focus())
    } else {
      app?.removeAttribute('inert')
      opener?.focus?.() 
    }
  },
)

onKeyStroke('Escape', () => props.open && emit('close'))
</script>

<template>
  <Teleport to="body">
    <div
      class="fixed inset-0 z-[60] flex items-center justify-center p-4 transition-all duration-500"
      :class="open ? 'visible' : 'invisible'"
      :inert="!open"
    >
      <div
        class="absolute inset-0 bg-ink/70 backdrop-blur-sm transition-opacity duration-500"
        :class="open ? 'opacity-100' : 'opacity-0'"
        aria-hidden="true"
        @click="emit('close')"
      />

      <div
        v-if="project"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        class="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-lime/30 bg-bg p-8 shadow-[0_30px_100px_rgb(0_0_0/.6)] transition-all duration-500 ease-[cubic-bezier(.2,.8,.2,1)] sm:p-10"
        :class="open ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-10 scale-95 opacity-0'"
      >
        <div
          aria-hidden="true"
          class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgb(187_239_31/.2),transparent_55%)]"
        />

        <button
          ref="closeBtn"
          type="button"
          class="glass absolute top-4 right-4 grid size-10 place-items-center rounded-full transition duration-300 hover:rotate-90 hover:scale-110 active:scale-90"
          :aria-label="t('projects.close')"
          @click="emit('close')"
        >
          <X class="size-5" />
        </button>

        <div class="relative">
          <span
            class="font-display text-xs tracking-wide uppercase"
            :class="project.category === 'ai' ? 'text-neon' : 'text-accent'"
          >
            {{ t(`projects.filters.${project.category}`) }}
          </span>
          <h3 id="project-modal-title" class="font-display mt-3 pr-12 text-2xl leading-tight sm:text-3xl">
            {{ l(project.title) }}
          </h3>
          <p class="mt-4 text-lg leading-relaxed text-fg/80">{{ l(project.description) }}</p>

          <template v-if="project.highlights.length">
            <h4 class="font-display mt-8 mb-3 text-sm tracking-wide text-accent uppercase">
              {{ t('projects.highlights') }}
            </h4>
            <ul class="space-y-3">
              <li v-for="(item, i) in project.highlights" :key="i" class="flex gap-3 leading-relaxed">
                <span class="mt-2.5 size-1.5 shrink-0 rounded-full bg-lime" />
                <span>{{ l(item) }}</span>
              </li>
            </ul>
          </template>

          <h4 class="font-display mt-8 mb-3 text-sm tracking-wide text-accent uppercase">
            {{ t('projects.stack') }}
          </h4>
          <ul class="flex flex-wrap gap-2">
            <li v-for="item in project.stack" :key="item" class="chip cursor-default">{{ item }}</li>
          </ul>

          <div class="mt-8 flex flex-wrap items-center gap-3">
            <a
              v-if="project.repoUrl"
              :href="project.repoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 font-bold text-ink transition duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_14px_40px_rgb(187_239_31/.5)] active:scale-95"
            >
              <GitBranch class="size-4" />
              {{ t('projects.viewRepo') }}
            </a>
            <a
              v-if="project.demoUrl"
              :href="project.demoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="glass inline-flex items-center gap-2 rounded-full px-6 py-3 transition duration-300 hover:-translate-y-1 hover:scale-105 active:scale-95"
            >
              <ExternalLink class="size-4" />
              {{ t('projects.demo') }}
            </a>
            <p
              v-if="project.private"
              class="inline-flex items-center gap-2 rounded-full border border-fg/20 px-5 py-3 text-sm text-fg/80"
            >
              <Lock class="size-4" />
              {{ t('projects.privateNote') }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>