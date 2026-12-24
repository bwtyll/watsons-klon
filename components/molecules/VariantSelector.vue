<script setup lang="ts">
import type { ProductVariant } from '~/types/catalog'

const props = defineProps<{ variants: ProductVariant[] }>()
/** Seçili varyantın sırası; sepetteki swatchIndex ile aynıdır. */
const index = defineModel<number>({ default: 0 })
const selected = computed(() => props.variants[index.value])
</script>

<template>
  <fieldset v-if="variants.length">
    <legend class="mb-2 text-sm text-slate-600">
      Seçenek: <strong class="text-slate-900">{{ selected?.label }}</strong>
      <AtomsBaseBadge v-if="selected && selected.stock <= 0" class="ml-2" text="Tükendi" />
    </legend>
    <div class="flex flex-wrap gap-2">
      <button
        v-for="(variant, position) in variants"
        :key="variant.id"
        type="button"
        class="flex items-center gap-2 rounded-md border px-3 py-2 text-sm transition"
        :class="position === index ? 'border-brand-dark bg-brand-soft font-medium' : 'border-slate-300 hover:border-brand'"
        :aria-label="variant.label"
        :aria-pressed="position === index"
        @click="index = position"
      >
        <span class="h-4 w-4 rounded-full border border-black/10" :style="{ backgroundColor: variant.hex }" />
        {{ variant.label }}
      </button>
    </div>
  </fieldset>
</template>
