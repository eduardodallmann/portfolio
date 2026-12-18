const remotePorts = {
  'loader-balance': 4000,
  'bank-value-transfers': 5000,
  'modular-landing': 5100,
  'modular-register': 5200,
  'email-builder': 5300,
}

export function remoteBase(mode: string, app: keyof typeof remotePorts) {
  if (mode === 'portfolio') return `/${app}/`
  return `http://localhost:${remotePorts[app]}/`
}

export function localServer(port: number) {
  return {
    port,
    strictPort: true,
    origin: `http://localhost:${port}`,
    cors: { origin: /^http:\/\/localhost:(3000|4000|5000|5100|5200|5300)$/ },
    proxy: { '/api': `http://127.0.0.1:${process.env.API_PORT ?? 9000}` },
  }
}
