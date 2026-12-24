<script setup lang="ts">

const props = defineProps<{ src?: string; alt: string }>()

const image = useTemplateRef<HTMLImageElement>('image')
const failed = ref(false)

watch(
  () => props.src,
  () => {
    failed.value = false
  },
)

// Görsel, Vue sayfayı devralmadan önce hata verdiyse error olayı kaçırılmıştır.
onMounted(() => {
  if (image.value?.complete && image.value.naturalWidth === 0) failed.value = true
})
</script>

<template>
  <img
    ref="image"
    :src="failed || !src ? '/images/placeholder.svg' : src"
    :alt="alt"
    class="bg-white object-contain"
    @error="failed = true"
  />
</template>
