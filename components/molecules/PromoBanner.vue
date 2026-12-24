<script setup lang="ts">
import type { Banner } from '~/types/catalog'

/** Ana sayfadaki reklam kutusu. Yerleşimi banner.placement belirler. */
const props = defineProps<{
  banner: Banner
  /** Sayfa açılınca görünen ilk afiş; tarayıcı önce onu indirir. */
  priority?: boolean
}>()

const vertical = computed(() => ['tile', 'card'].includes(props.banner.placement))
const titleSize = {
  tile: 'text-[9px] sm:text-sm lg:text-lg',
  card: 'text-xl sm:text-2xl',
  promo: 'text-lg sm:text-2xl xl:text-3xl',
  wide: 'text-lg sm:text-2xl',
  hero: 'text-2xl sm:text-4xl xl:text-5xl',
  strip: 'text-xl',
}

/** Görsellerin kenar boşluğu saydamdır; yan yana dururken üst üste bindirilir. */
function imageClass(index: number): string {
  const count = props.banner.images.length
  if (count === 1) return 'w-full'
  const width = count === 2 ? 'w-[66%]' : 'w-[48%]'
  if (index === 0) return width
  return `${width} ${count === 2 ? '-ml-[28%]' : '-ml-[20%]'}`
}
</script>

<template>
  <NuxtLink
    :to="banner.targetUrl"
    :aria-label="banner.photo ? `${banner.title} ${banner.subtitle}`.trim() : undefined"
    class="group relative flex h-full w-full overflow-hidden"
    :class="[
      bannerThemes[banner.theme],
      vertical ? 'flex-col' : 'items-center',
      banner.placement === 'tile' ? 'rounded-md' : 'rounded-lg',
    ]"
  >
    <img
      v-if="banner.photo"
      :src="banner.photo"
      alt=""
      class="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
    />
    <template v-else>
    <template v-if="banner.background">
      <img
        :src="banner.background"
        alt=""
        :fetchpriority="priority ? 'high' : 'low'"
        :loading="priority ? 'eager' : 'lazy'"
        class="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
      />
      <span class="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" aria-hidden="true" />
    </template>
    <template v-else>
    <span class="absolute -bottom-1/4 -left-[10%] aspect-square w-1/2 rounded-full bg-white/10" aria-hidden="true" />
    <span class="absolute -right-[8%] -top-1/3 aspect-square w-2/5 rounded-full bg-white/10" aria-hidden="true" />
    </template>

    <span
      class="relative z-10 flex flex-col"
      :class="[
        vertical ? 'items-center text-center' : 'w-[52%] shrink-0 items-start pl-[6%]',
        banner.placement === 'tile' ? 'px-1 pt-[8%]' : vertical ? 'px-4 pt-8' : 'gap-2 sm:gap-3',
      ]"
    >
      <span class="font-display font-bold leading-tight drop-shadow" :class="titleSize[banner.placement]">{{ banner.title }}</span>
      <span
        v-if="banner.subtitle"
        class="font-medium"
        :class="banner.placement === 'hero' ? 'text-sm sm:text-xl' : 'text-xs sm:text-base'"
      >{{ banner.subtitle }}</span>
      <span
        v-if="banner.placement !== 'tile'"
        class="mt-1 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-ink transition group-hover:bg-ink group-hover:text-white sm:px-5 sm:py-2 sm:text-sm"
      >{{ banner.cta }}</span>
    </span>

    <span
      v-if="!banner.background"
      class="relative flex min-h-0 min-w-0 flex-1 items-end justify-center"
      :class="vertical ? 'w-full px-[6%] pb-[2%]' : 'h-full py-[3%] pr-[3%]'"
    >
      <img
        v-for="(image, index) in banner.images"
        :key="image"
        :src="image"
        alt=""
        loading="lazy"
        class="h-full min-h-0 shrink-0 object-contain object-bottom transition duration-500 group-hover:scale-105"
        :class="imageClass(index)"
      />
    </span>
    </template>
  </NuxtLink>
</template>
