import { createApplication } from '@angular/platform-browser'
import type { Mount } from '@portfolio/contracts'
import { PixDemo } from './pix-demo'

export const mount: Mount = async (host) => {
  const app = await createApplication()
  try {
    app.bootstrap(PixDemo, host)
    return () => app.destroy()
  } catch (error) {
    app.destroy()
    throw error
  }
}
