import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes('node_modules/element-plus') ||
            id.includes('@element-plus') ||
            id.includes('/dayjs/')
          ) {
            return 'element'
          }

          if (
            id.includes('node_modules/vue') ||
            id.includes('node_modules/pinia') ||
            id.includes('node_modules/vue-router')
          ) {
            return 'vue'
          }
        },
      },
    },
  },
  server: {
    host: '0.0.0.0',
  },
})
