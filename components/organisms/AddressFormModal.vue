<script setup lang="ts">
import type { Address, AddressInput } from '~/types/user'

/** Adres ekleme ve düzenleme penceresi. Kaydetme işini, `save` olayını dinleyen sayfa yapar. */
const props = defineProps<{ open: boolean; address?: Address | null; saving?: boolean }>()
const emit = defineEmits<{ close: []; save: [input: AddressInput] }>()

const { user } = useAuth()

const form = reactive({ label: '', recipient: '', phone: '', city: '', district: '', line: '' })
const isDefault = ref(false)
const { errors, validate, clearErrors } = useFormValidation(form, {
  label: [validators.required('Adrese bir ad verin, örneğin Ev.')],
  recipient: [validators.required('Alıcının adını ve soyadını girin.')],
  phone: [validators.required('Telefon numarası girin.'), validators.phone()],
  city: [validators.required('İl girin.')],
  district: [validators.required('İlçe girin.')],
  line: [validators.minLength(10, 'Açık adresi en az 10 karakterle yazın.')],
})

watch(
  () => props.open,
  (open) => {
    if (!open) return
    const source = props.address
    form.label = source?.label ?? ''
    form.recipient = source?.recipient ?? user.value?.fullName ?? ''
    form.phone = source?.phone ?? user.value?.phone ?? ''
    form.city = source?.city ?? ''
    form.district = source?.district ?? ''
    form.line = source?.line ?? ''
    isDefault.value = source?.isDefault ?? false
    clearErrors()
  },
  { immediate: true },
)

function submit(): void {
  if (props.saving || !validate()) return
  emit('save', {
    label: form.label.trim(),
    recipient: form.recipient.trim(),
    phone: form.phone.trim(),
    city: form.city.trim(),
    district: form.district.trim(),
    line: form.line.trim(),
    isDefault: isDefault.value,
  })
}
</script>

<template>
  <MoleculesModalShell :open="open" :title="address ? 'Adresi Düzenle' : 'Yeni Adres Ekle'" @close="emit('close')">
    <form class="space-y-4" novalidate @submit.prevent="submit">
      <div class="grid gap-4 sm:grid-cols-2">
        <MoleculesFormField v-model="form.label" label="Adres adı" placeholder="Ev" required :error="errors.label" />
        <MoleculesFormField
          v-model="form.recipient"
          label="Alıcı ad soyad"
          autocomplete="name"
          required
          :error="errors.recipient"
        />
        <MoleculesFormField
          v-model="form.phone"
          class="sm:col-span-2"
          label="Telefon"
          type="tel"
          autocomplete="tel"
          placeholder="05xx xxx xx xx"
          required
          :error="errors.phone"
        />
        <MoleculesFormField v-model="form.city" label="İl" autocomplete="address-level1" required :error="errors.city" />
        <MoleculesFormField
          v-model="form.district"
          label="İlçe"
          autocomplete="address-level2"
          required
          :error="errors.district"
        />
      </div>
      <MoleculesFormField
        v-model="form.line"
        label="Açık adres"
        type="textarea"
        autocomplete="street-address"
        placeholder="Mahalle, sokak, bina ve daire numarası"
        required
        :error="errors.line"
      />
      <AtomsBaseCheckbox v-model="isDefault" :disabled="address?.isDefault">Varsayılan adresim olsun</AtomsBaseCheckbox>

      <div class="flex justify-end gap-2">
        <AtomsBaseButton variant="secondary" @click="emit('close')">Vazgeç</AtomsBaseButton>
        <AtomsBaseButton type="submit" :loading="saving">Kaydet</AtomsBaseButton>
      </div>
    </form>
  </MoleculesModalShell>
</template>
