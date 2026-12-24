<script setup lang="ts">
const ui = useUiStore()
const toast = useToast()

function onSuccess(): void {
  ui.loginModalOpen = false
  toast.success('Hoş geldiniz.')
}
</script>

<template>
  <MoleculesModalShell :open="ui.loginModalOpen" title="Giriş Yap" @close="ui.loginModalOpen = false">
    <OrganismsLoginForm @success="onSuccess" />
  </MoleculesModalShell>
</template>
