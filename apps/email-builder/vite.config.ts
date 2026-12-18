import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'
import { localServer, remoteBase } from '../../tooling/vite.mts'

export default defineConfig(({ mode }) => ({
  base: remoteBase(mode, 'email-builder'),
  plugins: [
    react(),
    federation({
      name: 'emailBuilder',
      filename: 'remoteEntry.js',
      bundleAllCSS: true,
      exposes: { './mount': './src/mount.tsx' },
      dts: false,
    }),
  ],
  server: localServer(5300),
  preview: localServer(5300),
  build: { target: 'esnext' },
}))
