<script setup lang="ts">
import type { SearchSuggestion } from '~/types/catalog'

const route = useRoute()
const ui = useUiStore()
const catalog = useCatalogMeta()
const { itemCount } = useCart()
const { count: favoriteCount } = useFavorites()
const { user, isAuthenticated } = useAuth()

const query = ref(typeof route.query.q === 'string' ? route.query.q : '')
watch(
  () => route.query.q,
  (value) => {
    query.value = typeof value === 'string' ? value : ''
  },
)

const debouncedQuery = useDebounce(query, 250)
const suggestions = ref<SearchSuggestion[]>([])
watch(debouncedQuery, async (value) => {
  const text = value.trim()
  if (text.length < 2) {
    suggestions.value = []
    return
  }
  const result = await catalog.fetchSuggestions(text).catch(() => [])
  // Geç gelen eski yanıt, yeni aramanın önerilerini ezmesin.
  if (debouncedQuery.value.trim() === text) suggestions.value = result
})

function search(): void {
  const q = query.value.trim()
  if (q) void navigateTo({ path: '/search', query: { q } })
}

const openMenu = ref('')
let closeTimer: ReturnType<typeof setTimeout> | undefined

/** Menü fareyle geçerken titremesin diye kısa bir gecikmeyle kapanır. */
function openPanel(name: string): void {
  clearTimeout(closeTimer)
  openMenu.value = name
}

function closePanel(delay = 0): void {
  clearTimeout(closeTimer)
  closeTimer = setTimeout(() => {
    openMenu.value = ''
  }, delay)
}

watch(() => route.fullPath, () => closePanel())
onBeforeUnmount(() => clearTimeout(closeTimer))

const panelCategories = computed(() =>
  openMenu.value === 'all' ? catalog.categories : catalog.categories.filter(({ slug }) => slug === openMenu.value),
)

const actionClass = 'relative flex items-center gap-2 rounded-md p-1.5 text-base text-ink transition hover:text-brand-dark'
const countClass =
  'absolute left-4 top-0 min-w-[18px] rounded-full bg-brand px-1 text-center text-[10px] font-extrabold leading-[18px] text-white'
const navClass = 'flex h-14 items-center whitespace-nowrap px-1 text-[13px] text-ink transition hover:bg-brand-mint xl:px-2 xl:text-sm hover:text-brand-dark'
</script>

<template>
  <!-- Üst şerit sayfayla birlikte kayar; yalnız header ekranda kalır. -->
  <div class="bg-brand text-sm text-white">
    <div class="mx-auto flex max-w-site items-center justify-between gap-4 px-4 py-[10.500px]">
      <NuxtLink to="/campaigns" class="truncate hover:underline">Sepette %10 indirim için kupon kodu: WATSONS10</NuxtLink>
      <div class="hidden shrink-0 items-center gap-4 sm:flex">
        <NuxtLink to="/faq" class="hover:underline">Yardım</NuxtLink>
        <span class="h-4 w-px bg-white/70" aria-hidden="true" />
        <NuxtLink to="/campaigns" class="hover:underline">Kampanyalar</NuxtLink>
      </div>
    </div>
  </div>

  <header class="sticky top-0 z-30 border-b border-slate-200 bg-white" @keydown.esc="closePanel()">
    <div class="mx-auto grid max-w-site grid-cols-[1fr_auto_1fr] items-center gap-x-3 gap-y-2 px-4 py-2.5 lg:grid-cols-[auto_minmax(0,562px)_1fr] lg:gap-x-2 lg:px-2.5 xl:gap-x-20">
      <button
        type="button"
        class="justify-self-start rounded-md p-1 text-ink hover:text-brand-dark lg:hidden"
        aria-label="Menüyü aç"
        @click="ui.mobileMenuOpen = true"
      >
        <AtomsBaseIcon name="menu" class="!h-7 !w-7" />
      </button>

      <AtomsBaseLogo />

      <div class="order-last col-span-3 lg:order-none lg:col-span-1">
        <MoleculesSearchBar
          v-model="query"
          :suggestions="suggestions"
          @submit="search"
          @select="navigateTo(`/product/${$event.id}`)"
        />
      </div>

      <div class="flex items-center gap-1 justify-self-end lg:gap-4 xl:gap-8">
        <OrganismsNotificationBell />
        <NuxtLink v-if="isAuthenticated" to="/account" :class="actionClass" aria-label="Hesabım">
          <AtomsBaseIcon name="user" class="!h-6 !w-6" />
          <span class="hidden max-w-36 truncate lg:inline">{{ user?.fullName }}</span>
        </NuxtLink>
        <button v-else type="button" :class="actionClass" aria-label="Giriş Yap" @click="ui.loginModalOpen = true">
          <AtomsBaseIcon name="user" class="!h-6 !w-6" />
          <span class="hidden whitespace-nowrap lg:inline">Giriş Yap / Üye Ol</span>
          <AtomsBaseIcon name="chevron-down" class="!hidden !h-3.5 !w-3.5 lg:!block" />
        </button>

        <NuxtLink to="/favorites" :class="actionClass" aria-label="Favorilerim">
          <AtomsBaseIcon name="heart" class="!h-6 !w-6" />
          <span class="hidden lg:inline">Favorilerim</span>
          <span v-if="favoriteCount" :class="countClass">{{ favoriteCount }}</span>
        </NuxtLink>

        <button type="button" :class="actionClass" aria-label="Sepetim" @click="ui.miniCartOpen = true">
          <AtomsBaseIcon name="cart" class="!h-6 !w-6" />
          <span class="hidden lg:inline">Sepet</span>
          <span :class="countClass">{{ itemCount }}</span>
        </button>
      </div>
    </div>

    <nav aria-label="Kategoriler" class="relative hidden lg:block" @mouseleave="closePanel(150)">
      <ul class="no-scrollbar mx-auto flex max-w-site items-center overflow-x-auto px-4 xl:justify-center">
        <li>
          <button
            type="button"
            :class="navClass"
            class="gap-3"
            :aria-expanded="openMenu === 'all'"
            @mouseenter="openPanel('all')"
            @click="openPanel('all')"
          >
            <AtomsBaseIcon name="menu" />
            Tüm Kategoriler
          </button>
        </li>
        <li @mouseenter="closePanel(150)">
          <NuxtLink to="/brand/watsons-lab" class="flex h-14 items-center whitespace-nowrap bg-sale px-2 text-[13px] text-ink xl:text-sm transition hover:brightness-95">
            Sadece Watsons’ta
          </NuxtLink>
        </li>
        <li v-for="category in catalog.categories" :key="category.id" @mouseenter="openPanel(category.slug)">
          <NuxtLink :to="`/category/${category.slug}`" :class="[navClass, openMenu === category.slug && 'bg-brand-mint !text-brand-dark']" active-class="!text-brand-dark">
            {{ category.name }}
          </NuxtLink>
        </li>
        <li @mouseenter="closePanel(150)">
          <NuxtLink to="/campaigns" :class="navClass" active-class="!text-brand-dark">Kampanyalar</NuxtLink>
        </li>
        <li @mouseenter="closePanel(150)">
          <NuxtLink to="/brands" :class="navClass" active-class="!text-brand-dark">Markalar</NuxtLink>
        </li>
      </ul>

      <Transition name="drop">
        <div
          v-if="panelCategories.length"
          class="absolute inset-x-0 top-full border-t border-slate-200 bg-white shadow-xl"
          @mouseenter="openPanel(openMenu)"
        >
          <div class="mx-auto grid max-w-site gap-x-8 gap-y-6 px-8 py-7" :class="openMenu === 'all' ? 'grid-cols-5' : 'grid-cols-[1fr_auto]'">
            <section v-for="category in panelCategories" :key="category.id" class="contents">
              <div>
                <NuxtLink :to="`/category/${category.slug}`" :class="openMenu === 'all' ? 'font-medium' : 'text-2xl font-medium'" class="inline-flex items-center gap-3 text-ink hover:text-brand-dark">
                  {{ category.name }}
                  <AtomsBaseIcon v-if="openMenu !== 'all'" name="chevron-right" class="!h-4 !w-4" />
                </NuxtLink>
                <ul class="mt-2" :class="openMenu === 'all' ? 'space-y-1.5' : 'columns-3 space-y-2.5'">
                  <li v-for="type in openMenu === 'all' ? category.types.slice(0, 5) : category.types" :key="type">
                    <NuxtLink
                      :to="{ path: `/category/${category.slug}`, query: { type } }"
                      class="text-sm text-slate-600 hover:text-brand-dark"
                    >{{ type }}</NuxtLink>
                  </li>
                </ul>
              </div>
              <AtomsBaseImage v-if="openMenu !== 'all'" :src="category.photo ?? category.image" alt="" class="h-44 w-44 rounded-lg" />
            </section>
          </div>
        </div>
      </Transition>
    </nav>
  </header>
</template>
