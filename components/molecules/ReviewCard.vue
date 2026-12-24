<script setup lang="ts">
import type { Review } from '~/types/user'

defineProps<{ review: Review; showProduct?: boolean; removable?: boolean }>()
const emit = defineEmits<{ remove: [] }>()
</script>

<template>
  <article class="rounded-lg border border-slate-200 bg-white p-4">
    <NuxtLink
      v-if="showProduct"
      :to="`/product/${review.productId}`"
      class="mb-2 block text-sm font-bold text-slate-900 hover:text-brand-dark"
    >
      {{ review.productTitle }}
    </NuxtLink>
    <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
      <AtomsBaseRating :value="review.rating" />
      <span class="font-semibold text-slate-700">{{ review.userName }}</span>
      <span>{{ formatDate(review.createdAt) }}</span>
    </div>
    <p class="mt-2 whitespace-pre-line text-sm text-slate-700">{{ review.comment }}</p>
    <AtomsBaseButton v-if="removable" class="mt-3" variant="danger" size="sm" @click="emit('remove')">
      Yorumu Sil
    </AtomsBaseButton>
  </article>
</template>
