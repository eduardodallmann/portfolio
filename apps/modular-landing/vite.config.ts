import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'
import { localServer, remoteBase } from '../../tooling/vite.mts'

export default defineConfig(({ mode }) => ({
  base: remoteBase(mode, 'modular-landing'),
  plugins: [
    react(),
    federation({
      name: 'landing',
      filename: 'remoteEntry.js',
      bundleAllCSS: true,
      exposes: { './mount': './src/mount.tsx' },
      dts: false,
    }),
  ],
  server: localServer(5100),
  preview: localServer(5100),
  build: { target: 'esnext' },
}))
