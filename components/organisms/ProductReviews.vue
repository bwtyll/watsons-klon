<script setup lang="ts">
import type { Product } from '~/types/catalog'
import type { Review } from '~/types/user'

/** Ürün yorumları ve yorum formu. Yorumlar kullanıcı verisi servisinden, yalnız tarayıcıda gelir. */
const props = defineProps<{ product: Product }>()

const ui = useUiStore()
const toast = useToast()
const { user } = useAuth()

const reviews = ref<Review[]>([])
const loading = ref(true)
const loadError = ref('')
const rating = ref(0)
const ratingError = ref('')
const saving = ref(false)
const form = reactive({ comment: '' })
const { errors, validate, clearErrors } = useFormValidation(form, {
  comment: [validators.minLength(10, 'Yorumunuzu en az 10 karakterle yazın.')],
})

async function load(): Promise<void> {
  loading.value = true
  loadError.value = ''
  try {
    reviews.value = await useUserData().listProductReviews(props.product.id)
  } catch (error) {
    loadError.value = errorMessage(error, 'Yorumlar yüklenemedi.')
  } finally {
    loading.value = false
  }
}
onMounted(load)

function selectRating(value: number): void {
  rating.value = value
  ratingError.value = ''
}

async function submit(): Promise<void> {
  if (!user.value || saving.value) return
  ratingError.value = rating.value ? '' : 'Bir puan seçin.'
  if (!validate() || ratingError.value) return
  saving.value = true
  try {
    const review = await useUserData().addReview(user.value.id, {
      userName: user.value.fullName,
      productId: props.product.id,
      productTitle: props.product.title,
      rating: rating.value,
      comment: form.comment.trim(),
    })
    reviews.value = [review, ...reviews.value]
    form.comment = ''
    rating.value = 0
    clearErrors()
    toast.success('Yorumunuz yayınlandı.')
  } catch (error) {
    toast.error(errorMessage(error, 'Yorumunuz kaydedilemedi.'))
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <section class="space-y-4" aria-labelledby="reviews-title">
    <h2 id="reviews-title" class="text-2xl font-semibold text-ink sm:text-[28px]">Değerlendirmeler</h2>
    <div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <div class="space-y-3">
        <AtomsBaseSpinner v-if="loading" label="Yorumlar yükleniyor" />
        <MoleculesErrorState v-else-if="loadError" :message="loadError" @retry="load" />
        <p v-else-if="reviews.length === 0" class="rounded-lg border border-slate-200 bg-white p-6 text-sm text-slate-600">
          Bu ürüne henüz yazılı yorum yapılmadı.
        </p>
        <template v-else>
          <MoleculesReviewCard v-for="review in reviews" :key="review.id" :review="review" />
        </template>
      </div>

      <form
        v-if="user"
        class="h-fit space-y-4 rounded-lg border border-slate-200 bg-white p-5"
        novalidate
        @submit.prevent="submit"
      >
        <div>
          <p class="text-sm font-bold text-slate-900">Puanınız</p>
          <AtomsBaseRating :value="rating" interactive @select="selectRating" />
          <p v-if="ratingError" class="text-xs font-semibold text-rose-600">{{ ratingError }}</p>
        </div>
        <MoleculesFormField v-model="form.comment" type="textarea" label="Yorumunuz" required :error="errors.comment" />
        <AtomsBaseButton type="submit" block :loading="saving">Yorumu Gönder</AtomsBaseButton>
      </form>
      <div v-else class="h-fit rounded-lg border border-slate-200 bg-white p-5 text-sm text-slate-600">
        <p>Yorum yazmak için giriş yapın.</p>
        <AtomsBaseButton class="mt-3" variant="secondary" @click="ui.loginModalOpen = true">Giriş Yap</AtomsBaseButton>
      </div>
    </div>
  </section>
</template>
