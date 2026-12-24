<script setup lang="ts">
import type { AddressInput, OrderAddress, PaymentMethod } from '~/types/user'

definePageMeta({
  layout: 'checkout',
  middleware: ['auth', 'cart-not-empty'],
})

useSeoMeta({
  title: 'Ödeme | Watsons',
  description: 'Teslimat adresi, kargo ve ödeme yöntemini seçip siparişi onaylayın.',
})

const addresses = useAddressesStore()
const orders = useOrdersStore()
const toast = useToast()
const { shippingFee } = useCart()

const step = useState<number>('checkout-step', () => 0)
step.value = 0

// 1. adım: adres
const selectedAddressId = ref('')
const addressError = ref('')
const modalOpen = ref(false)
const savingAddress = ref(false)
const selectedAddress = computed(() => addresses.items.find((address) => address.id === selectedAddressId.value))

async function loadAddresses(): Promise<void> {
  await addresses.load()
  selectedAddressId.value = addresses.defaultAddress?.id ?? ''
}
onMounted(loadAddresses)

function selectAddress(id: string): void {
  selectedAddressId.value = id
  addressError.value = ''
}

async function saveAddress(input: AddressInput): Promise<void> {
  savingAddress.value = true
  try {
    selectAddress((await addresses.save(input)).id)
    modalOpen.value = false
  } catch (error) {
    toast.error(errorMessage(error, 'Adres kaydedilemedi. Lütfen tekrar deneyin.'))
  } finally {
    savingAddress.value = false
  }
}

// 2. adım: kargo. Seçenekler teslimat zamanını belirler, ücret sepetten gelir.
const shippingOptions = [
  { value: 'Standart teslimat', detail: '2-4 iş günü içinde' },
  { value: 'Akşam teslimatı', detail: '18.00-22.00 arasında' },
]
const shippingMethod = ref('Standart teslimat')

// 3. adım: ödeme. Kart bilgisi yalnız burada doğrulanır; kaydedilmez, hiçbir yere gönderilmez.
const paymentMethod = ref<PaymentMethod>('card')
const paymentChoice = computed<string>({
  get: () => paymentMethod.value,
  set: (value) => {
    paymentMethod.value = value === 'cod' ? 'cod' : 'card'
  },
})
const card = reactive({ number: '', expiry: '', cvc: '' })
const { errors, validate } = useFormValidation(card, {
  number: [(value) => (/^\d{16}$/.test(value.replace(/\s/g, '')) ? '' : 'Kart numarası 16 haneli olmalı.')],
  expiry: [(value) => (isExpiryValid(value) ? '' : 'Geçerli bir tarih yazın (AA/YY).')],
  cvc: [(value) => (/^\d{3}$/.test(value) ? '' : 'CVC 3 haneli olmalı.')],
})
const acceptedTerms = ref(false)
const termsError = ref('')
watch(acceptedTerms, () => {
  termsError.value = ''
})

function isExpiryValid(value: string): boolean {
  const match = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(value.trim())
  if (!match) return false
  // Kart, yazan ayın son gününe kadar geçerlidir.
  return new Date(2000 + Number(match[2]), Number(match[1]), 1) > new Date()
}

const submitting = ref(false)
const failure = ref('')

async function handleSubmit(): Promise<void> {
  failure.value = ''
  if (step.value === 0) {
    addressError.value = selectedAddress.value ? '' : 'Devam etmek için bir teslimat adresi seçin.'
    if (addressError.value) return
  }
  if (step.value < 2) {
    step.value += 1
    return
  }
  const cardValid = paymentMethod.value === 'cod' || validate()
  termsError.value = acceptedTerms.value ? '' : 'Devam etmek için koşulları onaylayın.'
  if (cardValid && !termsError.value) await placeOrder()
}

async function placeOrder(): Promise<void> {
  if (submitting.value || !selectedAddress.value) return
  const { label, recipient, phone, city, district, line } = selectedAddress.value
  const address: OrderAddress = { label, recipient, phone, city, district, line }

  submitting.value = true
  try {
    const order = await orders.placeOrder({
      address,
      shippingMethod: shippingMethod.value,
      paymentMethod: paymentMethod.value,
    })
    // Geri tuşu, sepeti boşalmış ödeme sayfasına dönmesin.
    await navigateTo({ path: '/order-confirmation', query: { orderId: order.id } }, { replace: true })
  } catch (error) {
    failure.value = errorMessage(error, 'Sipariş oluşturulamadı. Lütfen tekrar deneyin.')
    submitting.value = false
  }
}
</script>

<template>
  <main class="mx-auto max-w-6xl px-4 py-8">
    <div class="mb-6 flex items-center justify-between gap-4">
      <h1 class="text-2xl font-semibold text-slate-900">Ödeme ve Teslimat</h1>
      <NuxtLink to="/cart" class="text-sm font-bold text-brand-dark hover:underline">Sepete Dön</NuxtLink>
    </div>

    <form class="grid gap-6 lg:grid-cols-3" novalidate @submit.prevent="handleSubmit">
      <section class="h-fit space-y-5 rounded-lg border border-slate-200 bg-white p-4 sm:p-6 lg:col-span-2">
        <template v-if="step === 0">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <h2 class="text-lg font-bold text-slate-900">Teslimat adresi</h2>
            <AtomsBaseButton variant="secondary" size="sm" @click="modalOpen = true">Yeni Adres Ekle</AtomsBaseButton>
          </div>
          <AtomsBaseSpinner v-if="addresses.loading" label="Adresleriniz yükleniyor" />
          <MoleculesErrorState v-else-if="addresses.error" :message="addresses.error" @retry="loadAddresses" />
          <p v-else-if="addresses.items.length === 0" class="text-sm text-slate-600">
            Kayıtlı adresiniz yok. Devam etmek için yeni adres ekleyin.
          </p>
          <div v-else class="grid gap-4 md:grid-cols-2">
            <MoleculesAddressCard
              v-for="address in addresses.items"
              :key="address.id"
              :address="address"
              selectable
              :selected="address.id === selectedAddressId"
              @select="selectAddress(address.id)"
            />
          </div>
          <p v-if="addressError" role="alert" class="text-xs font-semibold text-rose-600">{{ addressError }}</p>
        </template>

        <fieldset v-else-if="step === 1" class="space-y-3">
          <legend class="mb-3 text-lg font-bold text-slate-900">Kargo seçeneği</legend>
          <div
            v-for="option in shippingOptions"
            :key="option.value"
            class="flex items-start justify-between gap-3 rounded-md border p-4 text-sm"
            :class="shippingMethod === option.value ? 'border-brand bg-brand/5' : 'border-slate-200'"
          >
            <AtomsBaseRadio v-model="shippingMethod" name="shipping" :value="option.value">
              <span class="block font-semibold text-slate-900">{{ option.value }}</span>
              <span class="text-slate-500">{{ option.detail }}</span>
            </AtomsBaseRadio>
            <span class="whitespace-nowrap font-bold">{{ shippingFee === 0 ? 'Ücretsiz' : formatPrice(shippingFee) }}</span>
          </div>
        </fieldset>

        <template v-else>
          <fieldset>
            <legend class="mb-3 text-lg font-bold text-slate-900">Ödeme yöntemi</legend>
            <div class="flex flex-wrap gap-5">
              <AtomsBaseRadio v-model="paymentChoice" name="payment" value="card">Kredi / banka kartı</AtomsBaseRadio>
              <AtomsBaseRadio v-model="paymentChoice" name="payment" value="cod">Kapıda ödeme</AtomsBaseRadio>
            </div>
          </fieldset>

          <template v-if="paymentMethod === 'card'">
            <p class="rounded-md bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800">
              Ödeme simülasyondur. Gerçek kart bilgisi yazmayın; örnek: 4242 4242 4242 4242.
            </p>
            <MoleculesFormField
              v-model="card.number"
              label="Kart numarası"
              inputmode="numeric"
              autocomplete="off"
              maxlength="19"
              placeholder="4242 4242 4242 4242"
              required
              :error="errors.number"
            />
            <div class="grid gap-4 sm:grid-cols-2">
              <MoleculesFormField
                v-model="card.expiry"
                label="Son kullanma tarihi"
                autocomplete="off"
                maxlength="5"
                placeholder="AA/YY"
                required
                :error="errors.expiry"
              />
              <MoleculesFormField
                v-model="card.cvc"
                label="CVC"
                inputmode="numeric"
                autocomplete="off"
                maxlength="3"
                placeholder="123"
                required
                :error="errors.cvc"
              />
            </div>
          </template>

          <div>
            <AtomsBaseCheckbox v-model="acceptedTerms">
              Mesafeli satış ve ön bilgilendirme koşullarını kabul ediyorum.
            </AtomsBaseCheckbox>
            <p v-if="termsError" role="alert" class="mt-1 text-xs font-semibold text-rose-600">{{ termsError }}</p>
          </div>
        </template>

        <AtomsBaseButton v-if="step > 0" variant="ghost" size="sm" :disabled="submitting" @click="step -= 1">
          Önceki Adım
        </AtomsBaseButton>
      </section>

      <OrganismsOrderSummary show-items>
        <p v-if="failure" role="alert" class="rounded-md bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
          {{ failure }}
        </p>
        <AtomsBaseButton type="submit" block :loading="submitting">
          {{ step < 2 ? 'Devam Et' : 'Siparişi Onayla' }}
        </AtomsBaseButton>
      </OrganismsOrderSummary>
    </form>

    <OrganismsAddressFormModal
      :open="modalOpen"
      :saving="savingAddress"
      @close="modalOpen = false"
      @save="saveAddress"
    />
  </main>
</template>
