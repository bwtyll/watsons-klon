<template>
  <div class="flex min-h-screen flex-col bg-white text-slate-900">
    <OrganismsStoreHeader />
    <div class="flex-1">
      <slot />
    </div>
    <OrganismsStoreFooter />
    <OrganismsAppOverlays />
  </div>
</template>
