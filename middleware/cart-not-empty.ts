/** Sepet boşken ödeme adımına girilmesini engeller. */
export default defineNuxtRouteMiddleware(() => {
  const cart = useCartStore()
  return guardWithSession(() => (cart.items.length > 0 ? null : '/cart'))
})
