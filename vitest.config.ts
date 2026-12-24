import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: {
    alias: { '~': fileURLToPath(new URL('.', import.meta.url)).replace(/[\\/]$/, '') },
  },
  plugins: [
    {
      // Bu bayrağı normalde Nuxt derlemede doldurur; testler tarayıcı tarafını dener.
      name: 'nuxt-client-flag',
      enforce: 'pre',
      transform: (code) => code.replaceAll('import.meta.client', 'true'),
    },
  ],
  test: {
    setupFiles: ['tests/setup.ts'],
    environment: 'happy-dom',
    include: ['tests/**/*.test.ts'],
    // Emülatör testleri yalnız Firebase emülatörü açıkken çalışır: npm run test:firebase
    exclude: process.env.FIRESTORE_EMULATOR_HOST ? [] : ['tests/emulator/**'],
  },
})
