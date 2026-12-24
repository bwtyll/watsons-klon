<script setup lang="ts">
defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: [] }>()
const { items, itemCount, subtotal, remainingForFreeShipping, updateQuantity, removeItem } = useCart()
</script>

<template>
  <MoleculesDrawerShell :open="open" :title="`Sepetim (${itemCount})`" @close="emit('close')">
    <p v-if="items.length === 0" class="py-10 text-center text-sm text-slate-500">
      Sepetiniz şu an boş. Beğendiğiniz ürünleri buraya ekleyebilirsiniz.
    </p>
    <div v-else class="space-y-3">
      <p class="rounded-md bg-brand/10 px-3 py-2 text-xs font-semibold text-brand-dark">
        <template v-if="remainingForFreeShipping > 0">
          Ücretsiz kargo için {{ formatPrice(remainingForFreeShipping) }} daha ekleyin.
        </template>
        <template v-else>Kargonuz ücretsiz.</template>
      </p>
      <MoleculesCartItemRow
        v-for="item in items"
        :key="`${item.id}-${item.swatchIndex}`"
        :item="item"
        compact
        @update-quantity="updateQuantity(item.id, $event, item.swatchIndex)"
        @remove="removeItem(item.id, item.swatchIndex)"
      />
    </div>

    <template v-if="items.length > 0" #footer>
      <div class="mb-3 flex items-center justify-between text-sm">
        <span class="text-slate-600">Ara Toplam</span>
        <AtomsBasePrice :amount="subtotal" />
      </div>
      <div class="grid grid-cols-2 gap-2">
        <AtomsBaseButton to="/cart" variant="secondary" @click="emit('close')">Sepete Git</AtomsBaseButton>
        <AtomsBaseButton to="/checkout" @click="emit('close')">Ödemeye Geç</AtomsBaseButton>
      </div>
    </template>
  </MoleculesDrawerShell>
</template>
