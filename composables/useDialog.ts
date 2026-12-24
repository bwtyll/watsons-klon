import type { Ref } from 'vue'

/**
 * Modal ve çekmecelerin ortak davranışı: Escape ile kapanır, Tab odağı pencerede tutar,
 * arkadaki sayfa kaymaz ve kapanınca odak eski yerine döner.
 */
export function useDialog(open: () => boolean, panel: Readonly<Ref<HTMLElement | null>>, close: () => void) {
  let previousFocus: HTMLElement | null = null
  let active = false

  function onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      close()
      return
    }
    if (event.key !== 'Tab' || !panel.value) return

    const focusable = [
      ...panel.value.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])',
      ),
    ]
    const first = focusable[0]
    const last = focusable.at(-1)
    if (!first || !last) return

    if (event.shiftKey && (document.activeElement === first || document.activeElement === panel.value)) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  function activate(): void {
    active = true
    previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    document.addEventListener('keydown', onKeydown)
    document.body.style.overflow = 'hidden'
    panel.value?.focus()
  }

  function deactivate(): void {
    if (!active) return
    active = false
    document.removeEventListener('keydown', onKeydown)
    document.body.style.overflow = ''
    previousFocus?.focus()
  }

  onMounted(() => {
    watch(open, (isOpen) => (isOpen ? activate() : deactivate()), { immediate: true, flush: 'post' })
  })
  onBeforeUnmount(deactivate)
}
