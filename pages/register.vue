<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: 'guest',
})

useSeoMeta({
  title: 'Üye Ol | Watsons',
  description: 'Siparişlerinizi, adreslerinizi ve favorilerinizi yönetmek için hesap oluşturun.',
  ogTitle: 'Üye Ol | Watsons',
  ogDescription: 'Siparişlerinizi, adreslerinizi ve favorilerinizi yönetmek için hesap oluşturun.',
})

const PASSWORD_MIN = 8

const route = useRoute()
const { register } = useAuth()

const form = reactive({ fullName: '', email: '', phone: '', password: '', passwordRepeat: '', accepted: false })
const { errors, validate } = useFormValidation(form, {
  fullName: [validators.required('Adınızı ve soyadınızı girin.')],
  email: [validators.required('E-posta adresinizi girin.'), validators.email()],
  phone: [validators.required('Telefon numaranızı girin.'), validators.phone()],
  password: [validators.required('Bir şifre belirleyin.'), validators.minLength(PASSWORD_MIN)],
  passwordRepeat: [
    validators.required('Şifrenizi yeniden girin.'),
    validators.matches('password', 'Şifreler birbiriyle eşleşmiyor.'),
  ],
  accepted: [(_value, values) => (values.accepted ? '' : 'Devam etmek için koşulları kabul edin.')],
})

const submitting = ref(false)
const failure = ref('')

async function submit(): Promise<void> {
  if (submitting.value || !validate()) return
  submitting.value = true
  failure.value = ''
  const result = await register({
    fullName: form.fullName.trim(),
    email: form.email.trim(),
    phone: form.phone.trim(),
    password: form.password,
  })
  submitting.value = false
  if (result.ok) await navigateTo(safeRedirect(route.query.redirect))
  else failure.value = result.message
}
</script>

<template>
  <main>
    <h1 class="mb-6 text-2xl font-semibold text-slate-900">Üye Ol</h1>
    <form class="space-y-4" novalidate @submit.prevent="submit">
      <MoleculesFormField
        v-model="form.fullName"
        label="Ad Soyad"
        autocomplete="name"
        required
        :error="errors.fullName"
      />
      <MoleculesFormField
        v-model="form.email"
        label="E-posta"
        type="email"
        autocomplete="email"
        placeholder="ornek@eposta.com"
        required
        :error="errors.email"
      />
      <MoleculesFormField
        v-model="form.phone"
        label="Telefon"
        type="tel"
        autocomplete="tel"
        placeholder="05xx xxx xx xx"
        required
        :error="errors.phone"
      />
      <MoleculesFormField
        v-model="form.password"
        label="Şifre"
        type="password"
        autocomplete="new-password"
        required
        :hint="`En az ${PASSWORD_MIN} karakter`"
        :error="errors.password"
      />
      <MoleculesFormField
        v-model="form.passwordRepeat"
        label="Şifre (tekrar)"
        type="password"
        autocomplete="new-password"
        required
        :error="errors.passwordRepeat"
      />

      <div class="text-sm">
        <AtomsBaseCheckbox v-model="form.accepted">
          <NuxtLink to="/terms" target="_blank" class="font-semibold text-brand-dark underline">Kullanım koşullarını</NuxtLink>
          ve
          <NuxtLink to="/privacy" target="_blank" class="font-semibold text-brand-dark underline">gizlilik politikasını</NuxtLink>
          kabul ediyorum.
        </AtomsBaseCheckbox>
        <p v-if="errors.accepted" class="mt-1 text-xs font-semibold text-rose-600" role="alert">{{ errors.accepted }}</p>
      </div>

      <p v-if="failure" role="alert" class="rounded-md bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700">
        {{ failure }}
      </p>
      <AtomsBaseButton type="submit" block :loading="submitting">Üye Ol</AtomsBaseButton>
    </form>

    <p class="mt-5 text-center text-sm text-slate-600">
      Zaten üye misiniz?
      <NuxtLink :to="{ path: '/login', query: route.query }" class="font-bold text-brand-dark hover:underline">
        Giriş yapın
      </NuxtLink>
    </p>
  </main>
</template>
