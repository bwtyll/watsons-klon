/** Yalnız misafir: giriş yapmış kullanıcıyı giriş ve kayıt sayfalarından uzaklaştırır. */
export default defineNuxtRouteMiddleware((to) => {
  const auth = useAuthStore()
  return guardWithSession(() => (auth.isAuthenticated ? safeRedirect(to.query.redirect) : null))
})
