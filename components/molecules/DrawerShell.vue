<script setup lang="ts">
const props = withDefaults(defineProps<{ open: boolean; title: string; side?: 'left' | 'right' }>(), {
  side: 'right',
})
const emit = defineEmits<{ close: [] }>()

const panel = useTemplateRef<HTMLElement>('panel')
useDialog(() => props.open, panel, () => emit('close'))
</script>

<template>
  <Teleport to="body">
    <Transition name="overlay">
    <div
      v-if="open"
      class="fixed inset-0 z-50 flex bg-slate-950/50"
      :class="side === 'right' && 'justify-end'"
      @click.self="emit('close')"
    >
      <aside
        ref="panel"
        role="dialog"
        :data-side="side"
        aria-modal="true"
        :aria-label="title"
        tabindex="-1"
        class="flex h-full w-full max-w-[min(90vw,26rem)] flex-col bg-white shadow-2xl outline-none"
      >
        <div class="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 class="text-base font-semibold text-slate-900">{{ title }}</h2>
          <button
            type="button"
            class="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
            aria-label="Paneli kapat"
            @click="emit('close')"
          >
            <AtomsBaseIcon name="close" />
          </button>
        </div>
        <div class="flex-1 overflow-y-auto p-5"><slot /></div>
        <div v-if="$slots.footer" class="border-t border-slate-200 p-5"><slot name="footer" /></div>
      </aside>
    </div>
    </Transition>
  </Teleport>
</template>
