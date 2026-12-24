import type { RouteLocationRaw } from 'vue-router'

/**
 * Oturuma bağlı route kontrolünü doğru anda çalıştırır. `check` yönlendirilecek adresi,
 * geçişe izin varsa null döndürür. Oturum yalnız tarayıcıda bilinir; sunucuda üretilmiş
 * bir sayfa ilk açılışta oturduktan sonra kontrol edilir.
 */
export async function guardWithSession(check: () => RouteLocationRaw | null) {
  if (import.meta.server) return

  const nuxtApp = useNuxtApp()
  const auth = useAuthStore()
  const cart = useCartStore()

  async function resolveTarget(): Promise<RouteLocationRaw | null> {
    await auth.waitUntilReady()
    await cart.waitUntilReady()
    return check()
  }

  if (nuxtApp.isHydrating && nuxtApp.payload.serverRendered) {
    nuxtApp.hooks.hookOnce('app:suspense:resolve', async () => {
      const target = await resolveTarget()
      if (target) await nuxtApp.runWithContext(() => navigateTo(target))
    })
    return
  }

  const target = await resolveTarget()
  if (target) return nuxtApp.runWithContext(() => navigateTo(target))
}
