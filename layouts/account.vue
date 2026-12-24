<template>
  <div class="flex min-h-screen flex-col bg-white text-slate-900">
    <OrganismsStoreHeader />
    <div class="mx-auto grid w-full max-w-site flex-1 content-start gap-6 px-4 py-8 lg:grid-cols-12">
      <aside class="min-w-0 lg:col-span-3">
        <OrganismsAccountMenu />
      </aside>
      <main class="min-w-0 lg:col-span-9">
        <slot />
      </main>
    </div>
    <OrganismsStoreFooter />
    <OrganismsAppOverlays />
  </div>
</template>
