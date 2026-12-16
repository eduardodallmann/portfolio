import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'
import { localServer } from '../../tooling/vite.mts'

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'portfolio',
      remotes: {
        balance: {
          type: 'module',
          name: 'balance',
          entry: 'http://localhost:4000/remoteEntry.js',
        },
        transfers: {
          type: 'module',
          name: 'transfers',
          entry: 'http://localhost:5000/remoteEntry.js',
        },
      },
      dts: false,
    }),
  ],
  server: localServer(3000),
  preview: localServer(3000),
  build: { target: 'esnext' },
})
