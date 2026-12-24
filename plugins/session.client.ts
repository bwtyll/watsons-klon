/**
 * Tarayıcıdaki oturumu başlatır: misafir sepetini ve favorileri okur, kullanıcı girip
 * çıktıkça bunları hesaba bağlar veya ayırır. $userData'yı veren firebase.client.ts,
 * enforce: 'pre' sayesinde bu eklentiden önce hazır olur.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const auth = useAuthStore()
  const cart = useCartStore()
  const favorites = useFavoritesStore()
  const addresses = useAddressesStore()
  const orders = useOrdersStore()

  function start(): void {
    cart.hydrate()
    favorites.hydrate()

    watch(
      () => auth.user?.id,
      (userId, previousId) => {
        nuxtApp.runWithContext(() => {
          if (previousId) {
            cart.detachUser()
            favorites.detachUser()
            addresses.reset()
            orders.reset()
          }
          if (userId) {
            void cart.attachUser(userId)
            void favorites.attachUser(userId)
          }
        })
      },
      { flush: 'sync' },
    )

    useUserData().auth.onChange((user) => auth.setUser(user))
  }

  // Sunucuda üretilen HTML kullanıcıyı bilmez. Store'lar hidrasyondan önce dolarsa
  // sepet sayısı gibi alanlar HTML ile uyuşmaz; bu yüzden sayfa oturana kadar beklenir.
  if (nuxtApp.isHydrating && nuxtApp.payload.serverRendered) {
    nuxtApp.hooks.hookOnce('app:suspense:resolve', () => nuxtApp.runWithContext(start))
  } else {
    start()
  }
})
