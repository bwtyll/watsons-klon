import { vi } from 'vitest'
import { watch } from 'vue'
import { useAddressesStore } from '~/stores/addresses'
import { useAuthStore } from '~/stores/auth'
import { useCartStore } from '~/stores/cart'
import { useFavoritesStore } from '~/stores/favorites'
import { useOrdersStore } from '~/stores/orders'
import { useUiStore } from '~/stores/ui'
import { errorMessage } from '~/utils/userDataClient'
import { safeRedirect } from '~/utils/navigation'

// Nuxt'ın kendiliğinden içe aktardığı işlevleri testlerde elle tanımlar.
Object.entries({
  watch,
  errorMessage,
  safeRedirect,
  useAddressesStore,
  useAuthStore,
  useCartStore,
  useFavoritesStore,
  useOrdersStore,
  useUiStore,
}).forEach(([name, value]) => vi.stubGlobal(name, value))
