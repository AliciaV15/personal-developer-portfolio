import { onBeforeUnmount, onMounted, ref } from 'vue'

export function useScrollSpy(ids) {
  const active = ref(null)
  let observer

  onMounted(() => {
    // Una franja delgada en el centro de la pantalla decide la sección activa
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) active.value = entry.target.id
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
  })

  onBeforeUnmount(() => observer?.disconnect())

  return { active }
}