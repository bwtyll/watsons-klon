<script setup lang="ts">
const ui = useUiStore()
</script>

<template>
  <TransitionGroup
    tag="div"
    name="toast"
    class="pointer-events-none fixed inset-x-4 bottom-24 z-[60] flex flex-col gap-2 sm:left-auto sm:w-80"
    role="status"
    aria-live="polite"
  >
    <MoleculesToastItem
      v-for="toast in ui.toasts"
      :key="toast.id"
      :toast="toast"
      class="pointer-events-auto"
      @dismiss="ui.dismissToast(toast.id)"
    />
  </TransitionGroup>
</template>
