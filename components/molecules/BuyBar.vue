<script setup lang="ts">
/** Ürün sayfasında aşağı inince üstte duran küçük satın alma çubuğu. */
defineProps<{ title: string; image: string; price: number; disabled?: boolean }>()
const emit = defineEmits<{ buy: [] }>()
</script>

<template>
  <div class="fixed inset-x-0 top-0 z-40 border-b-2 border-brand bg-white shadow-md">
    <div class="mx-auto flex h-[84px] max-w-site items-center gap-4 px-4 sm:px-8">
      <AtomsBaseImage :src="image" alt="" class="h-14 w-14 shrink-0" />
      <p class="line-clamp-2 min-w-0 flex-1 font-medium text-ink">{{ title }}</p>
      <span class="hidden whitespace-nowrap text-lg font-bold text-black sm:block">{{ formatPrice(price) }}</span>
      <button
        type="button"
        class="h-12 shrink-0 rounded-lg bg-brand px-5 text-[13px] font-medium text-white transition hover:bg-brand-dark disabled:bg-slate-200 disabled:text-muted sm:w-[190px]"
        :disabled="disabled"
        @click="emit('buy')"
      >{{ disabled ? 'Tükendi' : 'Sepete Ekle' }}</button>
    </div>
  </div>
</template>
