<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import gsap from 'gsap'

const glow = ref(null)
const ring = ref(null)
let cleanup = () => {}

onMounted(() => {
  // Solo escritorio con mouse, y respetando "reducir movimiento"
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!fine || reduced) return

  gsap.set([glow.value, ring.value], { xPercent: -50, yPercent: -50 })
  // El brillo se mueve con retraso (suave); el aro casi al instante

  const glowX = gsap.quickTo(glow.value, 'x', { duration: 0.2, ease: 'power3.out' })
  const glowY = gsap.quickTo(glow.value, 'y', { duration: 0.2, ease: 'power3.out' })
  const ringX = gsap.quickTo(ring.value, 'x', { duration: 0.15, ease: 'power3.out' })
  const ringY = gsap.quickTo(ring.value, 'y', { duration: 0.15, ease: 'power3.out' })

  let visible = false
  let overInteractive = false

  function onMove(e) {
    if (e.pointerType !== 'mouse') return
    if (!visible) {
      // La primera vez aparece directo en el mouse, sin volar desde la esquina
      gsap.set([glow.value, ring.value], { x: e.clientX, y: e.clientY })
      gsap.to([glow.value, ring.value], { opacity: 1, duration: 0.4 })
      visible = true
    }

    glowX(e.clientX)
    glowY(e.clientY)
    ringX(e.clientX)
    ringY(e.clientY)

    const hit = !!e.target.closest?.('a, button, [role="button"], input, textarea, select, summary')
    if (hit !== overInteractive) {
      overInteractive = hit
      gsap.to(ring.value, { scale: hit ? 2.2 : 1, duration: 0.3, ease: 'power3.out' })
    }
  }

  function onLeave() {
    visible = false
    gsap.to([glow.value, ring.value], { opacity: 0, duration: 0.3 })
  }


  window.addEventListener('pointermove', onMove)
  document.documentElement.addEventListener('pointerleave', onLeave)
  cleanup = () => {
    window.removeEventListener('pointermove', onMove)
    document.documentElement.removeEventListener('pointerleave', onLeave)
  }
})

onBeforeUnmount(() => cleanup())
</script>

<template>
  <!-- Brillo: queda detrás del contenido, así el vidrio de las tarjetas lo desenfoca -->
  <div
    ref="glow"

    aria-hidden="true"
    class="pointer-events-none fixed top-0 left-0 -z-10 size-64 rounded-full bg-[radial-gradient(circle,rgb(77_107_0/.14),transparent_65%)] opacity-0 dark:bg-[radial-gradient(circle,rgb(187_239_31/.2),transparent_65%)]"
  />
  
</template>