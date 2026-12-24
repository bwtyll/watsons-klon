<script setup lang="ts">
import type { CartItem } from '~/types/cart'

const props = defineProps<{ item: CartItem; compact?: boolean }>()
const emit = defineEmits<{ updateQuantity: [quantity: number]; remove: [] }>()

const quantity = computed({
  get: () => props.item.quantity,
  set: (value) => emit('updateQuantity', value),
})
</script>

<template>
  <article class="flex gap-3 rounded-lg border border-slate-200 bg-white" :class="compact ? 'p-3' : 'p-4'">
    <NuxtLink :to="`/product/${item.id}`" class="shrink-0">
      <AtomsBaseImage :src="item.image" :alt="item.title" class="rounded-md" :class="compact ? 'h-16 w-16' : 'h-24 w-24'" />
    </NuxtLink>

    <div class="flex min-w-0 flex-1 flex-col justify-between gap-2">
      <div class="flex items-start justify-between gap-2">
        <div class="min-w-0">
          <p v-if="item.brand" class="text-xs font-semibold uppercase text-brand-dark">{{ item.brand }}</p>
          <NuxtLink
            :to="`/product/${item.id}`"
            class="line-clamp-2 text-sm font-semibold text-slate-900 hover:text-brand-dark"
          >
            {{ item.title }}
          </NuxtLink>
          <p v-if="item.variantLabel" class="mt-0.5 text-xs text-slate-500">Seçenek: {{ item.variantLabel }}</p>
        </div>
        <button
          type="button"
          class="rounded-lg p-1.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600"
          :aria-label="`${item.title} ürününü sepetten sil`"
          @click="emit('remove')"
        >
          <AtomsBaseIcon name="trash" class="!h-4 !w-4" />
        </button>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2">
        <MoleculesQuantitySelector v-model="quantity" :max="item.maxQuantity" />
        <AtomsBasePrice :amount="item.price * item.quantity" />
      </div>
    </div>
  </article>
</template>
