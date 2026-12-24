<script setup lang="ts">
definePageMeta({
  layout: 'account',
  middleware: 'auth',
})

useSeoMeta({
  title: 'Hesabım | Watsons',
  description: 'Üyelik bilgilerinizi, puanınızı, siparişlerinizi ve adreslerinizi görüntüleyin.',
})

const { user, updateProfile } = useAuth()
const toast = useToast()

const editing = ref(false)
const saving = ref(false)
const form = reactive({ fullName: '', phone: '' })
const { errors, validate, clearErrors } = useFormValidation(form, {
  fullName: [validators.minLength(3, 'Adınızı ve soyadınızı girin.')],
  phone: [validators.phone()],
})

function startEditing(): void {
  form.fullName = user.value?.fullName ?? ''
  form.phone = user.value?.phone ?? ''
  clearErrors()
  editing.value = true
}

async function save(): Promise<void> {
  if (saving.value || !validate()) return
  saving.value = true
  const result = await updateProfile({ fullName: form.fullName.trim(), phone: form.phone.trim() })
  saving.value = false
  if (result.ok) {
    editing.value = false
    toast.success(result.message)
  } else {
    toast.error(result.message)
  }
}

const shortcuts = [
  { to: '/account/orders', title: 'Siparişlerim', text: 'Sipariş durumunu ve geçmiş siparişleri gör.' },
  { to: '/account/addresses', title: 'Adreslerim', text: 'Teslimat adreslerini ekle veya düzenle.' },
  { to: '/favorites', title: 'Favorilerim', text: 'Beğendiğin ürünlere geri dön.' },
  { to: '/cart', title: 'Sepetim', text: 'Sepetindeki ürünleri tamamla.' },
] as const

const points = computed(() => new Intl.NumberFormat('tr-TR').format(user.value?.points ?? 0))
</script>

<template>
  <section class="space-y-5">
    <div>
      <h1 class="text-2xl font-semibold text-slate-900">Merhaba, {{ user?.fullName }}</h1>
      <p class="text-sm text-slate-500">Hesap özetin</p>
    </div>

    <div class="grid gap-4 md:grid-cols-2">
      <article class="rounded-lg bg-brand-dark p-6 text-white">
        <p class="text-sm font-bold">{{ user?.memberTier }}</p>
        <p class="mt-3 text-3xl font-bold">{{ points }}</p>
        <p class="text-sm">Club puanı</p>
      </article>

      <article class="rounded-lg border border-slate-200 bg-white p-6">
        <div class="flex items-center justify-between gap-3">
          <h2 class="text-base font-bold text-slate-900">Profil bilgileri</h2>
          <AtomsBaseButton v-if="!editing" variant="ghost" size="sm" @click="startEditing">Düzenle</AtomsBaseButton>
        </div>
        <form v-if="editing" class="mt-3 space-y-4" novalidate @submit.prevent="save">
          <MoleculesFormField v-model="form.fullName" label="Ad soyad" autocomplete="name" required :error="errors.fullName" />
          <MoleculesFormField v-model="form.phone" label="Telefon" type="tel" autocomplete="tel" required :error="errors.phone" />
          <div class="flex gap-2">
            <AtomsBaseButton type="submit" :loading="saving">Kaydet</AtomsBaseButton>
            <AtomsBaseButton variant="secondary" @click="editing = false">Vazgeç</AtomsBaseButton>
          </div>
        </form>
        <dl v-else class="mt-3 space-y-2 text-sm">
          <div class="flex justify-between gap-4">
            <dt class="text-slate-500">Ad soyad</dt>
            <dd class="font-semibold">{{ user?.fullName }}</dd>
          </div>
          <div class="flex justify-between gap-4">
            <dt class="text-slate-500">E-posta</dt>
            <dd class="min-w-0 break-all font-semibold">{{ user?.email }}</dd>
          </div>
          <div class="flex justify-between gap-4">
            <dt class="text-slate-500">Telefon</dt>
            <dd class="font-semibold">{{ user?.phone || 'Eklenmemiş' }}</dd>
          </div>
        </dl>
      </article>
    </div>

    <nav aria-label="Hesap kısayolları" class="grid gap-4 sm:grid-cols-2">
      <NuxtLink
        v-for="item in shortcuts"
        :key="item.to"
        :to="item.to"
        class="rounded-lg border border-slate-200 bg-white p-5 transition hover:border-brand"
      >
        <span class="block text-sm font-semibold text-slate-900">{{ item.title }}</span>
        <span class="mt-1 block text-sm text-slate-500">{{ item.text }}</span>
      </NuxtLink>
    </nav>
  </section>
</template>
