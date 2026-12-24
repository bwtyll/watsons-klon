<script setup lang="ts">
import type { Review } from '~/types/user'

definePageMeta({
  layout: 'account',
  middleware: 'auth',
})

useSeoMeta({
  title: 'Değerlendirmelerim | Watsons',
  description: 'Ürünlere verdiğiniz puanları ve yazdığınız yorumları yönetin.',
})

const { user } = useAuth()
const toast = useToast()

const reviews = ref<Review[]>([])
const status = ref<'loading' | 'ready' | 'error'>('loading')
const pending = ref<Review | null>(null)
const removing = ref(false)

async function load(): Promise<void> {
  if (!user.value) return
  status.value = 'loading'
  try {
    reviews.value = await useUserData().listUserReviews(user.value.id)
    status.value = 'ready'
  } catch {
    status.value = 'error'
  }
}

async function confirmRemove(): Promise<void> {
  const target = pending.value
  if (!user.value || !target) return
  removing.value = true
  try {
    await useUserData().removeReview(user.value.id, target.id)
    reviews.value = reviews.value.filter((review) => review.id !== target.id)
    pending.value = null
    toast.success('Yorumunuz silindi.')
  } catch (error) {
    toast.error(errorMessage(error, 'Yorum silinemedi. Lütfen tekrar deneyin.'))
  } finally {
    removing.value = false
  }
}

watch(() => user.value?.id, load, { immediate: true })
</script>

<template>
  <section class="space-y-5">
    <h1 class="text-2xl font-semibold text-slate-900">Değerlendirmelerim</h1>

    <AtomsBaseSpinner v-if="status === 'loading'" label="Değerlendirmeleriniz yükleniyor" />
    <MoleculesErrorState
      v-else-if="status === 'error'"
      message="Değerlendirmeleriniz yüklenemedi. Lütfen tekrar deneyin."
      @retry="load"
    />
    <MoleculesEmptyState
      v-else-if="!reviews.length"
      title="Henüz değerlendirme yazmadınız"
      description="Bir ürünün sayfasından puan verip yorum yazabilirsiniz."
      action-label="Siparişlerime Git"
      action-to="/account/orders"
    />
    <ul v-else class="space-y-4">
      <li v-for="review in reviews" :key="review.id">
        <MoleculesReviewCard :review="review" show-product removable @remove="pending = review" />
      </li>
    </ul>

    <MoleculesModalShell :open="pending !== null" title="Yorumu Sil" @close="pending = null">
      <p class="text-sm leading-6 text-slate-600">
        “{{ pending?.productTitle }}” için yazdığınız yorum kalıcı olarak silinecek.
      </p>
      <div class="mt-5 flex justify-end gap-2">
        <AtomsBaseButton variant="secondary" @click="pending = null">Vazgeç</AtomsBaseButton>
        <AtomsBaseButton variant="danger" :loading="removing" @click="confirmRemove">Yorumu Sil</AtomsBaseButton>
      </div>
    </MoleculesModalShell>
  </section>
</template>
