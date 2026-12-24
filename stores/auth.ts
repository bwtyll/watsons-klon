import { defineStore } from 'pinia'
import type { RegisterInput } from '~/services/userData'
import type { ActionResult } from '~/types/cart'
import type { User, UserProfileUpdate } from '~/types/user'

export interface LoginPayload {
  email: string
  password: string
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as User | null,
    /** İlk oturum bilgisi geldi mi? Gelmeden "giriş yapılmamış" denemez. */
    ready: false,
  }),

  getters: {
    isAuthenticated(state): boolean {
      return state.user !== null
    },
  },

  actions: {
    setUser(user: User | null): void {
      this.user = user
      this.ready = true
    },

    waitUntilReady(): Promise<void> {
      if (this.ready) return Promise.resolve()
      return new Promise((resolve) => {
        const stop = watch(
          () => this.ready,
          () => {
            stop()
            resolve()
          },
          { flush: 'sync' },
        )
      })
    },

    async login(payload: LoginPayload): Promise<ActionResult> {
      const { auth } = useUserData()
      try {
        this.setUser(await auth.login(payload.email.trim().toLowerCase(), payload.password))
        return { ok: true, message: 'Giriş başarılı.' }
      } catch (error) {
        return { ok: false, message: errorMessage(error, 'Giriş yapılamadı. Lütfen tekrar deneyin.') }
      }
    },

    async register(input: RegisterInput): Promise<ActionResult> {
      const { auth } = useUserData()
      try {
        this.setUser(await auth.register({ ...input, email: input.email.trim().toLowerCase() }))
        return { ok: true, message: 'Üyeliğiniz oluşturuldu.' }
      } catch (error) {
        return { ok: false, message: errorMessage(error, 'Kayıt tamamlanamadı. Lütfen tekrar deneyin.') }
      }
    },

    async sendPasswordReset(email: string): Promise<ActionResult> {
      const { auth } = useUserData()
      try {
        await auth.sendPasswordReset(email.trim().toLowerCase())
        return { ok: true, message: 'Şifre sıfırlama bağlantısı gönderildi.' }
      } catch (error) {
        return { ok: false, message: errorMessage(error, 'Bağlantı gönderilemedi. Lütfen tekrar deneyin.') }
      }
    },

    async updateProfile(update: UserProfileUpdate): Promise<ActionResult> {
      if (!this.user) return { ok: false, message: 'Önce giriş yapmalısınız.' }
      const { auth } = useUserData()
      try {
        this.user = await auth.updateProfile(this.user.id, update)
        return { ok: true, message: 'Profiliniz güncellendi.' }
      } catch (error) {
        return { ok: false, message: errorMessage(error, 'Profil güncellenemedi.') }
      }
    },

    async logout(): Promise<ActionResult> {
      const { auth } = useUserData()
      try {
        await auth.logout()
        this.setUser(null)
        return { ok: true, message: 'Çıkış yapıldı.' }
      } catch (error) {
        return { ok: false, message: errorMessage(error, 'Çıkış yapılamadı.') }
      }
    },
  },
})
