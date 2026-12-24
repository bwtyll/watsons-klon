<template>
  <div class="flex min-h-screen flex-col items-center justify-center gap-6 bg-white px-4 py-10 text-slate-900">
    <AtomsBaseLogo />
    <div class="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <slot />
    </div>
    <NuxtLink to="/" class="text-sm font-semibold text-brand-dark hover:underline">Alışverişe dön</NuxtLink>
    <OrganismsAppOverlays />
  </div>
</template>
