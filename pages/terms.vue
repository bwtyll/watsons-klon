<script setup lang="ts">
const title = 'Kullanım Koşulları'
const intro = 'Siteyi kullanırken geçerli olan kurallar. Siteyi kullanarak bu koşulları kabul etmiş olursunuz.'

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
      title="1. Sitenin amacı"
      :paragraphs="[
        'Bu site bir ders projesidir. Ticari faaliyet yürütmez, gerçek ürün satmaz ve Watsons ile resmi bir bağlantısı yoktur.',
      ]"
    />
    <MoleculesInfoSection
      title="2. Üyelik"
      :items="[
        'Üye olurken kendinize ait bir e-posta adresi kullanmalısınız.',
        'Şifrenizi gizli tutmak sizin sorumluluğunuzdadır.',
        'Başka bir sitede kullandığınız şifreyi burada kullanmamanızı öneririz.',
      ]"
    />
    <MoleculesInfoSection
      title="3. Ürün, fiyat ve kampanyalar"
      :paragraphs="[
        'Sitedeki ürünler, fiyatlar, stok bilgileri ve kampanyalar örnektir. Kuponlar yalnızca bu sitedeki örnek siparişlerde geçerlidir ve bir siparişte tek kupon kullanılabilir.',
      ]"
    />
    <MoleculesInfoSection
      title="4. Sipariş ve ödeme"
      :paragraphs="[
        'Oluşturduğunuz siparişler canlandırmadır. Ödeme alınmaz, ürün gönderilmez ve taraflar arasında satış sözleşmesi kurulmaz.',
      ]"
    />
    <MoleculesInfoSection
      title="5. Değerlendirmeler"
      :paragraphs="['Yorumlarınızda aşağıdakilere yer vermeyin:']"
      :items="['Hakaret, ayrımcılık veya yanıltıcı bilgi', 'Kendinize ya da başkasına ait kişisel bilgiler', 'Reklam ve dış bağlantılar']"
    />
    <MoleculesInfoSection
      title="6. Fikri haklar"
      :paragraphs="[
        'Marka adları sahiplerine aittir ve yalnızca eğitim amacıyla anılmıştır. Ürün görselleri yer tutucudur.',
      ]"
    />
    <MoleculesInfoSection
      title="7. Değişiklikler"
      :paragraphs="['Proje geliştikçe bu koşullar güncellenebilir. Geçerli metin her zaman bu sayfadadır.']"
    />
  </OrganismsInfoPage>
</template>
