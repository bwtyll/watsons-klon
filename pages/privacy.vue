<script setup lang="ts">
const title = 'Gizlilik Politikası'
const intro = 'Bu sitede hangi bilgilerin, neden ve nerede tutulduğunu açıkça anlatıyoruz.'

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
      title="Tutulan bilgiler"
      :items="[
        'Hesap: ad soyad, e-posta adresi ve telefon',
        'Alışveriş: sepet, favoriler, siparişler ve teslimat adresleri',
        'Değerlendirmeler: verdiğiniz puan ve yazdığınız yorum',
      ]"
    />
    <MoleculesInfoSection
      title="Bilgiler ne için kullanılır?"
      :paragraphs="[
        'Bilgileriniz yalnızca hesabınızı açmak, sepetinizi hatırlamak ve siparişlerinizi size göstermek için kullanılır. Reklam amacıyla işlenmez ve satılmaz.',
      ]"
    />
    <MoleculesInfoSection
      title="Bilgiler nerede saklanır?"
      :paragraphs="[
        'Firebase bağlı değilken veriler yalnızca kullandığınız tarayıcıda kalır. Bağlıyken hesap ve sipariş verileri Google Firebase üzerinde saklanır ve her kullanıcı yalnızca kendi kayıtlarına erişebilir.',
        'Ürün yorumları herkese açıktır; yorumunuzda kişisel bilgi paylaşmayın.',
      ]"
    />
    <MoleculesInfoSection
      title="Çerezler ve yerel depolama"
      :paragraphs="[
        'Oturumunuzu ve sepetinizi hatırlamak için tarayıcı depolaması ve zorunlu çerezler kullanılır. Reklam veya izleme çerezi yoktur. Tarayıcı ayarlarından bu verileri istediğiniz zaman silebilirsiniz.',
      ]"
    />
    <MoleculesInfoSection
      title="Ödeme bilgileri"
      :paragraphs="['Ödeme adımı canlandırmadır. Kart bilgileriniz kaydedilmez. Yine de gerçek kart numaranızı girmeyin.']"
    />
    <MoleculesInfoSection
      title="Haklarınız"
      :paragraphs="[
        '6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında verilerinizin işlenip işlenmediğini öğrenebilir, düzeltilmesini veya silinmesini isteyebilirsiniz.',
      ]"
    >
      <p>
        Sorularınız için
        <NuxtLink to="/contact" class="font-semibold text-brand-dark underline">İletişim</NuxtLink>
        sayfasına bakabilirsiniz.
      </p>
    </MoleculesInfoSection>
  </OrganismsInfoPage>
</template>
