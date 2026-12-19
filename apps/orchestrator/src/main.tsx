import { hydrateRoot } from 'react-dom/client'
import { inject } from '@vercel/analytics'
import { App } from './App'
import type { SiteProfile } from './profile'

const profile: SiteProfile | null = JSON.parse(document.getElementById('site-profile')!.textContent!)
hydrateRoot(document.getElementById('root')!, <App profile={profile} />)
inject()
