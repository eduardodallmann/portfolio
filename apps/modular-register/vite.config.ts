import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'
import { localServer, remoteBase } from '../../tooling/vite.mts'

export default defineConfig(({ mode }) => ({
  base: remoteBase(mode, 'modular-register'),
  plugins: [
    react(),
    federation({
      name: 'registration',
      filename: 'remoteEntry.js',
      bundleAllCSS: true,
      exposes: { './mount': './src/mount.tsx' },
      dts: false,
    }),
  ],
  server: localServer(5200),
  preview: localServer(5200),
  build: { target: 'esnext' },
}))
