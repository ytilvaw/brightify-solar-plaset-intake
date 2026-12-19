import { renderToString } from 'react-dom/server'
import App from './App'
import { LocationProvider, normalizePathname } from './lib/location'
import './styles.css'
import './store.css'
import {
  getPrerenderPaths,
  getSeoForPath,
  getSitemapPaths,
  renderSeoTags,
} from './lib/seo'

export function render(url: string): string {
  const parsed = new URL(url, 'https://brightifysolar.com')
  const pathname = normalizePathname(parsed.pathname)
  return renderToString(
    <LocationProvider value={{ pathname, search: parsed.search }}>
      <App enableAnalytics={false} />
    </LocationProvider>,
  )
}

export { getPrerenderPaths, getSeoForPath, getSitemapPaths, renderSeoTags }
