<script setup lang="ts">
import type { Brand } from '~/types/catalog'

defineProps<{ brands: Brand[] }>()

const looks = [
  'bg-white text-brand-dark', 'bg-ink text-white', 'bg-pink-100 text-pink-700', 'bg-lime-200 text-lime-900',
  'bg-blue-900 text-white', 'bg-orange-100 text-orange-700', 'bg-white text-rose-600', 'bg-emerald-800 text-white',
]
</script>

<template>
  <MoleculesSlideRail label="Markalar" list-class="gap-2 px-1 py-1 lg:pl-12 lg:gap-[3px] xl:gap-4">
    <li v-for="(brand, index) in brands" :key="brand.id" class="snap-start">
      <NuxtLink
        :to="`/brand/${brand.slug}`"
        class="block rounded-full bg-gradient-to-br from-lime-500 via-brand to-sky-600 p-[3px] transition duration-300 hover:-translate-y-1 hover:shadow-lg"
      >
        <span class="block rounded-full bg-white p-[2px]">
          <img
            v-if="brand.photo"
            :src="brand.photo"
            :alt="brand.name"
            class="h-[60px] w-[60px] rounded-full object-cover sm:h-[88px] sm:w-[88px]"
          />
          <span
            v-else
            class="flex h-[60px] w-[60px] items-center justify-center rounded-full px-1 text-center font-display text-[10px] font-bold leading-tight sm:h-[88px] sm:w-[88px] sm:text-[13px]"
            :class="looks[index % looks.length]"
          >{{ brand.name }}</span>
        </span>
      </NuxtLink>
    </li>
  </MoleculesSlideRail>
</template>
