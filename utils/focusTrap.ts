import { nextTick, onBeforeUnmount, watch, type Ref } from 'vue'

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])'
].join(', ')

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => el.offsetParent !== null || el === document.activeElement
  )
}

export function useFocusTrap(
  containerRef: Ref<HTMLElement | null>,
  isOpen: Ref<boolean>,
  onEscape?: () => void
): void {
  let previousActiveElement: HTMLElement | null = null

  function handleKeydown(event: KeyboardEvent): void {
    if (!isOpen.value) return

    if (event.key === 'Escape') {
      onEscape?.()
      return
    }

    if (event.key !== 'Tab') return
    const container = containerRef.value
    if (!container) return

    const focusables = getFocusableElements(container)
    if (focusables.length === 0) {
      event.preventDefault()
      return
    }

    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    if (!first || !last) return

    if (event.shiftKey) {
      if (document.activeElement === first || !container.contains(document.activeElement)) {
        event.preventDefault()
        last.focus()
      }
    } else if (document.activeElement === last || !container.contains(document.activeElement)) {
      event.preventDefault()
      first.focus()
    }
  }

  watch(
    isOpen,
    async (open) => {
      if (!import.meta.client) return
      if (open) {
        previousActiveElement =
          document.activeElement instanceof HTMLElement ? document.activeElement : null
        window.addEventListener('keydown', handleKeydown)
        await nextTick()
        const container = containerRef.value
        if (container) {
          const focusables = getFocusableElements(container)
          if (focusables[0]) {
            focusables[0].focus()
          } else {
            container.focus()
          }
        }
      } else {
        window.removeEventListener('keydown', handleKeydown)
        if (previousActiveElement && document.contains(previousActiveElement)) {
          previousActiveElement.focus()
        }
        previousActiveElement = null
      }
    },
    { immediate: true }
  )

  onBeforeUnmount(() => {
    if (!import.meta.client) return
    window.removeEventListener('keydown', handleKeydown)
  })
}
