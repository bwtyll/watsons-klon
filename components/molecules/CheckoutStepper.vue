<script setup lang="ts">
withDefaults(
  defineProps<{
    /** Geçerli adımın sırası (0'dan başlar). */
    current: number
    steps?: string[]
  }>(),
  { steps: () => ['Adres', 'Kargo', 'Ödeme'] },
)
</script>

<template>
  <ol class="flex items-center justify-center gap-2 sm:gap-4" aria-label="Ödeme adımları">
    <li
      v-for="(step, index) in steps"
      :key="step"
      class="flex items-center gap-2 text-xs font-bold sm:text-sm"
      :class="index <= current ? 'text-brand-dark' : 'text-slate-500'"
      :aria-current="index === current ? 'step' : undefined"
    >
      <span v-if="index > 0" class="h-px w-4 bg-slate-300 sm:w-10" aria-hidden="true" />
      <span
        class="flex h-7 w-7 items-center justify-center rounded-full border"
        :class="index <= current ? 'border-brand bg-brand text-white' : 'border-slate-300 bg-white'"
      >
        <AtomsBaseIcon v-if="index < current" name="check" class="!h-4 !w-4" />
        <template v-else>{{ index + 1 }}</template>
      </span>
      {{ step }}
    </li>
  </ol>
</template>
