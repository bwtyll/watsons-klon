/** Giriş şart: misafiri, dönüş adresiyle birlikte giriş sayfasına gönderir. */
export default defineNuxtRouteMiddleware((to) => {
  const auth = useAuthStore()
  return guardWithSession(() =>
    auth.isAuthenticated ? null : { path: '/login', query: { redirect: to.fullPath } },
  )
})
