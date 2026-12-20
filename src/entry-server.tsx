import { renderToString } from 'react-dom/server'
import App from './App'
import { LocationProvider, normalizePathname } from './lib/location'
import { CartProvider } from './lib/cartContext'
import './styles.css'
import './store.css'
import {
  getPrerenderPaths,
  getSeoForPath,
  getSitemapLastmod,
  getSitemapPaths,
  renderSeoTags,
} from './lib/seo'

export function render(url: string): string {
  const parsed = new URL(url, 'https://brightifysolar.com')
  const pathname = normalizePathname(parsed.pathname)
  return renderToString(
    <LocationProvider value={{ pathname, search: parsed.search }}>
      <CartProvider>
        <App enableAnalytics={false} />
      </CartProvider>
    </LocationProvider>,
  )
}

export { getPrerenderPaths, getSeoForPath, getSitemapLastmod, getSitemapPaths, renderSeoTags }
