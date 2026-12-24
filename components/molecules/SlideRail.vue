<script setup lang="ts">
/** Oklarla veya parmakla kaydırılan yatay şerit. İçine <li> öğeleri alır. */
defineProps<{ label: string; listClass?: string }>()

const list = useTemplateRef<HTMLElement>('list')
const canPrev = ref(false)
const canNext = ref(false)

function update(): void {
  const el = list.value
  if (!el) return
  canPrev.value = el.scrollLeft > 4
  canNext.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 4
}

function move(direction: 1 | -1): void {
  list.value?.scrollBy({ left: direction * list.value.clientWidth * 0.8, behavior: 'smooth' })
}

let observer: ResizeObserver | undefined
onMounted(() => {
  update()
  if (!list.value) return
  observer = new ResizeObserver(update)
  observer.observe(list.value)
})
onBeforeUnmount(() => observer?.disconnect())

const arrowClass =
  'absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-md transition hover:bg-brand hover:text-white'
</script>

<template>
  <div class="relative" role="group" :aria-label="label">
    <ul
      ref="list"
      class="no-scrollbar flex snap-x snap-proximity overflow-x-auto"
      :class="listClass ?? 'gap-2.5'"
      @scroll.passive="update"
    >
      <slot />
    </ul>
    <button v-if="canPrev" type="button" :class="[arrowClass, 'left-1']" aria-label="Geri kaydır" @click="move(-1)">
      <AtomsBaseIcon name="chevron-left" />
    </button>
    <button v-if="canNext" type="button" :class="[arrowClass, 'right-1']" aria-label="İleri kaydır" @click="move(1)">
      <AtomsBaseIcon name="chevron-right" />
    </button>
  </div>
</template>
