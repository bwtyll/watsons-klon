import type { UserDataService } from '~/services/userData'

/**
 * Kullanıcı verisi servisini `$userData` olarak sağlar.
 * .env içinde Firebase ayarı varsa gerçek proje, yoksa tarayıcıda çalışan demo modu kullanılır.
 */
export default defineNuxtPlugin({
  name: 'user-data',
  enforce: 'pre',
  async setup() {
    const config = useRuntimeConfig().public
    const apiKey = String(config.firebaseApiKey || '')
    const projectId = String(config.firebaseProjectId || '')

    let userData: UserDataService
    if (apiKey && projectId) {
      const { createFirebaseUserData } = await import('~/services/firebaseUserData')
      userData = createFirebaseUserData(
        {
          apiKey,
          projectId,
          authDomain: String(config.firebaseAuthDomain || ''),
          storageBucket: String(config.firebaseStorageBucket || ''),
          messagingSenderId: String(config.firebaseMessagingSenderId || ''),
          appId: String(config.firebaseAppId || ''),
        },
        String(config.firebaseUseEmulator) === 'true',
      )
    } else {
      const { createDemoUserData } = await import('~/services/demoUserData')
      userData = createDemoUserData(window.localStorage)
    }

    return { provide: { userData } }
  },
})
