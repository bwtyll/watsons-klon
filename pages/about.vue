<script setup lang="ts">
const title = 'Hakkımızda'
const intro =
  'Bu site, Watsons mağaza deneyimini örnek alan ve Web Programlama dersi için geliştirilen bir ön yüz projesidir.'

useSeoMeta({
  title: `${title} | Watsons`,
  description: intro,
  ogTitle: `${title} | Watsons`,
  ogDescription: intro,
})

const facts = [
  { value: '100', label: 'örnek ürün' },
  { value: '10', label: 'kategori' },
  { value: '13', label: 'marka' },
] as const

const steps = [
  { title: 'Keşfet', text: 'Kategorilere, markalara ve kampanyalara göz atın ya da doğrudan arama yapın.' },
  { title: 'Karşılaştır', text: 'Fiyat, puan ve değerlendirmelere bakarak size uygun ürünü seçin.' },
  { title: 'Tamamla', text: 'Sepetinizi oluşturun, kuponunuzu ekleyin ve örnek siparişinizi hesabınızdan takip edin.' },
] as const
</script>

<template>
  <OrganismsInfoPage :title="title" :intro="intro">
    <dl class="mb-8 grid grid-cols-3 gap-3">
      <div v-for="fact in facts" :key="fact.label" class="flex flex-col-reverse rounded-md bg-brand/10 p-4">
        <dt class="text-xs text-slate-600 sm:text-sm">{{ fact.label }}</dt>
        <dd class="text-2xl font-bold text-brand-dark sm:text-3xl">{{ fact.value }}</dd>
      </div>
    </dl>

    <MoleculesInfoSection
      title="Ne yapıyoruz?"
      :paragraphs="[
        'Kişisel bakım ve güzellik alışverişinin bütün adımlarını tek bir sitede canlandırıyoruz: ürün aramaktan sipariş takibine kadar her ekran çalışır durumda.',
        'Makyajdan cilt bakımına, parfümden sağlıklı yaşama kadar on kategoride hazırlanmış örnek ürünler bulabilirsiniz.',
      ]"
    />

    <MoleculesInfoSection title="Nasıl çalışır?">
      <ol class="grid gap-3 sm:grid-cols-3">
        <li v-for="(step, index) in steps" :key="step.title" class="rounded-md border border-slate-200 p-4">
          <span class="text-xs font-bold text-brand-dark">{{ index + 1 }}. adım</span>
          <h3 class="mt-1 font-bold text-slate-900">{{ step.title }}</h3>
          <p class="mt-1">{{ step.text }}</p>
        </li>
      </ol>
    </MoleculesInfoSection>

    <MoleculesInfoSection
      title="Eğitim amaçlı proje"
      :paragraphs="[
        'Site ticari değildir ve Watsons ile resmi bir bağlantısı yoktur. Ürünler, fiyatlar ve görseller örnektir; gerçek ödeme alınmaz, gerçek kargo gönderilmez.',
      ]"
    />
  </OrganismsInfoPage>
</template>
