<script setup lang="ts">
const title = 'İletişim'
const intro = 'Sorunuzu, önerinizi veya sipariş talebinizi bize yazın.'

useSeoMeta({
  title: `${title} | Watsons`,
  description: intro,
  ogTitle: `${title} | Watsons`,
  ogDescription: intro,
})

const topics = ['Sipariş ve teslimat', 'İade ve değişim', 'Üyelik', 'Öneri ve şikâyet'] as const
const topicOptions = topics.map((topic) => ({ value: topic, label: topic }))

const MESSAGE_MIN = 10

const form = reactive({ fullName: '', email: '', topic: topics[0] as string, orderId: '', message: '' })
const { errors, validate } = useFormValidation(form, {
  fullName: [validators.required('Adınızı ve soyadınızı girin.')],
  email: [validators.required('E-posta adresinizi girin.'), validators.email()],
  message: [validators.required('Mesajınızı yazın.'), validators.minLength(MESSAGE_MIN)],
})
const sent = ref(false)

function submit(): void {
  if (validate()) sent.value = true
}

function reset(): void {
  form.orderId = ''
  form.message = ''
  sent.value = false
}
</script>

<template>
  <OrganismsInfoPage :title="title" :intro="intro">
    <div class="grid gap-8 md:grid-cols-5">
      <div v-if="sent" class="rounded-md bg-brand/10 p-6 md:col-span-3" role="status">
        <h2 class="text-lg font-bold text-slate-900">Teşekkürler, {{ form.fullName.trim() }}</h2>
        <p class="mt-2 text-sm leading-6 text-slate-600">
          Bu bir demo site olduğu için mesajınız bir yere gönderilmedi ve kaydedilmedi.
        </p>
        <button type="button" class="mt-4 text-sm font-bold text-brand-dark underline" @click="reset">
          Yeni mesaj yazın
        </button>
      </div>

      <form v-else class="space-y-4 md:col-span-3" novalidate @submit.prevent="submit">
        <MoleculesFormField v-model="form.fullName" label="Ad Soyad" autocomplete="name" required :error="errors.fullName" />
        <MoleculesFormField
          v-model="form.email"
          label="E-posta"
          type="email"
          autocomplete="email"
          required
          :error="errors.email"
        />
        <div class="grid gap-4 sm:grid-cols-2">
          <MoleculesFormField v-model="form.topic" label="Konu" type="select" :options="topicOptions" />
          <MoleculesFormField v-model="form.orderId" label="Sipariş no (isteğe bağlı)" />
        </div>
        <MoleculesFormField
          v-model="form.message"
          label="Mesajınız"
          type="textarea"
          rows="5"
          required
          :error="errors.message"
        />
        <AtomsBaseButton type="submit" size="lg">Gönder</AtomsBaseButton>
      </form>

      <div class="space-y-5 text-sm leading-6 text-slate-600 md:col-span-2">
        <div>
          <h2 class="font-bold text-slate-900">Önce yanıtlara göz atın</h2>
          <p class="mt-1">
            Kargo, iade ve kupon sorularının çoğu
            <NuxtLink to="/faq" class="font-semibold text-brand-dark underline">Yardım ve SSS</NuxtLink>
            sayfasında yanıtlanıyor.
          </p>
        </div>
        <div>
          <h2 class="font-bold text-slate-900">Siparişinizle ilgiliyse</h2>
          <p class="mt-1">
            Sipariş numaranızı
            <NuxtLink to="/account/orders" class="font-semibold text-brand-dark underline">Siparişlerim</NuxtLink>
            sayfasında bulabilirsiniz.
          </p>
        </div>
      </div>
    </div>
  </OrganismsInfoPage>
</template>
