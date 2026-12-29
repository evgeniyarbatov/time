import { defineConfig } from 'vite'
import legacy from '@vitejs/plugin-legacy'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/time/',
  plugins: [
    react(),
    legacy({
      targets: ['defaults', 'Android >= 6'],
      modernTargets: ['chromeAndroid >= 61', 'chrome >= 61'],
      modernPolyfills: true,
    }),
  ],
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
    // Raise the thresholds as tests are added; never lower them.
    coverage: {
      include: ['src/**/*.{js,jsx}', 'public/sw.js'],
      exclude: ['src/**/*.test.js*', 'src/setupTests.js'],
      reporter: ['text'],
      thresholds: { lines: 83, branches: 62 },
    },
  },
})
