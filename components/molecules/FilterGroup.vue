<script setup lang="ts">
export interface FilterOption {
  value: string
  label: string
  count?: number
}

/** Başlığından açılıp kapanan, onay kutulu filtre bölümü. */
const props = defineProps<{ title: string; options: FilterOption[]; searchable?: boolean }>()
/** Seçili değerler. */
const selected = defineModel<string[]>({ default: () => [] })

const open = ref(true)
const term = ref('')
const panelId = useId()

const visible = computed(() => {
  const text = term.value.trim().toLocaleLowerCase('tr')
  return props.options.filter(({ label }) => label.toLocaleLowerCase('tr').includes(text))
})

function toggle(value: string, checked: boolean): void {
  selected.value = checked ? [...selected.value, value] : selected.value.filter((entry) => entry !== value)
}
</script>

<template>
  <section>
    <h3>
      <button
        type="button"
        class="flex w-full items-center justify-between py-1 text-left text-base text-ink hover:text-brand-dark"
        :aria-expanded="open"
        :aria-controls="panelId"
        @click="open = !open"
      >
        {{ title }}
        <AtomsBaseIcon name="chevron-up" class="!h-4 !w-4 transition-transform" :class="open ? '' : 'rotate-180'" />
      </button>
    </h3>
    <div v-show="open" :id="panelId" class="mt-3">
      <slot>
        <div v-if="searchable" class="relative mb-4">
          <AtomsBaseInput v-model="term" type="search" class="!rounded-md !py-2.5 !pr-10" :placeholder="`${title} ara`" :aria-label="`${title} ara`" />
          <AtomsBaseIcon name="search" class="pointer-events-none absolute right-3 top-3 !h-4 !w-4" />
        </div>
        <div class="max-h-52 space-y-2 overflow-y-auto pr-1">
          <AtomsBaseCheckbox
            v-for="option in visible"
            :key="option.value"
            :model-value="selected.includes(option.value)"
            @update:model-value="toggle(option.value, $event)"
          >
            {{ option.label }}<template v-if="option.count !== undefined">&nbsp; ({{ option.count }})</template>
          </AtomsBaseCheckbox>
          <p v-if="visible.length === 0" class="text-sm text-muted">Sonuç yok.</p>
        </div>
      </slot>
    </div>
  </section>
</template>
