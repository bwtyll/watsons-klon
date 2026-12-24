<script setup lang="ts">
import type { Address } from '~/types/user'

defineProps<{
  address: Address
  /** Ödeme adımında kart, seçilebilir hâle gelir. */
  selectable?: boolean
  selected?: boolean
}>()
const emit = defineEmits<{ select: []; edit: []; remove: []; makeDefault: [] }>()
</script>

<template>
  <article
    class="flex flex-col justify-between gap-4 rounded-lg border bg-white p-5"
    :class="(selectable ? selected : address.isDefault) ? 'border-brand' : 'border-slate-200'"
  >
    <div>
      <div class="flex items-center gap-2">
        <AtomsBaseIcon name="pin" class="text-brand" />
        <h3 class="text-sm font-semibold text-slate-900">{{ address.label }}</h3>
        <AtomsBaseBadge v-if="address.isDefault" text="Varsayılan" tone="brand" />
      </div>
      <p class="mt-2 text-sm font-semibold text-slate-800">{{ address.recipient }} · {{ address.phone }}</p>
      <p class="mt-1 text-sm text-slate-600">{{ address.line }}</p>
      <p class="text-xs text-slate-500">{{ address.district }} / {{ address.city }}</p>
    </div>

    <div class="flex flex-wrap gap-1 border-t border-slate-100 pt-3">
      <AtomsBaseButton
        v-if="selectable"
        size="sm"
        :variant="selected ? 'primary' : 'secondary'"
        :aria-pressed="selected"
        @click="emit('select')"
      >
        {{ selected ? 'Seçildi' : 'Bu adrese gönder' }}
      </AtomsBaseButton>
      <template v-else>
        <AtomsBaseButton v-if="!address.isDefault" variant="ghost" size="sm" @click="emit('makeDefault')">
          Varsayılan Yap
        </AtomsBaseButton>
        <AtomsBaseButton variant="ghost" size="sm" @click="emit('edit')">Düzenle</AtomsBaseButton>
        <AtomsBaseButton variant="danger" size="sm" @click="emit('remove')">Sil</AtomsBaseButton>
      </template>
    </div>
  </article>
</template>
