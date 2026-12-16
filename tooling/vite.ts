export function localServer(port: number) {
  return {
    port,
    strictPort: true,
    origin: `http://localhost:${port}`,
    cors: { origin: /^http:\/\/localhost:(3000|4000|5000)$/ },
    proxy: { '/api': `http://127.0.0.1:${process.env.API_PORT ?? 8000}` },
  }
}
