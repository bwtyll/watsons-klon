<script setup lang="ts">
const catalog = useCatalogMeta()

const columns = computed(() => [
  {
    title: 'Alışveriş',
    links: [
      { to: '/cart', label: 'Sepetim' },
      { to: '/returns', label: 'İptal ve İade' },
      { to: '/campaigns', label: 'Kampanyalar' },
      { to: '/search', label: 'Tüm Ürünler' },
    ],
  },
  {
    title: 'Kurumsal',
    links: [
      { to: '/about', label: 'Hakkımızda' },
      { to: '/contact', label: 'İletişim' },
      { to: '/brands', label: 'Markalarımız' },
    ],
  },
  {
    title: 'Watsons Club',
    links: [
      { to: '/register', label: 'Kayıt Ol' },
      { to: '/account', label: 'Hesap Özeti' },
      { to: '/account/orders', label: 'Siparişlerim' },
      { to: '/account/addresses', label: 'Adreslerim' },
      { to: '/account/reviews', label: 'Yorumlarım' },
      { to: '/favorites', label: 'Favorilerim' },
    ],
  },
  { title: 'Yardım', links: [{ to: '/faq', label: 'Sıkça Sorulan Sorular' }, { to: '/contact', label: 'Bize Ulaşın' }] },
  {
    title: 'Yasal',
    links: [{ to: '/terms', label: 'Kullanım Koşulları' }, { to: '/privacy', label: 'Gizlilik Politikası' }],
  },
  { title: 'Popüler Markalar', links: catalog.brands.map(({ slug, name }) => ({ to: `/brand/${slug}`, label: name })) },
  { title: 'Popüler Kategoriler', links: catalog.categories.map(({ slug, name }) => ({ to: `/category/${slug}`, label: name })) },
  {
    title: 'Özel Sayfalar',
    links: [
      { to: '/campaigns', label: 'Yılbaşı Kampanyası' },
      { to: '/search?onSale=1', label: 'İndirimdekiler' },
      { to: '/search?sort=rating', label: 'En Beğenilenler' },
      { to: '/category/k-beauty', label: 'Kore Güzelliği' },
      { to: '/category/parfum', label: 'Parfüm Günleri' },
    ],
  },
  {
    title: 'Cilt Bakım Rutini',
    links: ['Temizleyici', 'Tonik', 'Serum', 'Nemlendirici', 'Güneş Kremi', 'Maske', 'Göz Bakımı'].map((type) => ({
      to: `/category/cilt-bakim?type=${encodeURIComponent(type)}`,
      label: type,
    })),
  },
])

const ownBrands = computed(() => catalog.brands.filter((brand) => brand.isCampaign).slice(-5))

const socials = [
  { href: 'https://www.facebook.com/watsonsturkiye/', label: 'Facebook', path: 'M14 8h2.500V4.500H14c-2.500 0-4 1.600-4 4V11H7.500v3.500H10V21h3.500v-6.500h2.700l.6-3.500h-3.300V9c0-.6.200-1 .5-1Z' },
  { href: 'https://www.instagram.com/watsonsturkiye/', label: 'Instagram', path: 'M8 4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Zm0 2a2 2 0 0 0-2 2v8c0 1.100.9 2 2 2h8a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H8Zm4 2.500a3.500 3.500 0 1 1 0 7 3.500 3.500 0 0 1 0-7Zm0 1.800a1.700 1.700 0 1 0 0 3.400 1.700 1.700 0 0 0 0-3.400Z' },
  { href: 'https://x.com/watsonsturkiye', label: 'X', path: 'M5 5h4l3.600 5L17 5h2l-5.500 6.300L19.500 19h-4l-4-5.500L6.700 19h-2l5.900-6.700L5 5Zm2.800 1.500 8.400 11h1L8.800 6.500h-1Z' },
  { href: 'https://www.youtube.com/user/watsonsturkiye', label: 'YouTube', path: 'M5 7c2-1 12-1 14 0 1.300 1 1.300 9 0 10-2 1-12 1-14 0-1.300-1-1.300-9 0-10Zm5 2.300v5.400l4.800-2.700L10 9.300Z' },
]
</script>

<template>
  <footer class="mt-10 bg-white">
    <MoleculesServiceStrip />

    <div class="border-t-2 border-brand-soft">
      <div class="mx-auto grid max-w-site gap-8 px-4 py-8 lg:grid-cols-[1fr_156px]">
        <div class="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-4 lg:grid-cols-9">
          <nav v-for="column in columns" :key="column.title" :aria-label="column.title">
            <h2 class="font-semibold leading-6 text-ink">{{ column.title }}</h2>
            <ul class="mt-4 space-y-2 text-sm leading-[21px] text-muted">
              <li v-for="link in column.links" :key="link.to">
                <NuxtLink :to="link.to" class="transition hover:text-brand-dark hover:underline">{{ link.label }}</NuxtLink>
              </li>
            </ul>
          </nav>
        </div>

        <div>
          <h2 class="font-semibold uppercase text-ink">Sosyal Medya</h2>
          <ul class="mt-3 flex gap-2">
            <li v-for="social in socials" :key="social.label">
              <a
                :href="social.href"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="`Watsons Türkiye ${social.label} (yeni sekmede açılır)`"
                class="block rounded-full bg-ink p-1.5 text-white transition hover:-translate-y-0.5 hover:bg-brand-dark"
              >
                <svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor" fill-rule="evenodd" aria-hidden="true"><path :d="social.path" /></svg>
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Watsons’a Özel Markalar">
          <h2 class="font-semibold leading-6 text-ink">Watsons’a Özel Markalar</h2>
          <ul class="mt-4 space-y-2 text-sm leading-[21px] text-muted">
            <li v-for="brand in ownBrands" :key="brand.id">
              <NuxtLink :to="`/brand/${brand.slug}`" class="transition hover:text-brand-dark hover:underline">{{ brand.name }}</NuxtLink>
            </li>
          </ul>
        </nav>
      </div>
    </div>

    <p class="mx-auto max-w-site border-t border-slate-200 px-4 py-5 text-center text-xs font-light leading-5 text-ink">
      Web Programlama dersi için hazırlanmış eğitim projesidir. Watsons ile bağlantısı yoktur, gerçek satış yapılmaz.
    </p>
  </footer>
</template>
