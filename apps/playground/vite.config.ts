import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@my-editor/core': path.resolve(__dirname, '../../packages/core/src/index.ts'),
      '@my-editor/react': path.resolve(__dirname, '../../packages/react/src/index.tsx'),
      '@my-editor/plugin-bold': path.resolve(__dirname, '../../packages/plugin-bold/src/index.ts'),
    },
  },
})
