<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useMediaQuery, usePreferredReducedMotion } from '@vueuse/core'
import { useLocale } from '@/composables/useLocale'

const { t } = useLocale()
const reduced = usePreferredReducedMotion()

/* ---------- Inclinación 3D que sigue al mouse ---------- */
// En pantallas pequeñas la escena casi no gira, para que nada se salga del ancho
const isWide = useMediaQuery('(min-width: 640px)')
const rest = computed(() => (isWide.value ? { x: 8, y: -16 } : { x: 3, y: -6 }))

const rotX = ref(rest.value.x)
const rotY = ref(rest.value.y)
const active = ref(false)

watch(rest, (r) => {
  if (!active.value) {
    rotX.value = r.x
    rotY.value = r.y
  }
})

function onMove(e) {
  if (reduced.value === 'reduce' || e.pointerType !== 'mouse') return
  const r = e.currentTarget.getBoundingClientRect()
  const px = (e.clientX - r.left) / r.width - 0.5 // -0.5 a 0.5
  const py = (e.clientY - r.top) / r.height - 0.5
  active.value = true
  rotY.value = -4 + px * 26 // sube o baja estos números para más o menos giro
  rotX.value = 2 - py * 18
}

function onLeave() {
  active.value = false
  rotX.value = rest.value.x
  rotY.value = rest.value.y
}

/* ---------- Mensaje del agente que se "escribe" solo ---------- */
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

// Se vuelve a escribir cada vez que cambia el idioma
watch(() => t('hero.agentText'), typeText, { immediate: true })
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <div
    class="relative h-[460px] w-full [perspective:1300px] sm:h-[520px]"
    aria-hidden="true"
    @pointermove="onMove"
    @pointerleave="onLeave"
  >
    <!-- Anillo giratorio de fondo (aspect-square: siempre es un círculo) -->
    <div
      class="animate-spin absolute top-12 right-0 aspect-square w-[min(400px,88%)] rounded-full border-2 border-dashed border-lime/50 [animation-duration:40s]"
    />

    <!-- Escena: se inclina en 3D -->
    <div
      class="absolute inset-0 [transform-style:preserve-3d]"
      :style="{
        transform: `rotateY(${rotY}deg) rotateX(${rotX}deg)`,
        transition: active
          ? 'transform 0.15s ease-out'
          : 'transform 0.8s cubic-bezier(.2,.8,.2,1)',
      }"
    >
      <!-- La profundidad (--z) es pequeña en móvil y grande desde sm: -->

      <!-- Frontend: ventana de navegador (al fondo) -->
      <div
        class="absolute top-0 left-0 h-[44%] w-[82%] [--z:0px] [transform:translateZ(var(--z))] sm:top-2 sm:h-[48%] sm:w-[76%]"
      >
        <div data-card class="h-full">
          <div class="glass animate-float flex h-full flex-col gap-3 rounded-3xl p-4 sm:p-5">
            <div class="flex gap-1.5">
              <i class="size-2.5 rounded-full bg-neon" />
              <i class="size-2.5 rounded-full bg-lime" />
              <i class="size-2.5 rounded-full bg-ice" />
            </div>
            <div class="h-12 rounded-xl bg-gradient-to-br from-lime to-ink sm:h-16" />
            <div class="flex flex-1 gap-2.5">
              <div class="flex-1 rounded-xl bg-fg/10" />
              <div class="flex-1 rounded-xl bg-lime/50" />
            </div>
            <span class="text-[11px] whitespace-nowrap opacity-70 sm:text-xs">
              FRONTEND · React / Next.js
            </span>
          </div>
        </div>
      </div>

      <!-- Backend: terminal (al medio) -->
      <div
        class="absolute top-[40%] right-0 w-[74%] [--z:30px] [transform:translateZ(var(--z))] sm:top-[36%] sm:w-[68%] sm:[--z:80px]"
      >
        <div data-card>
          <div
            class="glass animate-float rounded-3xl p-4 font-mono text-[11px] leading-6 whitespace-nowrap sm:p-5 sm:text-[13px] sm:leading-7"
            style="animation-delay: -2s"
          >
            <div class="text-accent">$ uvicorn main:app</div>
            <div>POST /api/agent <span class="text-accent">200 OK</span></div>
            <div>GET /api/projects <span class="text-accent">200 OK</span></div>
            <div class="mt-1.5 text-[10px] opacity-60 sm:text-xs">BACKEND · FastAPI / Django</div>
          </div>
        </div>
      </div>

      <!-- IA: agente que escribe (al frente) -->
      <div
        class="absolute bottom-0 left-0 w-[80%] [--z:50px] [transform:translateZ(var(--z))] sm:left-[6%] sm:w-[64%] sm:[--z:150px]"
      >
        <div data-card>
          <div
            class="glass animate-float flex flex-col gap-2 rounded-3xl border-neon! p-4 shadow-[0_24px_70px_rgb(255_0_85/.45)]! sm:p-5"
            style="animation-delay: -4s"
          >
            <span class="text-xs font-bold text-neon">{{ t('hero.agentLabel') }}</span>
            <!-- El texto completo (invisible) reserva el espacio; encima se escribe el texto animado -->
            <p class="relative text-sm leading-snug">
              <span class="invisible">{{ t('hero.agentText') }}</span>
              <span class="absolute inset-0">
                {{ typed }}<i class="animate-pulse ml-0.5 inline-block h-3.5 w-0.5 bg-neon align-middle" />
              </span>
            </p>
          </div>
        </div>
      </div>

      <!-- Esfera brillante (lo más cercano a la cámara) -->
      <div
        class="absolute top-0 right-[4%] [--z:70px] [transform:translateZ(var(--z))] sm:right-[10%] sm:[--z:160px]"
      >
        <div data-card>
          <div
            class="animate-float size-16 rounded-full bg-[radial-gradient(circle_at_30%_30%,#EFF8FF,#BBEF1F_45%,#0D0303_100%)] shadow-[0_20px_50px_rgb(187_239_31/.55)] sm:size-24"
            style="animation-delay: -1s"
          />
        </div>
      </div>
    </div>
  </div>
</template>