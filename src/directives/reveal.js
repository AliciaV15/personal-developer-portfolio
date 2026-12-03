import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Recalculate positions when fonts finish loading
document.fonts?.ready.then(() => ScrollTrigger.refresh())

const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/*
  Uso:
    v-reveal                          sube y aparece
    v-reveal="{ y: 80, delay: 0.2 }"  con opciones (y, x, scale, delay, duration, stagger, start)
    v-reveal.children                 anima los hijos en cascada
    v-reveal.left / v-reveal.right    entra desde un lado

  Al bajar, el elemento aparece. Al volver a subir por encima de su punto de
  entrada, se oculta de nuevo (reverse).
*/
export const reveal = {
  mounted(el, { value, modifiers }) {
    if (prefersReduced()) return

    const o = { x: 0, y: 40, scale: 1, delay: 0, duration: 0.8, stagger: 0.12, start: 'top 88%', ...value }
    if (modifiers.left) Object.assign(o, { x: -60, y: 0 })
    if (modifiers.right) Object.assign(o, { x: 60, y: 0 })

    const targets = modifiers.children ? Array.from(el.children) : el

    el._reveal = gsap.fromTo(
      targets,

      { opacity: 0, x: o.x, y: o.y, scale: o.scale },
      {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        delay: o.delay,
        duration: o.duration,
        stagger: modifiers.children ? o.stagger : 0,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: o.start, toggleActions: 'play none none reverse' },
      },
    )
  },

  unmounted(el) {
    el._reveal?.scrollTrigger?.kill()
    el._reveal?.kill()
  },
}