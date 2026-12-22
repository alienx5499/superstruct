import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    coverage: {
      enabled: true,
      provider: 'v8',
      include: ['src/**/*.ts'],
      reporter: ['lcov', 'text-summary'],
      reportsDirectory: './coverage',
    },
  },
})
