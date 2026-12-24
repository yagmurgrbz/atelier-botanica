import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'node:url'

/** Depolama kodu testte de tarayıcıdaki dalıyla çalışsın (Nuxt bu değeri derlemede kendisi verir). */
const nuxtClientFlag = {
  name: 'nuxt-client-flag',
  enforce: 'pre' as const,
  transform: (code: string) => (code.includes('import.meta.client') ? code.replaceAll('import.meta.client', 'true') : null)
}

export default defineConfig({
  plugins: [nuxtClientFlag, vue()],
  resolve: {
    alias: {
      '~': fileURLToPath(new URL('./', import.meta.url)),
      '@': fileURLToPath(new URL('./', import.meta.url))
    }
  },
  test: {
    environment: 'happy-dom',
    globals: true,
    include: ['tests/**/*.spec.ts']
  }
})
