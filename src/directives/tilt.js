const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/*
  Uso: <div class="contenedor"><article v-tilt>...</article></div>
       <article v-tilt="{ max: 6, lift: 10 }">

  El mouse se mide sobre el CONTENEDOR (que no se mueve) y la inclinación se
  aplica a la tarjeta. Así no hay parpadeo en los bordes al levantarse.
  También publica --mx y --my (posición del cursor en %) para el brillo.
  v-reveal anima el contenedor y v-tilt la tarjeta, por eso no se pisan.
*/
export const tilt = {
  mounted(el, { value }) {
    if (prefersReduced()) return

    const max = value?.max ?? 8 // max tilt degrees
    const lift = value?.lift ?? 8 // pixels to lift
    const host = el.parentElement ?? el

    const moving = 'transform .12s ease-out, box-shadow .4s, border-color .4s'
    const resting = 'transform .6s cubic-bezier(.2,.8,.2,1), box-shadow .4s, border-color .4s'
    el.style.transition = resting

    function onMove(e) {
      if (e.pointerType !== 'mouse') return // on touchscreens
      const r = host.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      el.style.setProperty('--mx', `${px * 100}%`)
      el.style.setProperty('--my', `${py * 100}%`)
      el.style.transition = moving
      el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * max * 2}deg) rotateY(${(px - 0.5) * max * 2}deg) translateY(-${lift}px)`

    }

    function onLeave() {
      el.style.transition = resting
      el.style.transform = ''
    }

    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerleave', onLeave)
    el._tilt = { host, onMove, onLeave }
  },

  unmounted(el) {
    if (!el._tilt) return
    el._tilt.host.removeEventListener('pointermove', el._tilt.onMove)
    el._tilt.host.removeEventListener('pointerleave', el._tilt.onLeave)
  },
}