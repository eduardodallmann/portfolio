import { inject } from '@vercel/analytics'
import { mount } from './mount'

inject()
void mount(document.getElementById('root')!)
