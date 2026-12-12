<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const props = defineProps({
  value: { type: Number, required: true },
  suffix: { type: String, default: '' },
})

const el = ref(null)
const shown = ref(props.value)
let tween


onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const counter = { n: 0 }
  shown.value = 0
  // Sube al entrar en pantalla; si vuelves a subir por encima, regresa a 0 (como el resto de la página)
  tween = gsap.to(counter, {
    n: props.value,
    duration: 1.6,
    ease: 'power2.out',
    onUpdate: () => (shown.value = Math.round(counter.n)),
    scrollTrigger: { trigger: el.value, start: 'top 90%', toggleActions: 'play none none reverse' },
  })
})

onBeforeUnmount(() => {

  tween?.scrollTrigger?.kill()
  tween?.kill()
})
</script>

<template>
  <span ref="el" class="tabular-nums">{{ shown }}{{ suffix }}</span>
</template>