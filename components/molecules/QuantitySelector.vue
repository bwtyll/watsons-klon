<script setup lang="ts">
const props = withDefaults(defineProps<{ min?: number; max?: number; size?: 'md' | 'lg' }>(), { min: 1, max: 99, size: 'md' })
const quantity = defineModel<number>({ required: true })

function change(step: number): void {
  quantity.value = Math.min(props.max, Math.max(props.min, quantity.value + step))
}
</script>

<template>
  <div class="inline-flex items-center border" :class="size === 'lg' ? 'h-[52px] w-[142px] justify-between rounded-lg border-slate-200 bg-slate-100' : 'rounded-md border-slate-300 bg-white'" role="group" aria-label="Adet">
    <AtomsBaseButton
      variant="ghost"
      size="sm"
      aria-label="Adet azalt"
      :disabled="quantity <= min"
      @click="change(-1)"
    >
      <AtomsBaseIcon name="minus" class="!h-4 !w-4" />
    </AtomsBaseButton>
    <span class="min-w-8 text-center font-semibold text-slate-900" :class="size === 'lg' ? 'text-lg' : 'text-sm'" aria-live="polite">{{ quantity }}</span>
    <AtomsBaseButton
      variant="ghost"
      size="sm"
      aria-label="Adet artır"
      :disabled="quantity >= max"
      @click="change(1)"
    >
      <AtomsBaseIcon name="plus" class="!h-4 !w-4" />
    </AtomsBaseButton>
  </div>
</template>
