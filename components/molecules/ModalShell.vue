<script setup lang="ts">
const props = defineProps<{ open: boolean; title: string }>()
const emit = defineEmits<{ close: [] }>()

const panel = useTemplateRef<HTMLElement>('panel')
useDialog(() => props.open, panel, () => emit('close'))
</script>

<template>
  <Teleport to="body">
    <Transition name="overlay">
    <div
      v-if="open"
      class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
      @click.self="emit('close')"
    >
      <section
        ref="panel"
        role="dialog"
        data-side="center"
        aria-modal="true"
        :aria-label="title"
        tabindex="-1"
        class="max-h-full w-full max-w-lg overflow-y-auto rounded-lg bg-white p-6 shadow-xl outline-none"
      >
        <div class="mb-4 flex items-start justify-between gap-4">
          <h2 class="text-lg font-semibold text-slate-900">{{ title }}</h2>
          <button
            type="button"
            class="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
            aria-label="Pencereyi kapat"
            @click="emit('close')"
          >
            <AtomsBaseIcon name="close" />
          </button>
        </div>
        <slot />
      </section>
    </div>
    </Transition>
  </Teleport>
</template>
