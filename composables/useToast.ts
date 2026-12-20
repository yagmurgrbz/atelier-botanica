import { storeToRefs } from 'pinia'
import { useUiStore, type ToastType } from '~/stores/ui'

export function useToast() {
  const uiStore = useUiStore()
  const { toasts } = storeToRefs(uiStore)

  function showToast(text: string, type: ToastType = 'success', durationMs = 3500): string {
    return uiStore.addToast(text, type, durationMs)
  }

  return {
    toasts,
    showToast,
    removeToast: uiStore.removeToast
  }
}
