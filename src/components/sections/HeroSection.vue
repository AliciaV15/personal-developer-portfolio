<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Download } from 'lucide-vue-next'
import Hero3DStage from '@/components/hero/Hero3DStage.vue'
import { useLocale } from '@/composables/useLocale'
import { profile } from '@/data/profile'

gsap.registerPlugin(ScrollTrigger)

const { t, l } = useLocale()
const root = ref(null)
const chips = ['React', 'Next.js', 'Django', 'FastAPI', 'LangChain']
let ctx

onMounted(() => {
  // If the visitor requested "reduce motion" we don't animate the entrance
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  ctx = gsap.context(() => {
    // Entrance: badge, title lines, rest of the text and 3D cards
    gsap
      .timeline({ defaults: { ease: 'power3.out' } })
      .from('[data-badge]', { y: 20, opacity: 0, duration: 0.6 })
      .from('[data-line]', { yPercent: 115, duration: 0.9, stagger: 0.12 }, '-=0.3')
      .from('[data-fade]', { y: 24, opacity: 0, duration: 0.7, stagger: 0.1 }, '-=0.5')
      .from(
        '[data-card]',
        { y: 70, scale: 0.8, opacity: 0, duration: 1, stagger: 0.15, ease: 'back.out(1.4)' },
        '-=1.2',
      )


    // On scroll down, the hero fades out; on scroll up it fades back in
    gsap.to('[data-hero-wrap]', {
      yPercent: -8,
      opacity: 0,
      ease: 'none',
      scrollTrigger: { trigger: root.value, start: 'top top', end: 'bottom top', scrub: true },
    })
  }, root.value)

  // Recalculate positions when fonts finish loading
  document.fonts?.ready.then(() => ScrollTrigger.refresh())
})

onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <section id="home" ref="root" class="relative flex min-h-screen items-center pt-28 pb-16">
    <div
      data-hero-wrap
      class="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-8"
    >
      <!-- Text -->
      <div class="flex flex-col items-start gap-6">
        <span
          data-badge
          class="rounded-full border border-accent px-4 py-2 text-sm text-accent"
        >
          {{ profile.name }} · {{ l(profile.role) }}
        </span>


        <!-- Each line has a "mask" (overflow-hidden) so the text rises from below -->
        <h1
          class="font-display text-[clamp(2.25rem,9vw,3.75rem)] leading-[1.05] tracking-tight"
        >
          <span class="block overflow-hidden pb-2">
            <span data-line class="text-shimmer animate-shimmer block">Full-Stack</span>
          </span>
          <span class="block overflow-hidden pb-2">
            <span data-line class="text-outline block cursor-default">Developer</span>
          </span>
          <span class="block overflow-hidden pb-1">
            <span data-line class="block text-[0.5em] font-medium">
              {{ t('hero.subtitle') }} <span class="text-neon">{{ t('hero.ai') }}</span>
            </span>
          </span>
        </h1>

        <p data-fade class="max-w-lg text-lg leading-relaxed text-fg/80">
          {{ t('hero.intro') }}
        </p>

        <div data-fade class="flex flex-wrap gap-3">
          <a
            href="#projects"
            class="rounded-full bg-lime px-7 py-3.5 font-bold text-ink transition duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_14px_40px_rgb(187_239_31/.5)] active:scale-95"
          >
            {{ t('hero.viewProjects') }}
          </a>
          <a
            :href="profile.cvUrl"
            download
            class="glass inline-flex items-center gap-2 rounded-full px-7 py-3.5 transition duration-300 hover:-translate-y-1 hover:scale-105 active:scale-95"

          >
            <Download class="size-4" />
            {{ t('hero.downloadCv') }}
          </a>
        </div>

        <ul data-fade class="flex flex-wrap gap-2">
          <li v-for="chip in chips" :key="chip" class="chip cursor-default">{{ chip }}</li>
        </ul>
      </div>

      <!--3D scene-->
      <Hero3DStage />
    </div>
  </section>
</template>