import { watchEffect } from 'vue'
import { useLocale } from '@/composables/useLocale'

// Mantiene el título de la pestaña y la meta descripción en el idioma elegido
export function useDocumentMeta() {
  const { t } = useLocale()

  watchEffect(() => {
    document.title = t('meta.title')
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t('meta.description'))
  })
}