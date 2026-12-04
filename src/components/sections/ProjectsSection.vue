<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Lock } from 'lucide-vue-next'
import ProjectCard from '@/components/ui/ProjectCard.vue'
import ProjectModal from '@/components/ui/ProjectModal.vue'
import { useLocale } from '@/composables/useLocale'
import { featuredProjects, otherProjects } from '@/data/projects'

const { t, l } = useLocale()

/* ---------- Filters ---------- */
const filters = ['all', 'fullstack', 'ai']
const filter = ref('all')
const matches = (p) => filter.value === 'all' || p.category === filter.value

const featured = computed(() => featuredProjects.filter(matches))
const more = computed(() => otherProjects.filter(matches))

watch(filter, () => nextTick(() => ScrollTrigger.refresh()))

/* ---------- Modal ---------- */
const selected = ref(null)
const isOpen = ref(false)

function openProject(project) {
  selected.value = project
  isOpen.value = true
}
</script>

<template>
  <section id="projects" class="mx-auto max-w-6xl px-6 py-24">
    <div
      v-reveal
      class="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
    >
      <div class="flex flex-col gap-4">
        <span class="text-sm tracking-[0.2em] text-accent uppercase">{{ t('projects.label') }}</span>
        <h2 class="font-display text-3xl leading-tight sm:text-4xl">
          {{ t('projects.title.pre') }}<span class="text-shimmer animate-shimmer">{{ t('projects.title.hl') }}</span>
        </h2>
      </div>

      <div role="group" :aria-label="t('projects.filter')" class="flex flex-wrap gap-2">
        <button
          v-for="f in filters"
          :key="f"
          type="button"
          class="rounded-full border px-5 py-2.5 text-sm font-medium transition duration-300 active:scale-95"
          :class="
            filter === f
              ? 'border-lime bg-lime text-ink shadow-[0_0_24px_rgb(187_239_31/.4)]'
              : 'border-fg/20 text-fg/80 hover:-translate-y-0.5 hover:border-lime'
          "
          :aria-pressed="filter === f"
          @click="filter = f"
        >
          {{ t(`projects.filters.${f}`) }}
        </button>
      </div>
    </div>


    <div class="grid gap-5 md:grid-cols-2">
      <div
        v-for="(project, i) in featured"
        :key="project.id"
        v-reveal="{ y: 60, delay: (i % 2) * 0.12 }"
      >
        <ProjectCard :project="project" :index="i" @open="openProject" />
      </div>
    </div>

    <!-- More Projects -->
    <div v-if="more.length" class="mt-12 flex flex-wrap items-center gap-3">
      <span class="mr-2 text-sm text-fg/70">{{ t('projects.more') }}</span>
      <ul class="contents">
        <li v-for="(project, i) in more" :key="project.id" v-reveal="{ y: 20, delay: i * 0.06 }">
          <button type="button" class="chip cursor-pointer" @click="openProject(project)">
            <span class="inline-flex items-center gap-2">
              {{ l(project.title) }}
              <span class="text-xs opacity-60">· {{ t(`projects.filters.${project.category}`) }}</span>
              <Lock v-if="project.private" class="size-3 opacity-70" />
            </span>
          </button>
        </li>
      </ul>
    </div>

    <ProjectModal :project="selected" :open="isOpen" @close="isOpen = false" />
  </section>
</template>