import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'
import { localServer, remoteBase } from '../../tooling/vite.mts'

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    federation({
      name: 'portfolio',
      remotes: {
        balance: {
          type: 'module',
          name: 'balance',
          entry: `${remoteBase(mode, 'loader-balance')}remoteEntry.js`,
        },
        landing: {
          type: 'module',
          name: 'landing',
          entry: `${remoteBase(mode, 'modular-landing')}remoteEntry.js`,
        },
        registration: {
          type: 'module',
          name: 'registration',
          entry: `${remoteBase(mode, 'modular-register')}remoteEntry.js`,
        },
        emailBuilder: {
          type: 'module',
          name: 'emailBuilder',
          entry: `${remoteBase(mode, 'email-builder')}remoteEntry.js`,
        },
        transfers: {
          type: 'module',
          name: 'transfers',
          entry: `${remoteBase(mode, 'bank-value-transfers')}remoteEntry.js`,
        },
      },
      dts: false,
    }),
  ],
  server: localServer(3000),
  preview: localServer(3000),
  build: { target: 'esnext' },
}))
