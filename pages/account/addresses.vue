<script setup lang="ts">
import type { Address, AddressInput } from '~/types/user'

definePageMeta({
  layout: 'account',
  middleware: 'auth',
})

useSeoMeta({
  title: 'Adreslerim | Watsons',
  description: 'Kayıtlı teslimat adreslerini yönetin ve yeni adres ekleyin.',
})

const addresses = useAddressesStore()
const toast = useToast()

const modalOpen = ref(false)
const editing = ref<Address | null>(null)
const saving = ref(false)

onMounted(() => addresses.load())

function openModal(address: Address | null): void {
  editing.value = address
  modalOpen.value = true
}

/** Servis işlemini çalıştırır, sonucu bildirimle gösterir; başarılıysa true döndürür. */
async function run(action: () => Promise<unknown>, success: string): Promise<boolean> {
  try {
    await action()
    toast.success(success)
    return true
  } catch (error) {
    toast.error(errorMessage(error, 'İşlem tamamlanamadı. Lütfen tekrar deneyin.'))
    return false
  }
}

async function save(input: AddressInput): Promise<void> {
  saving.value = true
  const saved = await run(() => addresses.save(input, editing.value?.id), 'Adresiniz kaydedildi.')
  saving.value = false
  if (saved) modalOpen.value = false
}
</script>

<template>
  <section class="space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <h1 class="text-2xl font-semibold text-slate-900">Adreslerim</h1>
      <AtomsBaseButton @click="openModal(null)">
        <AtomsBaseIcon name="plus" class="!h-4 !w-4" />
        Yeni Adres Ekle
      </AtomsBaseButton>
    </div>

    <AtomsBaseSpinner v-if="addresses.loading" label="Adresleriniz yükleniyor" />
    <MoleculesErrorState v-else-if="addresses.error" :message="addresses.error" @retry="addresses.load()" />
    <MoleculesEmptyState
      v-else-if="addresses.items.length === 0"
      icon="pin"
      title="Kayıtlı adresiniz yok"
      description="Adres ekleyerek siparişlerinizi daha hızlı tamamlayabilirsiniz."
    />
    <div v-else class="grid gap-4 md:grid-cols-2">
      <MoleculesAddressCard
        v-for="address in addresses.items"
        :key="address.id"
        :address="address"
        @edit="openModal(address)"
        @make-default="run(() => addresses.setDefault(address.id), 'Varsayılan adresiniz değişti.')"
        @remove="run(() => addresses.remove(address.id), 'Adres silindi.')"
      />
    </div>

    <OrganismsAddressFormModal
      :open="modalOpen"
      :address="editing"
      :saving="saving"
      @close="modalOpen = false"
      @save="save"
    />
  </section>
</template>
