import { defineConfig } from 'vitest/config'

// Firestore kural testleri Emulator gerektirir; `npm run test:rules` ile çalıştırılır.
export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/rules/**/*.rules-test.ts'],
    fileParallelism: false,
    testTimeout: 20000,
    hookTimeout: 60000
  }
})
