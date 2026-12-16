import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'
import { localServer } from '../../tooling/vite.mts'

export default defineConfig({
  base: 'http://localhost:4000/',
  plugins: [
    react(),
    federation({
      name: 'balance',
      filename: 'remoteEntry.js',
      exposes: { './mount': './src/mount.tsx' },
      dts: false,
    }),
  ],
  server: localServer(4000),
  preview: localServer(4000),
  build: { target: 'esnext' },
})
