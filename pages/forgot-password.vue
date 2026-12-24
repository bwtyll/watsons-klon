<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: 'guest',
})

useSeoMeta({
  title: 'Şifremi Unuttum | Watsons',
  description: 'Şifre sıfırlama bağlantısını e-posta adresinize isteyin.',
  ogTitle: 'Şifremi Unuttum | Watsons',
  ogDescription: 'Şifre sıfırlama bağlantısını e-posta adresinize isteyin.',
})

const { requestPasswordReset } = useAuth()

const form = reactive({ email: '' })
const { errors, validate } = useFormValidation(form, {
  email: [validators.required('E-posta adresinizi girin.'), validators.email()],
})

const submitting = ref(false)
const result = ref<{ ok: boolean; message: string } | null>(null)

async function submit(): Promise<void> {
  if (submitting.value || !validate()) return
  submitting.value = true
  result.value = null
  result.value = await requestPasswordReset(form.email.trim())
  submitting.value = false
}
</script>

<template>
  <main>
    <h1 class="text-2xl font-semibold text-slate-900">Şifremi Unuttum</h1>

    <div v-if="result?.ok" role="status" class="mt-4 rounded-md bg-brand/10 p-4 text-sm leading-6 text-slate-700">
      {{ result.message }}
    </div>
    <template v-else>
      <p class="mt-2 text-sm leading-6 text-slate-600">
        Üye olurken kullandığınız e-posta adresini yazın. Size şifrenizi yenileyeceğiniz bir bağlantı gönderelim.
      </p>
      <form class="mt-5 space-y-4" novalidate @submit.prevent="submit">
        <MoleculesFormField
          v-model="form.email"
          label="E-posta"
          type="email"
          autocomplete="email"
          placeholder="ornek@eposta.com"
          required
          :error="errors.email"
        />
        <p v-if="result" role="alert" class="rounded-md bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700">
          {{ result.message }}
        </p>
        <AtomsBaseButton type="submit" block :loading="submitting">Bağlantı Gönder</AtomsBaseButton>
      </form>
    </template>

    <p class="mt-5 text-center text-sm">
      <NuxtLink to="/login" class="font-bold text-brand-dark hover:underline">Giriş sayfasına dön</NuxtLink>
    </p>
  </main>
</template>
