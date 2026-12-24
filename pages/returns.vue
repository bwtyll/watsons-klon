<script setup lang="ts">
const title = 'İade ve Değişim Koşulları'
const intro = 'Teslim aldığınız ürünü 14 gün içinde iade edebilirsiniz. Koşullar ve izlenecek adımlar aşağıda.'

useSeoMeta({
  title: `${title} | Watsons`,
  description: intro,
  ogTitle: `${title} | Watsons`,
  ogDescription: intro,
})
</script>

<template>
  <OrganismsInfoPage :title="title" :intro="intro">
    <MoleculesInfoSection
      title="İade süresi"
      :paragraphs="[
        'Ürünü teslim aldığınız günden itibaren 14 gün içinde, gerekçe göstermeden cayma hakkını kullanabilirsiniz.',
      ]"
    />
    <MoleculesInfoSection
      title="İade edilebilecek ürünler"
      :items="[
        'Kullanılmamış ve yeniden satılabilir durumda olan ürünler',
        'Orijinal kutusu, koruma bandı ve varsa hediyesiyle gönderilen ürünler',
        'Yanlış, eksik veya hasarlı ulaşan ürünler',
      ]"
    />
    <MoleculesInfoSection
      title="İade edilemeyecek ürünler"
      :paragraphs="['Sağlık ve hijyen nedeniyle, ambalajı açılmış aşağıdaki ürünler iade alınmaz:']"
      :items="[
        'Makyaj, cilt bakım ve saç bakım ürünleri',
        'Parfüm ve deodorantlar',
        'Diş fırçası, sünger ve benzeri kişisel bakım gereçleri',
      ]"
    />
    <MoleculesInfoSection
      title="Nasıl iade ederim?"
      :items="[
        'Hesabım altındaki Siparişlerim sayfasından sipariş numaranızı bulun.',
        'İletişim formunda “İade ve değişim” konusunu seçip sipariş numaranızı yazın.',
        'Ürünü faturası ve bütün parçalarıyla paketleyin.',
        'Size iletilen kargo koduyla paketi teslim edin.',
      ]"
    />
    <MoleculesInfoSection
      title="Geri ödeme"
      :paragraphs="[
        'İade onaylandığında tutar, ödeme yaptığınız yönteme en geç 14 gün içinde geri gönderilir. Kuponlu siparişlerde ürün için gerçekten ödediğiniz tutar iade edilir.',
      ]"
    />
    <MoleculesInfoSection
      title="Değişim"
      :paragraphs="[
        'Farklı bir ton veya boy istiyorsanız mevcut ürünü iade edip yenisi için ayrı sipariş oluşturmanız gerekir.',
        'Bu site bir ders projesidir. Buradaki siparişler örnek olduğu için gerçek bir iade veya geri ödeme yapılmaz.',
      ]"
    />
  </OrganismsInfoPage>
</template>
