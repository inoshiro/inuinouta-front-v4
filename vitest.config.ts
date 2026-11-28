import { defineVitestConfig } from '@nuxt/test-utils/config'

export default defineVitestConfig({
  test: {
    environment: 'nuxt',
    include: ['tests/unit/**/*.test.ts'],
    globals: true,
    // Node 25+ の組み込み Web Storage が happy-dom の localStorage を隠すため無効化する
    execArgv: ['--no-experimental-webstorage'],
  },
})
