<script setup lang="ts">
const title = 'Yardım ve Sık Sorulan Sorular'
const intro = 'Sipariş, ödeme, teslimat, iade ve üyelikle ilgili en çok sorulan soruların yanıtları.'

interface FaqItem {
  question: string
  answer: string
}

interface FaqGroup {
  title: string
  items: FaqItem[]
}

const groups: FaqGroup[] = [
  {
    title: 'Sipariş ve ödeme',
    items: [
      {
        question: 'Nasıl sipariş verebilirim?',
        answer:
          'Beğendiğiniz ürünü sepete ekleyin, sepetinizi kontrol edin ve ödeme adımına geçin. Giriş yapıp adres, kargo ve ödeme bilgilerini tamamladığınızda sipariş numaranız ekranda görünür.',
      },
      {
        question: 'Hangi ödeme yöntemlerini kullanabilirim?',
        answer:
          'Kredi veya banka kartını ya da kapıda ödemeyi seçebilirsiniz. Bu bir demo olduğu için ödeme yalnızca canlandırılır ve kartınızdan para çekilmez. Gerçek kart bilgilerinizi girmeyin.',
      },
      {
        question: 'Kupon kodumu nereye yazacağım?',
        answer:
          'Sepet sayfasındaki kupon alanına yazıp uygulayabilirsiniz. Deneyebileceğiniz kodlar WATSONS10 (%10) ve BAKIM15 (%15). Bir siparişte tek kupon geçerlidir.',
      },
    ],
  },
  {
    title: 'Teslimat',
    items: [
      {
        question: 'Kargo ücreti ne kadar?',
        answer: 'Standart kargo ücreti 49,90 TL. İndirimden sonraki sepet tutarınız 750 TL ve üzerindeyse ücretsizdir.',
      },
      {
        question: 'Siparişimi nasıl takip ederim?',
        answer:
          'Giriş yaptıktan sonra Hesabım altındaki Siparişlerim sayfasını açın. Sipariş Detayı düğmesiyle siparişin durumunu, ürünlerini ve teslimat adresini görebilirsiniz.',
      },
    ],
  },
  {
    title: 'İade ve değişim',
    items: [
      {
        question: 'Ürünü kaç gün içinde iade edebilirim?',
        answer:
          'Teslim aldığınız tarihten itibaren 14 gün içinde iade edebilirsiniz. Ambalajı açılmış kozmetik ve hijyen ürünleri bu hakkın dışındadır.',
      },
      {
        question: 'Hasarlı ürün gelirse ne yapmalıyım?',
        answer: 'Ürünü kullanmadan fotoğrafını çekin ve İletişim sayfasındaki formdan “İade ve değişim” konusunu seçerek bize yazın.',
      },
    ],
  },
  {
    title: 'Üyelik ve hesap',
    items: [
      {
        question: 'Üye olmadan alışveriş yapabilir miyim?',
        answer: 'Ürünlere bakmak ve sepet oluşturmak için üyelik gerekmez. Siparişi tamamlamak için giriş yapmanız gerekir.',
      },
      {
        question: 'Şifremi unuttum, ne yapmalıyım?',
        answer: 'Giriş sayfasındaki “Şifremi unuttum” bağlantısını açın ve e-posta adresinizi yazın. Sıfırlama bağlantısı o adrese gönderilir. E-posta gelmezse gereksiz klasörünü kontrol edin; bu özellik Firebase bağlıyken çalışır.',
      },
    ],
  },
]

useSeoMeta({
  title: `${title} | Watsons`,
  description: intro,
  ogTitle: `${title} | Watsons`,
  ogDescription: intro,
})

const query = ref('')

const visibleGroups = computed<FaqGroup[]>(() => {
  const term = query.value.trim().toLocaleLowerCase('tr')
  if (!term) return groups
  return groups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) =>
        `${item.question} ${item.answer}`.toLocaleLowerCase('tr').includes(term),
      ),
    }))
    .filter((group) => group.items.length > 0)
})
</script>

<template>
  <OrganismsInfoPage :title="title" :intro="intro">
    <label for="faq-search" class="mb-1 block text-xs font-bold text-slate-600">Sorularda ara</label>
    <input
      id="faq-search"
      v-model="query"
      type="search"
      placeholder="Örneğin: kargo, iade, kupon"
      class="mb-8 w-full max-w-md rounded-md border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-brand"
    />

    <p v-if="!visibleGroups.length" class="text-sm text-slate-600" role="status">
      “{{ query }}” için yanıt bulunamadı.
      <NuxtLink to="/contact" class="font-semibold text-brand-dark underline">Bize yazabilirsiniz.</NuxtLink>
    </p>

    <section v-for="group in visibleGroups" :key="group.title" class="mb-8 last:mb-0">
      <h2 class="text-lg font-bold text-slate-900">{{ group.title }}</h2>
      <div class="mt-3 divide-y divide-slate-200 rounded-md border border-slate-200">
        <details v-for="item in group.items" :key="item.question" class="group px-4">
          <summary
            class="flex cursor-pointer list-none items-center justify-between gap-4 py-3.5 text-sm font-semibold text-slate-800 [&::-webkit-details-marker]:hidden"
          >
            {{ item.question }}
            <span aria-hidden="true" class="text-lg text-brand-dark transition group-open:rotate-45">+</span>
          </summary>
          <p class="pb-4 text-sm leading-6 text-slate-600">{{ item.answer }}</p>
        </details>
      </div>
    </section>
  </OrganismsInfoPage>
</template>
