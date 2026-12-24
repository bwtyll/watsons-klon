<script setup lang="ts">
/** Yılbaşı döneminde sayfanın üstünden süzülen kar taneleri. Tıklamayı engellemez. */
const flakes = Array.from({ length: 14 }, (_, index) => ({
  left: `${(index * 37) % 100}%`,
  fontSize: `${12 + ((index * 5) % 12)}px`,
  animationDuration: `${14 + ((index * 7) % 13)}s`,
  animationDelay: `-${(index * 11) % 23}s`,
}))
</script>

<template>
  <div class="pointer-events-none fixed inset-0 z-20 overflow-hidden motion-reduce:hidden" aria-hidden="true">
    <span
      v-for="(flake, index) in flakes"
      :key="index"
      class="absolute top-0 animate-[snow_linear_infinite] text-sky-200/80"
      :style="flake"
    >❄</span>
  </div>
</template>
