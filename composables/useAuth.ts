/** Oturum bilgisi ve kimlik işlemleri. Sonuçlar { ok, message } biçimindedir. */
export function useAuth() {
  const auth = useAuthStore()
  const { user, isAuthenticated, ready } = storeToRefs(auth)

  async function logout(): Promise<void> {
    const toast = useToast()
    const result = await auth.logout()
    if (!result.ok) {
      toast.error(result.message)
      return
    }
    toast.info(result.message)
    await navigateTo('/')
  }

  return {
    user,
    isAuthenticated,
    ready,
    login: auth.login,
    register: auth.register,
    requestPasswordReset: auth.sendPasswordReset,
    updateProfile: auth.updateProfile,
    logout,
  }
}
