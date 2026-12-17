export function remoteBase(mode: string, app: 'loader-balance' | 'bank-value-transfers') {
  if (mode === 'portfolio') return `/${app}/`
  return app === 'loader-balance' ? 'http://localhost:4000/' : 'http://localhost:5000/'
}

export function localServer(port: number) {
  return {
    port,
    strictPort: true,
    origin: `http://localhost:${port}`,
    cors: { origin: /^http:\/\/localhost:(3000|4000|5000)$/ },
    proxy: { '/api': `http://127.0.0.1:${process.env.API_PORT ?? 9000}` },
  }
}
