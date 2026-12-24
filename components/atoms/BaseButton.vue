<script setup lang="ts">
import { NuxtLink } from '#components'

const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
    size?: 'sm' | 'md' | 'lg'
    type?: 'button' | 'submit'
    /** Verilirse düğme, bağlantı olarak çizilir. */
    to?: string
    block?: boolean
    loading?: boolean
    disabled?: boolean
  }>(),
  { variant: 'primary', size: 'md', type: 'button', to: undefined },
)

const variants = {
  primary: 'bg-brand-dark text-white hover:bg-brand-deep',
  secondary: 'border border-slate-300 bg-white text-slate-700 hover:border-brand hover:text-brand-dark',
  ghost: 'text-brand-dark hover:bg-brand/10',
  danger: 'border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100',
}

const sizes = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
}

const bindings = computed(() =>
  props.to ? { to: props.to } : { type: props.type, disabled: props.disabled || props.loading },
)
</script>

<template>
  <component
    :is="to ? NuxtLink : 'button'"
    v-bind="bindings"
    class="inline-flex items-center justify-center gap-2 rounded-md font-medium transition active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-50"
    :class="[variants[variant], sizes[size], block && 'w-full']"
    :aria-busy="loading || undefined"
  >
    <span
      v-if="loading"
      class="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
      aria-hidden="true"
    />
    <slot />
  </component>
</template>
