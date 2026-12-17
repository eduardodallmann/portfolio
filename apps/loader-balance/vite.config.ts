import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'
import { localServer, remoteBase } from '../../tooling/vite.mts'

export default defineConfig(({ mode }) => ({
  base: remoteBase(mode, 'loader-balance'),
  plugins: [
    react(),
    federation({
      name: 'balance',
      filename: 'remoteEntry.js',
      bundleAllCSS: true,
      exposes: { './mount': './src/mount.tsx' },
      dts: false,
    }),
  ],
  server: localServer(4000),
  preview: localServer(4000),
  build: { target: 'esnext' },
}))
