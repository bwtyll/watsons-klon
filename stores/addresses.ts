import { defineStore } from 'pinia'
import type { Address, AddressInput } from '~/types/user'

function currentUserId(): string {
  const { user } = useAuthStore()
  if (!user) throw new Error('Adresler için giriş yapılmalıdır.')
  return user.id
}

function toInput(address: Address): AddressInput {
  const { id: _id, userId: _userId, ...input } = address
  return input
}

export const useAddressesStore = defineStore('addresses', {
  state: () => ({
    items: [] as Address[],
    loading: false,
    error: '',
  }),

  getters: {
    defaultAddress(state): Address | undefined {
      return state.items.find((address) => address.isDefault) ?? state.items[0]
    },
  },

  actions: {
    async load(): Promise<void> {
      const service = useUserData()
      this.loading = true
      this.error = ''
      try {
        this.items = await service.listAddresses(currentUserId())
      } catch (error) {
        this.error = errorMessage(error, 'Adresleriniz yüklenemedi.')
      } finally {
        this.loading = false
      }
    },

    /**
     * id verilirse adresi günceller, verilmezse yeni adres ekler. Tek bir varsayılan adres
     * kalmasını servis sağlar; bu yüzden her değişiklikten sonra liste yeniden okunur.
     */
    async save(input: AddressInput, id?: string): Promise<Address> {
      const service = useUserData()
      const userId = currentUserId()
      const saved = id
        ? await service.updateAddress(userId, id, input)
        : await service.addAddress(userId, input)
      this.items = await service.listAddresses(userId)
      return saved
    },

    async setDefault(id: string): Promise<void> {
      const target = this.items.find((address) => address.id === id)
      if (target) await this.save({ ...toInput(target), isDefault: true }, id)
    },

    async remove(id: string): Promise<void> {
      const service = useUserData()
      const userId = currentUserId()
      await service.removeAddress(userId, id)
      this.items = await service.listAddresses(userId)
    },

    reset(): void {
      this.items = []
      this.error = ''
    },
  },
})
