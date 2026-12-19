import { BUSINESS, LOCAL_BUSINESS_JSON_LD, OG_IMAGE, ORGANIZATION_JSON_LD, SITE_URL } from './business'
import {
  ALL_PRODUCTS,
  getProductBySlug,
  productAbsoluteUrl,
  productImageUrl,
  productJsonLd,
  type CatalogProduct,
} from './productCatalog'
import { normalizePathname } from './location'

export interface PageSeo {
  title: string
  description: string
  canonical: string
  ogType: string
  ogImage: string
  robots?: string
  jsonLd: unknown[]
}

const DEFAULT_JSON_LD = [ORGANIZATION_JSON_LD, LOCAL_BUSINESS_JSON_LD]

function page(
  path: string,
  title: string,
  description: string,
  extra: Partial<PageSeo> = {},
): PageSeo {
  const canonical = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`
  return {
    title,
    description,
    canonical,
    ogType: extra.ogType ?? 'website',
    ogImage: extra.ogImage ?? OG_IMAGE,
    robots: extra.robots,
    jsonLd: extra.jsonLd ?? DEFAULT_JSON_LD,
  }
}

export const STATIC_SEO: Record<string, PageSeo> = {
  '/': page(
    '/',
    'Brightify Solar — Panels, Inverters, Batteries & DIY Kits',
    'Shop solar panels, inverters, batteries, racking and complete DIY kits. Local pickup in Milpitas and nationwide pallet shipping. Permit plansets for all 50 states.',
  ),
  '/solar-panels': page(
    '/solar-panels',
    'Solar Panels — TOPCon, HJT & PERC | Brightify Solar',
    'Shop 400–610W mono solar panels from Trina, JA Solar, Jinko, Qcells, Risen and more. Residential all-black and commercial bifacial modules with pallet pricing.',
  ),
  '/inverters': page(
    '/inverters',
    'Solar Inverters — String, Micro & Hybrid | Brightify Solar',
    'String, microinverter and hybrid inverters from EG4, RUiXU, Growatt, SolarEdge, Enphase and EcoFlow. Off-grid and grid-tie options for every system size.',
  ),
  '/batteries': page(
    '/batteries',
    'Solar Batteries — LiFePO4 & NMC Storage | Brightify Solar',
    'Whole-home battery storage from EG4, RUiXU, Tesla Powerwall, LG, Enphase, Dawnice and EcoFlow. LiFePO4 and NMC options for indoor and outdoor install.',
  ),
  '/racking': page(
    '/racking',
    'Solar Racking & Mounting | Brightify Solar',
    'SnapNRack rails, clamps, anchors and grounding hardware for rooftop solar. Roof-mount components with listed pricing, pickup in Milpitas, and pallet shipping.',
  ),
  '/diy-kits': page(
    '/diy-kits',
    'DIY Solar Kits — Hybrid & Battery Backup Systems | Brightify Solar',
    'Pre-matched DIY solar kits with panels, hybrid inverters and battery storage. EG4, RUiXU and EcoFlow systems with listed kit pricing from Brightify Solar.',
  ),
  '/offgrid': page(
    '/offgrid',
    'Off-Grid & Whole-Home Backup Systems | Brightify Solar',
    'EcoFlow DELTA Pro Ultra and DELTA Pro Ultra X whole-home backup bundles with inverters, batteries, Smart Home Panel and EV charging options.',
  ),
  '/design': page(
    '/design',
    'Solar Permit Plansets — AHJ-Ready | Brightify Solar',
    'AHJ-compliant solar permit designs for all 50 states. Residential PV, PV+Battery and commercial plansets. Permit-ready PDF delivered fast.',
  ),
  '/planset': page(
    '/planset',
    'Solar Planset Intake | Brightify Solar',
    'Submit your solar project details, site photos and equipment specs to start your permit planset design with Brightify Solar.',
  ),
  '/roof': page(
    '/roof',
    'Solar Roof Evaluation | Brightify Solar',
    'Enter your address so Brightify Solar can analyze your roof and estimate how many panels can fit before you order equipment or a permit planset.',
  ),
  '/search': page(
    '/search',
    'Search Solar Products | Brightify Solar',
    'Search Brightify Solar panels, inverters, batteries, racking, DIY kits and off-grid systems by brand, model or category.',
    { robots: 'noindex, follow' },
  ),
  '/contact': page(
    '/contact',
    'Contact Brightify Solar — Milpitas Pickup & Phone',
    `Contact Brightify Solar at ${BUSINESS.addressLine}. Call ${BUSINESS.phoneDisplay}. Open ${BUSINESS.hoursDisplay}. Local pickup and nationwide pallet shipping.`,
  ),
  '/about': page(
    '/about',
    'About Brightify Solar — Bay Area Solar Supply',
    'Brightify Solar supplies panels, inverters, batteries, racking and DIY kits from Milpitas, CA, with permit planset design for installers and homeowners.',
  ),
  '/trade': page(
    '/trade',
    'Trade & Wholesale Solar Supply | Brightify Solar',
    'Contractor and wholesale solar supply from Brightify Solar: pallet pricing, Milpitas and Newark pickup, and nationwide pallet shipping for trade buyers.',
  ),
  '/installers': page(
    '/installers',
    'Installer Pricing & Pallet Supply | Brightify Solar',
    'Installer pricing, pallet quantities and permit plansets for solar contractors. Brightify Solar supplies equipment from Milpitas with Bay Area pickup.',
  ),
  '/cart': page(
    '/cart',
    'Quote Cart | Brightify Solar',
    'Review solar products in your Brightify Solar cart and request a quote for the full list, including quantities, pickup in Milpitas, and pallet shipping.',
    { robots: 'noindex, follow' },
  ),
}

export function productSeo(product: CatalogProduct): PageSeo {
  const title = `${product.brand} ${product.name} | Brightify Solar`
  const description = product.description.slice(0, 300)
  return {
    title,
    description,
    canonical: productAbsoluteUrl(product.slug),
    ogType: 'product',
    ogImage: productImageUrl(product),
    jsonLd: [...DEFAULT_JSON_LD, productJsonLd(product)],
  }
}

export function notFoundSeo(): PageSeo {
  return page(
    '/404',
    'Page not found | Brightify Solar',
    'The page you requested is not available. Browse solar panels, inverters, batteries, DIY kits and permit plansets from Brightify Solar.',
    { robots: 'noindex, follow' },
  )
}

export function getSeoForPath(pathname: string): PageSeo {
  const path = normalizePathname(pathname)
  if (path.startsWith('/products/')) {
    const slug = path.slice('/products/'.length)
    const product = getProductBySlug(slug)
    return product ? productSeo(product) : notFoundSeo()
  }
  if (path.startsWith('/search')) return STATIC_SEO['/search']
  if (path.startsWith('/design')) return STATIC_SEO['/design']
  if (path.startsWith('/planset')) return STATIC_SEO['/planset']
  if (path.startsWith('/roof')) return STATIC_SEO['/roof']
  return STATIC_SEO[path] ?? notFoundSeo()
}

export function getPrerenderPaths(): string[] {
  return [
    '/',
    '/solar-panels',
    '/inverters',
    '/batteries',
    '/racking',
    '/diy-kits',
    '/offgrid',
    '/design',
    '/planset',
    '/roof',
    '/search',
    '/contact',
    '/about',
    '/trade',
    '/installers',
    '/cart',
    ...ALL_PRODUCTS.map((p) => `/products/${p.slug}`),
  ]
}

export function getSitemapPaths(): string[] {
  return getPrerenderPaths().filter((path) => path !== '/search' && path !== '/cart')
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function renderSeoTags(seo: PageSeo): string {
  const robots = seo.robots ? `\n    <meta name="robots" content="${escapeHtml(seo.robots)}" />` : ''
  const jsonLd = seo.jsonLd
    .map((entry) => `\n    <script type="application/ld+json">${JSON.stringify(entry)}</script>`)
    .join('')
  return [
    `<title>${escapeHtml(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtml(seo.description)}" />${robots}`,
    `<link rel="canonical" href="${escapeHtml(seo.canonical)}" />`,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(seo.canonical)}" />`,
    `<meta property="og:type" content="${escapeHtml(seo.ogType)}" />`,
    `<meta property="og:site_name" content="Brightify Solar" />`,
    `<meta property="og:image" content="${escapeHtml(seo.ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(seo.ogImage)}" />`,
  ].join('\n    ') + jsonLd
}
