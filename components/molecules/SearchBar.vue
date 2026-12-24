<script setup lang="ts">
import type { SearchSuggestion } from '~/types/catalog'

defineProps<{ suggestions?: SearchSuggestion[] }>()
const emit = defineEmits<{ submit: []; select: [suggestion: SearchSuggestion] }>()
const query = defineModel<string>({ default: '' })

const open = ref(false)

function submit(): void {
  open.value = false
  emit('submit')
}

function select(suggestion: SearchSuggestion): void {
  open.value = false
  emit('select', suggestion)
}

function onFocusOut(event: FocusEvent): void {
  const container = event.currentTarget as HTMLElement
  if (!container.contains(event.relatedTarget as Node | null)) open.value = false
}
</script>

<template>
  <form
    role="search"
    class="relative flex w-full"
    @submit.prevent="submit"
    @focusin="open = true"
    @focusout="onFocusOut"
    @keydown.esc="open = false"
  >
    <AtomsBaseInput
      v-model="query"
      type="search"
      class="!rounded-xl !border-slate-200 !bg-slate-100 !py-3 !pl-12 !text-base"
      placeholder="Ürün, marka veya kategori ara"
      aria-label="Ürün veya marka ara"
      autocomplete="off"
      @input="open = true"
    />
    <button type="submit" class="absolute inset-y-0 left-0 px-4 text-ink hover:text-brand-dark" aria-label="Ara">
      <AtomsBaseIcon name="search" />
    </button>

    <ul
      v-if="open && suggestions?.length"
      class="absolute inset-x-0 top-full z-20 mt-1 overflow-hidden rounded-md border border-slate-200 bg-white py-1 shadow-lg"
    >
      <li v-for="suggestion in suggestions" :key="suggestion.id">
        <button
          type="button"
          class="flex w-full items-center gap-3 px-4 py-2 text-left text-sm text-slate-700 transition hover:bg-brand-soft focus:bg-brand-soft"
          @click="select(suggestion)"
        >
          <AtomsBaseImage :src="suggestion.image" alt="" class="h-11 w-11 shrink-0" />
          <span class="min-w-0 flex-1 truncate">{{ suggestion.title }}</span>
          <span class="shrink-0 font-semibold text-brand-dark">{{ formatPrice(suggestion.price) }}</span>
        </button>
      </li>
    </ul>
  </form>
</template>
