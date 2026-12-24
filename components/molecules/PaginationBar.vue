<script setup lang="ts">
const props = defineProps<{ totalPages: number }>()
const page = defineModel<number>('page', { required: true })

/** İlk, son ve geçerli sayfanın komşuları; aradaki boşluklar null'dır. */
const entries = computed<(number | null)[]>(() => {
  const visible = [1, page.value - 1, page.value, page.value + 1, props.totalPages].filter(
    (value) => value >= 1 && value <= props.totalPages,
  )
  const result: (number | null)[] = []
  let previous = 0
  for (const value of [...new Set(visible)].sort((a, b) => a - b)) {
    if (value - previous > 1) result.push(null)
    result.push(value)
    previous = value
  }
  return result
})
</script>

<template>
  <nav v-if="totalPages > 1" aria-label="Sayfalama" class="flex flex-wrap items-center justify-center gap-1.5">
    <AtomsBaseButton variant="secondary" size="sm" aria-label="Önceki sayfa" :disabled="page <= 1" @click="page -= 1">
      <AtomsBaseIcon name="chevron-left" class="!h-4 !w-4" />
    </AtomsBaseButton>
    <template v-for="(entry, index) in entries" :key="index">
      <span v-if="entry === null" class="px-1 text-slate-400">…</span>
      <AtomsBaseButton
        v-else
        size="sm"
        :variant="entry === page ? 'primary' : 'secondary'"
        :aria-label="`${entry}. sayfa`"
        :aria-current="entry === page ? 'page' : undefined"
        @click="page = entry"
      >
        {{ entry }}
      </AtomsBaseButton>
    </template>
    <AtomsBaseButton
      variant="secondary"
      size="sm"
      aria-label="Sonraki sayfa"
      :disabled="page >= totalPages"
      @click="page += 1"
    >
      <AtomsBaseIcon name="chevron-right" class="!h-4 !w-4" />
    </AtomsBaseButton>
  </nav>
</template>
