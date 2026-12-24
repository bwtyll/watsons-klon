<script setup lang="ts">
const emit = defineEmits<{ success: [] }>()
const { login } = useAuth()

const form = reactive({ email: '', password: '' })
const { errors, validate, clearErrors } = useFormValidation(form, {
  email: [validators.required('E-posta adresinizi girin.'), validators.email()],
  password: [validators.required('Şifrenizi girin.')],
})

const submitting = ref(false)
const failure = ref('')

// Deneme hesabı yalnız Firebase ayarlanmamışken vardır; servis de yalnız tarayıcıda bilinir.
const demoAvailable = ref(false)
onMounted(() => {
  demoAvailable.value = useUserData().mode === 'demo'
})

async function submit(): Promise<void> {
  if (submitting.value || !validate()) return
  submitting.value = true
  failure.value = ''
  const result = await login(form)
  submitting.value = false
  if (result.ok) emit('success')
  else failure.value = result.message
}

async function submitDemo(): Promise<void> {
  const { DEMO_EMAIL, DEMO_PASSWORD } = await import('~/services/demoUserData')
  form.email = DEMO_EMAIL
  form.password = DEMO_PASSWORD
  clearErrors()
  await submit()
}
</script>

<template>
  <form class="space-y-4" novalidate @submit.prevent="submit">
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
      v-model="form.password"
      label="Şifre"
      type="password"
      autocomplete="current-password"
      required
      :error="errors.password"
    />
    <p v-if="failure" role="alert" class="rounded-md bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700">
      {{ failure }}
    </p>

    <AtomsBaseButton type="submit" block :loading="submitting">Giriş Yap</AtomsBaseButton>
    <AtomsBaseButton v-if="demoAvailable" block variant="secondary" :disabled="submitting" @click="submitDemo">
      Örnek Üye ile Hızlı Giriş
    </AtomsBaseButton>

    <div class="flex justify-between text-sm">
      <NuxtLink to="/forgot-password" class="text-brand-dark hover:underline">Şifremi unuttum</NuxtLink>
      <NuxtLink to="/register" class="font-bold text-brand-dark hover:underline">Üye ol</NuxtLink>
    </div>
  </form>
</template>
