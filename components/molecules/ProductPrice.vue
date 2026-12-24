<script setup lang="ts">
const props = withDefaults(
  defineProps<{ price: number; oldPrice?: number; size?: 'md' | 'lg' }>(),
  { oldPrice: undefined, size: 'md' },
)

const discount = computed(() => discountPercent(props.price, props.oldPrice))
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <AtomsBasePrice :amount="price" :size="size" />
    <template v-if="oldPrice && discount">
      <AtomsBasePrice :amount="oldPrice" size="sm" struck />
      <AtomsBaseBadge :text="`%${discount} indirim`" tone="discount" />
    </template>
  </div>
</template>
