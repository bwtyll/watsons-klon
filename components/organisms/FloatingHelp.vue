<script setup lang="ts">
/** Sağ altta duran yukarı çık düğmesi ve yardım karakteri. */
const scrolled = ref(false)
const dismissed = ref(false)
const greeting = ref(false)
const route = useRoute()
/** Sepet ve ödemede tutarların ve düğmelerin üstüne gelmesin. */
const hidden = computed(() => ['/cart', '/checkout', '/order-confirmation'].includes(route.path))
let timers: ReturnType<typeof setTimeout>[] = []

function onScroll(): void {
  scrolled.value = window.scrollY > 500
}

function toTop(): void {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  timers = [
    setTimeout(() => {
      greeting.value = true
    }, 4000),
    setTimeout(() => {
      greeting.value = false
    }, 11000),
  ]
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  timers.forEach(clearTimeout)
})
</script>

<template>
  <div v-if="!hidden" class="fixed bottom-3.5 right-3 z-20 flex flex-col items-end gap-2 sm:right-6">
    <Transition name="drop">
      <button
        v-if="scrolled"
        type="button"
        class="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-lg transition hover:bg-brand hover:text-white"
        aria-label="Sayfanın başına dön"
        @click="toTop"
      >
        <AtomsBaseIcon name="chevron-up" />
      </button>
    </Transition>

    <div v-if="!dismissed" class="group relative">
      <button
        type="button"
        class="absolute -right-1.5 -top-2 z-10 p-0.5 text-brand-dark"
        aria-label="Yardım simgesini gizle"
        @click="dismissed = true"
      >
        <svg viewBox="0 0 12 12" class="h-2.5 w-2.5" stroke="currentColor" stroke-width="3.500" aria-hidden="true"><path d="M1.500 1.500l9 9M10.500 1.500l-9 9" /></svg>
      </button>
      <span
        class="pointer-events-none absolute bottom-full right-0 mb-3 hidden w-max rounded-2xl rounded-br-none border border-brand bg-white px-3 py-2 text-xs leading-5 text-brand-dark shadow transition-opacity duration-300 group-hover:opacity-100 sm:block"
        :class="greeting ? 'opacity-100' : 'opacity-0'"
      >
        Merhaba!<br />Destek için hazırım, hadi tıklayın.
      </span>
      <NuxtLink to="/faq" class="block" aria-label="Yardım ve SSS">
        <!-- Başka bir karakter için bu dosyayı aynı adla değiştirmek yeterlidir. -->
        <img src="/images/yardim-botu.png" alt="" width="84" height="84" class="h-14 w-14 object-contain motion-safe:animate-[float_3s_ease-in-out_infinite] sm:h-[84px] sm:w-[84px]" />
      </NuxtLink>
    </div>
  </div>
</template>
