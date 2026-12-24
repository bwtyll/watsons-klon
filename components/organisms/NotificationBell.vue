<script setup lang="ts">
/** Header'daki sayılı bildirim zili; kampanyaları bildirim olarak listeler. */
const catalog = useCatalogMeta()
const route = useRoute()
const open = ref(false)
const seen = useState<boolean>('notifications-seen', () => false)

function toggle(): void {
  open.value = !open.value
  if (open.value) seen.value = true
}

function onFocusOut(event: FocusEvent): void {
  const container = event.currentTarget as HTMLElement
  if (!container.contains(event.relatedTarget as Node | null)) open.value = false
}

watch(() => route.fullPath, () => {
  open.value = false
})
</script>

<template>
  <div class="relative lg:mr-4" @focusout="onFocusOut" @keydown.esc="open = false">
    <button type="button" class="relative block h-10 w-10" :aria-expanded="open" aria-label="Bildirimler" @click="toggle">
      <svg viewBox="0 0 40 40" class="h-10 w-10 origin-[60%_20%] motion-safe:animate-[ring_5s_ease-in-out_infinite]" aria-hidden="true">
        <defs>
          <linearGradient id="bell-body" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#f58abf" /><stop offset=".45" stop-color="#dc3f8d" /><stop offset="1" stop-color="#a81f63" />
          </linearGradient>
          <radialGradient id="bell-clapper" cx=".35" cy=".3" r=".8">
            <stop offset="0" stop-color="#f9a3cc" /><stop offset="1" stop-color="#b3246b" />
          </radialGradient>
        </defs>
        <g fill="none" stroke="#dc3f8d" stroke-width="1.600" stroke-linecap="round">
          <path d="M6.500 20.500q-2.600 4.300 0 9" /><path d="M2.800 18.500q-3.600 6.300 0 13" opacity=".7" />
        </g>
        <g transform="rotate(28 24 22)">
          <circle cx="24" cy="33.500" r="3.600" fill="url(#bell-clapper)" />
          <circle cx="24" cy="7.800" r="2.400" fill="url(#bell-clapper)" />
          <path d="M24 9c6 0 9 4.500 9 10.500 0 5 1.200 7.500 3 9.500 1.200 1.400.4 3.500-1.500 3.500h-21c-1.900 0-2.700-2.100-1.500-3.500 1.800-2 3-4.500 3-9.500C15 13.500 18 9 24 9Z" fill="url(#bell-body)" />
          <path d="M19.200 13.500c-1.500 2-1.800 4.300-1.800 7.500" fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round" opacity=".6" />
          <path d="M12.500 29.700h23" stroke="#8f1753" stroke-width="1" opacity=".35" />
        </g>
      </svg>
      <span v-if="!seen && catalog.campaigns.length" class="absolute -right-0.5 -top-1 h-5 w-5 rounded-full bg-[red] text-center text-xs leading-5 text-white">
        {{ catalog.campaigns.length }}
      </span>
    </button>

    <Transition name="drop">
      <div v-if="open" class="absolute right-[-90px] top-full z-20 mt-2 w-72 rounded-lg border border-slate-200 bg-white p-4 shadow-xl sm:right-0" role="region" aria-label="Bildirimler">
        <p class="font-semibold text-ink">Bildirimler</p>
        <ul class="mt-2 divide-y divide-slate-200">
          <li v-for="campaign in catalog.campaigns" :key="campaign.id">
            <NuxtLink to="/campaigns" class="block py-2.5 text-sm hover:text-brand-dark">
              <span class="block font-medium">{{ campaign.title }}</span>
              <span class="text-muted">{{ campaign.subtitle }}</span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </Transition>
  </div>
</template>
