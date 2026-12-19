import { renderToString } from 'react-dom/server'
import { App } from './App'
import type { SiteProfile } from './profile'

export function render(profile: SiteProfile | null) {
  return renderToString(<App profile={profile} />)
}
