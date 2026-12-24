<script setup lang="ts">
import type { Banner } from '~/types/catalog'

const INTERVAL_MS = 5000
const SWIPE_PX = 40

const props = defineProps<{ slides: Banner[] }>()

const current = ref(0)
const paused = ref(false)
let timer: ReturnType<typeof setInterval> | undefined
let touchStart = 0

function show(index: number): void {
  const count = props.slides.length
  if (count > 0) current.value = (index + count) % count
}

function onTouchStart(event: TouchEvent): void {
  touchStart = event.changedTouches[0]?.clientX ?? 0
}

function onTouchEnd(event: TouchEvent): void {
  const distance = (event.changedTouches[0]?.clientX ?? 0) - touchStart
  if (Math.abs(distance) > SWIPE_PX) show(current.value + (distance < 0 ? 1 : -1))
}

onMounted(() => {
  // Hareketi azaltmayı seçen kullanıcıda slaytlar yalnız elle değişir.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  timer = setInterval(() => {
    if (!paused.value) show(current.value + 1)
  }, INTERVAL_MS)
})
onBeforeUnmount(() => clearInterval(timer))

const arrowClass =
  'absolute top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-md transition hover:bg-brand hover:text-white md:flex'
</script>

<template>
  <section
    v-if="slides.length"
    aria-roledescription="carousel"
    aria-label="Öne çıkan kampanyalar"
    class="relative"
    @mouseenter="paused = true"
    @mouseleave="paused = false"
    @focusin="paused = true"
    @focusout="paused = false"
  >
    <div class="overflow-hidden rounded-lg" @touchstart.passive="onTouchStart" @touchend.passive="onTouchEnd">
      <div class="flex transition-transform duration-700 ease-out" :style="{ transform: `translateX(-${current * 100}%)` }">
        <div
          v-for="(slide, index) in slides"
          :key="slide.id"
          class="aspect-[16/10] w-full shrink-0 sm:aspect-[1425/550]"
          :inert="index !== current"
        >
          <MoleculesPromoBanner :banner="slide" :priority="index === 0" />
        </div>
      </div>
    </div>

    <template v-if="slides.length > 1">
      <button type="button" :class="[arrowClass, 'left-3']" aria-label="Önceki kampanya" @click="show(current - 1)">
        <AtomsBaseIcon name="chevron-left" />
      </button>
      <button type="button" :class="[arrowClass, 'right-3']" aria-label="Sonraki kampanya" @click="show(current + 1)">
        <AtomsBaseIcon name="chevron-right" />
      </button>
      <div class="mt-3 flex justify-center gap-1.5">
        <button
          v-for="(slide, index) in slides"
          :key="slide.id"
          type="button"
          class="h-1.5 rounded-sm transition-all duration-300"
          :class="index === current ? 'w-8 bg-brand' : 'w-4 bg-slate-300 hover:bg-slate-400'"
          :aria-label="`${index + 1}. kampanyayı göster`"
          :aria-current="index === current"
          @click="show(index)"
        />
      </div>
    </template>
  </section>
</template>
