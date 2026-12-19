import { createServer, type Plugin, type ViteDevServer } from 'vite'
import { profileSchema, type Profile } from '@portfolio/contracts'
import { toSiteProfile } from '../src/profile.ts'
import { renderResume } from './resume.ts'

const cvFile = 'eduardo-dallmann-cv.pdf'

async function readProfile(url: URL) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(15000) })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    return profileSchema.parse(await response.json())
  } catch (cause) {
    throw new Error(`Falha ao ler o perfil em ${url}. Confira a API e o contrato de /api/profile.`, { cause })
  }
}

export function staticProfile(apiOrigin: string): Plugin {
  const url = new URL('/api/profile', apiOrigin)
  let buildProfile: Profile | undefined
  return {
    name: 'portfolio-static-profile',
    async buildStart() {
      if (this.environment.mode !== 'build') return
      buildProfile = await readProfile(url)
      this.emitFile({ type: 'asset', fileName: cvFile, source: await renderResume(buildProfile) })
    },
    configureServer(server) {
      server.middlewares.use('/' + cvFile, async (_req, res, next) => {
        try {
          const pdf = await renderResume(await readProfile(url))
          res.setHeader('Content-Type', 'application/pdf')
          res.setHeader('Cache-Control', 'no-store')
          res.end(pdf)
        } catch (error) { next(error) }
      })
    },
    async transformIndexHtml(html, context) {
      let profile = buildProfile
      if (context.server) {
        try {
          profile = await readProfile(url)
        } catch (error) {
          context.server.config.logger.warn(String(error))
        }
      }
      const site = profile ? toSiteProfile(profile) : null
      let renderer: ViteDevServer | undefined
      try {
        const server = context.server ?? (renderer = await createServer({
          configFile: false,
          server: { middlewareMode: true, hmr: false, watch: null },
          optimizeDeps: { noDiscovery: true },
          appType: 'custom',
        }))
        const { render } = await server.ssrLoadModule('/src/entry-server.tsx') as typeof import('../src/entry-server')
        const data = JSON.stringify(site).replace(/</g, '\\u003c')
        return html.replace('<!--portfolio-->', () => render(site))
          .replace('<!--profile-data-->', () => `<script type="application/json" id="site-profile">${data}</script>`)
      } finally {
        await renderer?.close()
      }
    },
  }
}
