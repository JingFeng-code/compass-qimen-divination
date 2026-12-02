import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// 測試只跑純邏輯（引擎、暗號、字串表），不需要 Tailwind 外掛。
export default defineConfig({
  plugins: [react()],
  test: { environment: 'node', include: ['src/**/*.test.js'] },
})
