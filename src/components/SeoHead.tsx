import { useEffect } from 'react'
import { useAppLocation } from '../lib/location'
import { getSeoForPath, type PageSeo } from '../lib/seo'

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | HTMLLinkElement | null
  if (!el) {
    el = document.createElement(selector.startsWith('link') ? 'link' : 'meta')
    document.head.appendChild(el)
  }
  for (const [key, value] of Object.entries(attrs)) {
    el.setAttribute(key, value)
  }
}

function applySeo(seo: PageSeo) {
  document.title = seo.title
  upsertMeta('meta[name="description"]', { name: 'description', content: seo.description })
  upsertMeta('link[rel="canonical"]', { rel: 'canonical', href: seo.canonical })
  upsertMeta('meta[property="og:title"]', { property: 'og:title', content: seo.title })
  upsertMeta('meta[property="og:description"]', { property: 'og:description', content: seo.description })
  upsertMeta('meta[property="og:url"]', { property: 'og:url', content: seo.canonical })
  upsertMeta('meta[property="og:type"]', { property: 'og:type', content: seo.ogType })
  upsertMeta('meta[property="og:image"]', { property: 'og:image', content: seo.ogImage })
  upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: seo.title })
  upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: seo.description })
  upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: seo.ogImage })

  const existingRobots = document.head.querySelector('meta[name="robots"]')
  if (seo.robots) {
    upsertMeta('meta[name="robots"]', { name: 'robots', content: seo.robots })
  } else if (existingRobots) {
    existingRobots.remove()
  }

  document.head.querySelectorAll('script[data-seo-jsonld="true"]').forEach((node) => node.remove())
  for (const entry of seo.jsonLd) {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.dataset.seoJsonld = 'true'
    script.textContent = JSON.stringify(entry)
    document.head.appendChild(script)
  }
}

export default function SeoHead() {
  const { pathname } = useAppLocation()

  useEffect(() => {
    applySeo(getSeoForPath(pathname))
  }, [pathname])

  return null
}
