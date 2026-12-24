<script setup lang="ts">
import type { IconName } from '~/types/ui'

defineProps<{ name: IconName }>()

const paths: Record<IconName, string> = {
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM20 20l-4-4',
  cart: 'M5.500 7h13A1.500 1.500 0 0 1 20 8.500v11a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 19.500v-11A1.500 1.500 0 0 1 5.500 7ZM8.500 7V6a3.500 3.500 0 0 1 7 0v1M8.500 10.500a3.500 3.500 0 0 0 7 0',
  heart: 'M12 20s-7.5-4.6-9-9.2C1.9 7.3 4.2 4.5 7.3 4.500c2 0 3.7 1.1 4.7 2.9 1-1.8 2.7-2.9 4.7-2.9 3.1 0 5.4 2.8 4.3 6.300C19.5 15.4 12 20 12 20Z',
  user: 'M12 11.500a3.700 3.700 0 1 0 0-7.400 3.700 3.700 0 0 0 0 7.400ZM3 20v-1.500c0-2.300 4.200-4 9-4s9 1.700 9 4V20Z',
  menu: 'M4 6h16M4 12h16M4 18h16',
  close: 'M6 6l12 12M18 6 6 18',
  eye: 'M2 12s3.6-6.5 10-6.500S22 12 22 12s-3.6 6.5-10 6.500S2 12 2 12ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  trash: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5',
  check: 'M5 12.5 10 17.5 19 7',
  alert: 'M12 4 2.5 20h19L12 4ZM12 10v4M12 17h.01',
  info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 11v5M12 8h.01',
  filter: 'M4 6h16M7 12h10M10 18h4',
  'chevron-left': 'M15 5l-7 7 7 7',
  'chevron-right': 'M9 5l7 7-7 7',
  pin: 'M12 21s7-6.2 7-11.500A7 7 0 0 0 5 9.500C5 14.8 12 21 12 21ZM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  'chevron-down': 'M6 9l6 6 6-6',
  'chevron-up': 'M6 15l6-6 6 6',
  'cart-plus': 'M2 3h2.500l2.300 11.500h10.700L20 7H9.500M12.500 9.500v4M10.500 11.500h4M8.500 19.500h.01M16.500 19.500h.01',
  card: 'M3 6h18v12H3V6ZM3 10h18M6.500 14.500h4',
  store: 'M4 10v10h16V10M3 10l2-6h14l2 6a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0ZM10 20v-5h4v5',
  badge: 'M12 2.800l2.500 2 3.200-.2.9 3.100 2.600 1.900-1.200 3 1.200 3-2.600 1.900-.9 3.100-3.200-.2-2.500 2-2.500-2-3.200.2-.9-3.100-2.600-1.900 1.200-3-1.200-3 2.600-1.900.9-3.100 3.200.2ZM8.500 12.500l2.500 2.500 4.500-5',
  truck: 'M2 6h12v11H2V6ZM14 10h4l4 4v3h-8v-7ZM6.500 19.500h.01M17.500 19.500h.01',
  box: 'M3 8l9-5 9 5v8l-9 5-9-5V8ZM3 8l9 5 9-5M12 13v8',
}
</script>

<template>
  <svg
    viewBox="0 0 24 24"
    class="h-5 w-5 shrink-0"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path :d="paths[name]" />
  </svg>
</template>
