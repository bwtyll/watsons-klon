/** Ekranın köşesinde kısa bildirim gösterir. */
export function useToast() {
  const ui = useUiStore()
  return {
    success: (message: string) => ui.pushToast(message, 'success'),
    error: (message: string) => ui.pushToast(message, 'error'),
    info: (message: string) => ui.pushToast(message, 'info'),
  }
}
