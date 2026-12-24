<script setup lang="ts">
withDefaults(defineProps<{ type?: string; invalid?: boolean }>(), { type: 'text' })
const model = defineModel<string>({ default: '' })

// v-model, type="number" alanında sayı döndürür; değer her tipte metin kalsın diye elle bağlanır.
function onInput(event: Event): void {
  model.value = (event.target as HTMLInputElement).value
}
</script>

<template>
  <input
    :value="model"
    :type="type"
    class="w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20 disabled:bg-slate-100"
    :class="invalid ? 'border-rose-500' : 'border-slate-300'"
    :aria-invalid="invalid || undefined"
    @input="onInput"
  />
</template>
