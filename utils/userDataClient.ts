import type { UserDataService } from '~/services/userData'

/** Kullanıcı verisi servisi (Firebase veya demo). Yalnız tarayıcıda vardır. */
export function useUserData(): UserDataService {
  const service = useNuxtApp().$userData as UserDataService | undefined
  if (!service) throw new Error('Kullanıcı verisi servisi yalnız tarayıcıda kullanılabilir.')
  return service
}

export function errorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.name === 'UserDataError' ? error.message : fallback
}
