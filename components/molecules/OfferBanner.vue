<script setup lang="ts">
import type { Banner } from '~/types/catalog'

/**
 * Bir yanında kampanya başlığı, öbür yanında fiyatlı ürünler olan reklam kutusu.
 * Ölçüler kutunun genişliğine (cqw) bağlıdır; kutu küçülünce içerik taşmaz, birlikte küçülür.
 */
const props = defineProps<{ banner: Banner }>()

const vertical = computed(() => props.banner.placement === 'card')
</script>

<template>
  <NuxtLink
    :to="banner.targetUrl"
    :aria-label="`${banner.title} ${banner.subtitle}`.trim()"
    class="group block h-full w-full overflow-hidden rounded-lg [container-type:inline-size]"
  >
    <img v-if="banner.photo" :src="banner.photo" alt="" class="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]" />

    <span v-else class="flex h-full w-full" :class="vertical ? 'flex-col' : ''">
      <span
        class="relative flex shrink-0 flex-col items-center justify-center overflow-hidden text-center font-display"
        :class="[bannerThemes[banner.theme], vertical ? 'h-[46%] w-full gap-[4cqw] p-[5cqw]' : 'h-full w-[43%] gap-[2.200cqw] p-[2.500cqw]']"
      >
        <span class="absolute inset-[2.500%] rounded-[2cqw] border border-white/40 shadow-[0_0_18px_rgba(255,255,255,.35)]" aria-hidden="true" />
        <span class="relative font-semibold leading-tight" :class="vertical ? 'text-[8.500cqw]' : banner.placement === 'promo' ? 'text-[3.300cqw] uppercase' : 'text-[4.600cqw]'">{{ banner.title }}</span>
        <span
          class="relative font-extrabold leading-none"
          :class="vertical ? 'text-[4.600cqw]' : '-rotate-3 text-[4.800cqw] uppercase text-yellow-300 [text-shadow:0_.4cqw_0_#7a0a12]'"
        >{{ banner.subtitle }}</span>
        <span
          class="relative rounded-full bg-black/80 font-sans font-semibold text-white"
          :class="vertical ? 'px-[4cqw] py-[1.800cqw] text-[4cqw]' : 'px-[2cqw] py-[1cqw] text-[1.900cqw]'"
        >WATSONS10 ile %10 indirim</span>
      </span>

      <span
        class="relative flex min-h-0 min-w-0 flex-1 bg-white"
        :class="vertical
          ? 'items-stretch gap-[1cqw] px-[2cqw] pb-[2cqw] pt-[3cqw]'
          : 'items-stretch gap-[1cqw] border-y-[1.200cqw] border-r-[1.200cqw] border-lime-200 px-[1.500cqw] pb-[1cqw] pt-[2cqw]'"
      >
        <span
          v-for="(product, index) in banner.products"
          :key="product.id"
          class="flex min-w-0 flex-1 flex-col text-center leading-tight text-ink"
          :class="index % 2 === 0 ? '' : vertical ? 'pt-[5cqw]' : 'pt-[2.500cqw]'"
        >
          <span class="truncate font-display font-bold" :class="vertical ? 'text-[2.900cqw]' : 'text-[1.800cqw]'">{{ product.brandName }}</span>
          <span class="line-clamp-2" :class="vertical ? 'text-[2.900cqw]' : 'text-[1.700cqw]'">{{ product.title }}</span>
          <span class="whitespace-nowrap font-display font-black tracking-tight text-sale" :class="vertical ? 'text-[4.400cqw]' : 'text-[2.900cqw]'">{{ formatPrice(product.price) }}</span>
          <span class="relative mt-[1cqw] min-h-0 flex-1">
            <img :src="product.image" alt="" loading="lazy" class="absolute inset-0 h-full w-full origin-bottom scale-[1.400] object-contain object-bottom transition duration-500 group-hover:scale-150" />
          </span>
        </span>
      </span>
    </span>
  </NuxtLink>
</template>
