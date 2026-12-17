import { defineConfig } from 'vite'
import angular from '@analogjs/vite-plugin-angular'
import { federation } from '@module-federation/vite'
import { localServer, remoteBase } from '../../tooling/vite.mts'

export default defineConfig(({ mode }) => ({
  base: remoteBase(mode, 'bank-value-transfers'),
  plugins: [
    angular({ tsconfig: './tsconfig.json' }),
    federation({
      name: 'transfers',
      filename: 'remoteEntry.js',
      bundleAllCSS: true,
      exposes: { './mount': './src/mount.ts' },
      dts: false,
    }),
  ],
  server: localServer(5000),
  preview: localServer(5000),
  build: { target: 'esnext' },
}))
