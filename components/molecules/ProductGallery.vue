<script setup lang="ts">
/** Büyük ürün görseli, ileri/geri düğmeleri ve küçük görseller. */
const props = defineProps<{ images: string[]; alt: string }>()

const index = ref(0)
const current = computed(() => props.images[index.value] ?? '')

function move(step: number): void {
  index.value = (index.value + step + props.images.length) % props.images.length
}

const arrowClass =
  'absolute top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow sm:opacity-0 sm:transition sm:focus:opacity-100 sm:group-hover:opacity-100 hover:text-brand-dark'
</script>

<template>
  <div role="group" aria-label="Ürün görselleri" class="min-w-0 space-y-3">
    <div class="group relative">
      <AtomsBaseImage
        :key="current"
        :src="current"
        :alt="`${alt}, görsel ${index + 1} / ${images.length}`"
        class="aspect-square w-full rounded-md"
      />
      <template v-if="images.length > 1">
        <button type="button" :class="[arrowClass, 'left-3']" aria-label="Önceki görsel" @click="move(-1)">
          <AtomsBaseIcon name="chevron-left" />
        </button>
        <button type="button" :class="[arrowClass, 'right-3']" aria-label="Sonraki görsel" @click="move(1)">
          <AtomsBaseIcon name="chevron-right" />
        </button>
      </template>
    </div>
    <div v-if="images.length > 1" class="flex justify-center gap-2">
      <button
        v-for="(image, position) in images"
        :key="image"
        type="button"
        class="w-[68px] overflow-hidden rounded-lg border-2"
        :class="position === index ? 'border-brand' : 'border-slate-200 hover:border-slate-400'"
        :aria-label="`${position + 1}. görseli göster`"
        :aria-pressed="position === index"
        @click="index = position"
      >
        <AtomsBaseImage :src="image" alt="" class="aspect-square w-full" />
      </button>
    </div>
  </div>
</template>
