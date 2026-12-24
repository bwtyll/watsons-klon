/**
 * Giriş sonrası dönülecek adresi yalnız site içi yollarla sınırlar.
 * "//kotu.site" ve "/\kotu.site" tarayıcıda başka siteye gittiği için reddedilir.
 */
export function safeRedirect(target: unknown, fallback = '/account'): string {
  if (typeof target !== 'string') return fallback
  return /^\/(?![/\\])/.test(target) ? target : fallback
}
