<script setup>
import { onBeforeUnmount, ref, watch } from 'vue'
import { usePreferredReducedMotion } from '@vueuse/core'
import { useLocale } from '@/composables/useLocale'

const { t } = useLocale()
const reduced = usePreferredReducedMotion()

/* ---------- 3D tilt that follows the mouse ---------- */
const REST = { x: 8, y: -16 } // Idle tilt position
const rotX = ref(REST.x)
const rotY = ref(REST.y)
const active = ref(false)

function onMove(e) {
  if (reduced.value === 'reduce' || e.pointerType !== 'mouse') return
  const r = e.currentTarget.getBoundingClientRect()
  const px = (e.clientX - r.left) / r.width - 0.5 // -0.5 a 0.5
  const py = (e.clientY - r.top) / r.height - 0.5
  active.value = true
  rotY.value = -4 + px * 26 // Controls Rotation
  rotX.value = 2 - py * 18
}

function onLeave() {
  active.value = false
  rotX.value = REST.x
  rotY.value = REST.y
}

/* ---------- Agent Message ---------- */
const typed = ref('')

let timer = null

function typeText(text) {
  clearInterval(timer)
  if (reduced.value === 'reduce') {
    typed.value = text
    return
  }
  typed.value = ''
  let i = 0
  timer = setInterval(() => {
    typed.value = text.slice(0, ++i)
    if (i >= text.length) clearInterval(timer)
  }, 28)
}

// Opens again when language changes
watch(() => t('hero.agentText'), typeText, { immediate: true })
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <div
    class="relative h-[480px] w-full [perspective:1300px] sm:h-[520px]"
    aria-hidden="true"
    @pointermove="onMove"
    @pointerleave="onLeave"
  >
    <!-- Background ring -->
    <div
      class="animate-spin absolute top-12 right-0 size-[min(400px,90%)] rounded-full border-2 border-dashed border-lime/50 [animation-duration:40s]"
    />


    <!-- Scene-->
    <div
      class="absolute inset-0 [transform-style:preserve-3d]"
      :style="{
        transform: `rotateY(${rotY}deg) rotateX(${rotX}deg)`,
        transition: active
          ? 'transform 0.15s ease-out'
          : 'transform 0.8s cubic-bezier(.2,.8,.2,1)',
      }"
    >
     

      <!-- Frontend: browser window (front) -->
      <div class="absolute top-2 left-0 h-[48%] w-[76%]" style="transform: translateZ(0px)">
        <div data-card class="h-full">
          <div class="glass animate-float flex h-full flex-col gap-3 rounded-3xl p-5">
            <div class="flex gap-1.5">
              <i class="size-2.5 rounded-full bg-neon" />
              <i class="size-2.5 rounded-full bg-lime" />
              <i class="size-2.5 rounded-full bg-ice" />
            </div>
            <div class="h-16 rounded-xl bg-gradient-to-br from-lime to-ink" />
            <div class="flex flex-1 gap-2.5">
              <div class="flex-1 rounded-xl bg-fg/10" />
              <div class="flex-1 rounded-xl bg-lime/50" />
            </div>
            <span class="text-xs opacity-70">FRONTEND · React / Next.js</span>
          </div>
        </div>
      </div>


      <!-- Backend: terminal (middle) -->
      <div class="absolute top-[36%] right-0 w-[68%]" style="transform: translateZ(80px)">
        <div data-card>
          <div
            class="glass animate-float rounded-3xl p-5 font-mono text-[13px] leading-7"
            style="animation-delay: -2s"
          >
            <div class="text-accent">$ uvicorn main:app</div>
            <div>POST /api/agent <span class="text-accent">200 OK</span></div>
            <div>GET /api/projects <span class="text-accent">200 OK</span></div>
            <div class="mt-1.5 text-xs opacity-60">BACKEND · FastAPI / Django</div>
          </div>
        </div>
      </div>

      <!-- AI: writing agent -->
      <div class="absolute bottom-0 left-[6%] w-[64%]" style="transform: translateZ(150px)">
        <div data-card>
          <div
            class="glass animate-float flex flex-col gap-2 rounded-3xl border-neon! p-5 shadow-[0_24px_70px_rgb(255_0_85/.45)]!"
            style="animation-delay: -4s"
          >
            <span class="text-xs font-bold text-neon">{{ t('hero.agentLabel') }}</span>
            <!--Complete text reserves space; above is the animated text -->
            <p class="relative text-sm leading-snug">
              <span class="invisible">{{ t('hero.agentText') }}</span>
              <span class="absolute inset-0">
                {{ typed }}<i class="animate-pulse ml-0.5 inline-block h-3.5 w-0.5 bg-neon align-middle" />
              </span>
            </p>
          </div>
        </div>

      </div>

      <!-- Brilliant sphere -->
      <div class="absolute top-0 right-[6%]" style="transform: translateZ(200px)">
        <div data-card>
          <div
            class="animate-float size-24 rounded-full bg-[radial-gradient(circle_at_30%_30%,#EFF8FF,#BBEF1F_45%,#0D0303_100%)] shadow-[0_20px_50px_rgb(187_239_31/.55)]"
            style="animation-delay: -1s"
          />
        </div>
      </div>
    </div>
  </div>
</template>