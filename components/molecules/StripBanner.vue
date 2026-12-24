<script setup lang="ts">
import type { Banner } from '~/types/catalog'

/** Kategori sayfasının üstündeki ince, geniş afiş. */
defineProps<{ banner: Banner }>()
</script>

<template>
  <div class="relative h-full w-full overflow-hidden" :class="bannerThemes[banner.theme]">
    <img v-if="banner.photo" :src="banner.photo" :alt="`${banner.title} ${banner.subtitle}`" class="h-full w-full object-cover" />
    <div v-else class="flex h-full items-center justify-between gap-4 pl-[4%]">
      <p class="shrink-0 font-display leading-tight">
        <span class="block text-lg font-bold drop-shadow sm:text-2xl xl:text-3xl">{{ banner.title }}</span>
        <span class="block text-xs font-medium sm:text-sm xl:text-base">{{ banner.subtitle }}</span>
      </p>
      <span class="relative mr-[3%] flex h-full items-end" aria-hidden="true">
        <span class="absolute inset-x-0 -top-1/3 bottom-0 rounded-full bg-white/25" />
        <img
          v-for="image in banner.images"
          :key="image"
          :src="image"
          alt=""
          class="relative -mx-2 h-[96%] w-16 origin-bottom scale-[1.300] object-contain object-bottom last:hidden sm:w-24 sm:last:block"
        />
      </span>
    </div>
  </div>
</template>
