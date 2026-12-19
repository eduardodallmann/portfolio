import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'
import { localServer, remoteBase } from '../../tooling/vite.mts'
import { staticProfile } from './build/static-profile.ts'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiOrigin = env.PROFILE_API_ORIGIN || (env.VERCEL
    ? 'https://dallmann-portfolio-api.vercel.app'
    : `http://127.0.0.1:${env.API_PORT ?? 9000}`)
  return {
    plugins: [
      staticProfile(apiOrigin),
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
  }
})
