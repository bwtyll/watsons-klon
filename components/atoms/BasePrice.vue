<script setup lang="ts">
withDefaults(
  defineProps<{
    amount: number
    size?: 'sm' | 'md' | 'lg'
    /** Üstü çizili eski fiyat olarak gösterir. */
    struck?: boolean
  }>(),
  { size: 'md' },
)

const sizes = { sm: 'text-xs', md: 'text-base', lg: 'text-lg !font-bold' }
</script>

<template>
  <component
    :is="struck ? 'del' : 'span'"
    class="whitespace-nowrap"
    :class="[sizes[size], struck ? 'text-slate-500' : 'font-semibold text-slate-900']"
  >
    {{ formatPrice(amount) }}
  </component>
</template>
