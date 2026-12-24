<script setup lang="ts">
import type { SelectOption } from '~/types/ui'

withDefaults(
  defineProps<{
    label: string
    /** 'textarea' ve 'select' dışındaki değerler input tipidir. */
    type?: string
    error?: string
    hint?: string
    required?: boolean
    options?: SelectOption[]
  }>(),
  { type: 'text', error: '', hint: '', options: () => [] },
)

// class dış kutuya; placeholder, autocomplete, maxlength gibi nitelikler asıl alana gider.
defineOptions({ inheritAttrs: false })
const attrs = useAttrs()
const controlAttrs = computed(() => {
  const { class: _class, ...rest } = attrs
  return rest
})

const model = defineModel<string>({ default: '' })
const id = useId()
</script>

<template>
  <div :class="$attrs.class">
    <AtomsBaseLabel :for="id" :required="required">{{ label }}</AtomsBaseLabel>
    <AtomsBaseTextarea
      v-if="type === 'textarea'"
      :id="id"
      v-model="model"
      v-bind="controlAttrs"
      :invalid="Boolean(error)"
      :aria-required="required || undefined"
      :aria-describedby="error || hint ? `${id}-note` : undefined"
    />
    <AtomsBaseSelect
      v-else-if="type === 'select'"
      :id="id"
      v-model="model"
      v-bind="controlAttrs"
      :options="options"
      :invalid="Boolean(error)"
      :aria-required="required || undefined"
      :aria-describedby="error || hint ? `${id}-note` : undefined"
    />
    <AtomsBaseInput
      v-else
      :id="id"
      v-model="model"
      v-bind="controlAttrs"
      :type="type"
      :invalid="Boolean(error)"
      :aria-required="required || undefined"
      :aria-describedby="error || hint ? `${id}-note` : undefined"
    />
    <p
      v-if="error || hint"
      :id="`${id}-note`"
      class="mt-1 text-xs"
      :class="error ? 'font-semibold text-rose-600' : 'text-slate-500'"
    >
      {{ error || hint }}
    </p>
  </div>
</template>
