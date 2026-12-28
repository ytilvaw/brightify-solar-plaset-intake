import { OG_IMAGE, SITE_GRAPH_JSON_LD, SITE_URL } from './business'
import { DESIGN_FAQS, SITE_FAQS, faqPageJsonLd } from './faq'
import {
  BATTERY_COMPARE_GUIDE,
  EAST_BAY_GUIDE,
  GUIDE_PATHS,
  GUIDES_HUB,
  GUIDES_HUB_JSON_LD,
  GUIDES_UPDATED_ISO,
  PANEL_COMPARE_GUIDE,
  PENINSULA_GUIDE,
  SOUTH_BAY_GUIDE,
  getGuideByPath,
} from './guides'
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

export const CONTENT_LASTMOD = '2026-12-19'

const DEFAULT_JSON_LD = [SITE_GRAPH_JSON_LD]

function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${item.path}`,
    })),
  }
}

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

function withCrumbs(
  path: string,
  title: string,
  description: string,
  crumbs: { name: string; path: string }[],
  extraJsonLd: unknown[] = [],
  extra: Partial<PageSeo> = {},
): PageSeo {
  return page(path, title, description, {
    ...extra,
    jsonLd: [...DEFAULT_JSON_LD, breadcrumbJsonLd(crumbs), ...extraJsonLd],
  })
}

export const STATIC_SEO: Record<string, PageSeo> = {
  '/': page(
    '/',
    'Solar Panels & Equipment in the Bay Area | Brightify Solar',
    'Buy solar panels, inverters, batteries and DIY solar kits from Brightify Solar in Milpitas. Bay Area pickup in Milpitas and Newark, plus pallet shipping.',
  ),
  '/solar-panels': withCrumbs(
    '/solar-panels',
    'Buy Solar Panels in the Bay Area – Pallet Pricing | Brightify',
    'Buy 435–585W solar panels from Trina, JA Solar, Jinko, Risen and more. Bay Area pickup in Milpitas and Newark, pallet pricing and pallet shipping.',
    [
      { name: 'Home', path: '/' },
      { name: 'Solar Panels', path: '/solar-panels' },
    ],
  ),
  '/inverters': withCrumbs(
    '/inverters',
    'Solar Inverters — String, Micro & Hybrid | Brightify Solar',
    'String, microinverter and hybrid inverters from EG4, RUiXU, Growatt, SolarEdge, Enphase and EcoFlow. Off-grid and grid-tie options for every system size.',
    [
      { name: 'Home', path: '/' },
      { name: 'Inverters', path: '/inverters' },
    ],
  ),
  '/batteries': withCrumbs(
    '/batteries',
    'Solar Batteries – LiFePO4 & NMC Storage | Brightify Solar',
    'Solar batteries from EG4, RUiXU, Tesla Powerwall, LG, Enphase, Dawnice and EcoFlow. LiFePO4 and NMC storage with Bay Area pickup in Milpitas and Newark.',
    [
      { name: 'Home', path: '/' },
      { name: 'Batteries', path: '/batteries' },
    ],
  ),
  '/racking': withCrumbs(
    '/racking',
    'Solar Racking & Mounting | Brightify Solar',
    'SnapNRack rails, clamps, anchors and grounding hardware for rooftop solar. Roof-mount components with listed pricing, pickup in Milpitas, and pallet shipping.',
    [
      { name: 'Home', path: '/' },
      { name: 'Racking & Mounting', path: '/racking' },
    ],
  ),
  '/diy-kits': withCrumbs(
    '/diy-kits',
    'DIY Solar Kits – Hybrid & Battery Backup | Brightify Solar',
    'Pre-matched DIY solar kits with panels, hybrid inverters and batteries from EG4, RUiXU and EcoFlow. Listed kit pricing and Bay Area pickup in Milpitas.',
    [
      { name: 'Home', path: '/' },
      { name: 'DIY Solar Kits', path: '/diy-kits' },
    ],
  ),
  '/offgrid': withCrumbs(
    '/offgrid',
    'Off-Grid & Whole-Home Backup Systems | Brightify Solar',
    'EcoFlow DELTA Pro Ultra and DELTA Pro Ultra X whole-home backup bundles with inverters, batteries, Smart Home Panel and EV charging options.',
    [
      { name: 'Home', path: '/' },
      { name: 'Off-Grid', path: '/offgrid' },
    ],
  ),
  '/design': withCrumbs(
    '/design',
    'Solar Permit Plansets – AHJ-Ready in 24 Hours | Brightify',
    'AHJ-compliant solar permit plansets for all 50 states: residential PV, PV + battery and commercial. 90% of residential orders delivered within 24 hours.',
    [
      { name: 'Home', path: '/' },
      { name: 'Permit Plansets', path: '/design' },
    ],
    [faqPageJsonLd('https://brightifysolar.com/design#faq', undefined, DESIGN_FAQS)],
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
  '/contact': withCrumbs(
    '/contact',
    'Contact Brightify Solar – Bay Area Pickup in Milpitas',
    'Call (408) 464-3739 or visit 1122 Traughber St, Milpitas, CA 95035 for solar equipment pickup. Open Mon–Sun 9 AM–6 PM. Bay Area pickup and pallet shipping.',
    [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
  ),
  '/about': withCrumbs(
    '/about',
    'About Brightify Solar – Bay Area Solar Equipment Supplier',
    'Brightify Solar is a Bay Area solar equipment supplier at 1122 Traughber St, Milpitas, CA, selling panels, batteries, inverters, racking and DIY kits.',
    [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
    ],
  ),
  '/trade': withCrumbs(
    '/trade',
    'Trade & Wholesale Solar Supply | Brightify Solar',
    'Contractor and wholesale solar supply from Brightify Solar: pallet pricing, Milpitas and Newark pickup, and nationwide pallet shipping for trade buyers.',
    [
      { name: 'Home', path: '/' },
      { name: 'Trade & Wholesale', path: '/trade' },
    ],
  ),
  '/installers': withCrumbs(
    '/installers',
    'Contractor Solar Equipment & Pallet Supply | Brightify Solar',
    'Pallet quantities of solar panels, inverters, batteries and racking for contractors, with Bay Area pickup in Milpitas and Newark and permit plansets.',
    [
      { name: 'Home', path: '/' },
      { name: 'Contractor Pricing', path: '/installers' },
    ],
  ),
  '/cart': page(
    '/cart',
    'Quote Cart | Brightify Solar',
    'Review solar products in your Brightify Solar cart and request a quote for the full list, including quantities, pickup in Milpitas, and pallet shipping.',
    { robots: 'noindex, follow' },
  ),
  '/price-list': withCrumbs(
    '/price-list',
    'Retail Solar Price List | Brightify Solar',
    'Retail solar panel, inverter, battery and racking prices from Brightify Solar. Retail panel orders have a minimum of 10 panels. Pickup from Milpitas / Newark.',
    [
      { name: 'Home', path: '/' },
      { name: 'Retail Price List', path: '/price-list' },
    ],
  ),
  '/bay-area-solar-panels': withCrumbs(
    '/bay-area-solar-panels',
    'Bay Area Solar Panels – Pickup in Milpitas | Brightify Solar',
    'Buy solar panels in the Bay Area from Brightify Solar in Milpitas. Trina, JA Solar, Jinko and more, with local pickup in Milpitas and Newark.',
    [
      { name: 'Home', path: '/' },
      { name: 'Bay Area Solar Panels', path: '/bay-area-solar-panels' },
    ],
  ),
  '/faq': withCrumbs(
    '/faq',
    'Solar Panel Supply FAQ – Bay Area Pickup | Brightify Solar',
    'Answers about buying solar panels from Brightify Solar: minimum quantities and quantity tiers, Bay Area pickup in Milpitas, shipping, plansets and installation.',
    [
      { name: 'Home', path: '/' },
      { name: 'FAQ', path: '/faq' },
    ],
    [faqPageJsonLd('https://brightifysolar.com/faq#faq', 'https://brightifysolar.com/faq', SITE_FAQS)],
  ),
  '/guides': withCrumbs(
    '/guides',
    GUIDES_HUB.title,
    GUIDES_HUB.description,
    [
      { name: 'Home', path: '/' },
      { name: 'Guides', path: '/guides' },
    ],
    [GUIDES_HUB_JSON_LD],
    { robots: 'index, follow' },
  ),
  '/guides/south-bay-solar-panels': withCrumbs(
    SOUTH_BAY_GUIDE.path,
    SOUTH_BAY_GUIDE.title,
    SOUTH_BAY_GUIDE.description,
    [
      { name: 'Home', path: '/' },
      { name: 'Guides', path: '/guides' },
      { name: 'South Bay Solar Panels', path: SOUTH_BAY_GUIDE.path },
    ],
    SOUTH_BAY_GUIDE.jsonLd,
    { robots: 'index, follow', ogType: 'article' },
  ),
  '/guides/east-bay-solar-panels': withCrumbs(
    EAST_BAY_GUIDE.path,
    EAST_BAY_GUIDE.title,
    EAST_BAY_GUIDE.description,
    [
      { name: 'Home', path: '/' },
      { name: 'Guides', path: '/guides' },
      { name: 'East Bay Solar Panels', path: EAST_BAY_GUIDE.path },
    ],
    EAST_BAY_GUIDE.jsonLd,
    { robots: 'index, follow', ogType: 'article' },
  ),
  '/guides/peninsula-solar-panels': withCrumbs(
    PENINSULA_GUIDE.path,
    PENINSULA_GUIDE.title,
    PENINSULA_GUIDE.description,
    [
      { name: 'Home', path: '/' },
      { name: 'Guides', path: '/guides' },
      { name: 'Peninsula Solar Panels', path: PENINSULA_GUIDE.path },
    ],
    PENINSULA_GUIDE.jsonLd,
    { robots: 'index, follow', ogType: 'article' },
  ),
  '/guides/ja-solar-vs-trina-vs-jinko-bay-area': withCrumbs(
    PANEL_COMPARE_GUIDE.path,
    PANEL_COMPARE_GUIDE.title,
    PANEL_COMPARE_GUIDE.description,
    [
      { name: 'Home', path: '/' },
      { name: 'Guides', path: '/guides' },
      { name: 'JA Solar vs Trina vs Jinko', path: PANEL_COMPARE_GUIDE.path },
    ],
    PANEL_COMPARE_GUIDE.jsonLd,
    { robots: 'index, follow', ogType: 'article' },
  ),
  '/guides/tesla-powerwall-3-vs-eg4-battery-bay-area': withCrumbs(
    BATTERY_COMPARE_GUIDE.path,
    BATTERY_COMPARE_GUIDE.title,
    BATTERY_COMPARE_GUIDE.description,
    [
      { name: 'Home', path: '/' },
      { name: 'Guides', path: '/guides' },
      { name: 'Tesla Powerwall 3 vs EG4', path: BATTERY_COMPARE_GUIDE.path },
    ],
    BATTERY_COMPARE_GUIDE.jsonLd,
    { robots: 'index, follow', ogType: 'article' },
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
    jsonLd: [
      ...DEFAULT_JSON_LD,
      breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: product.category, path: product.categoryUrl },
        { name: `${product.brand} ${product.name}`, path: `/products/${product.slug}` },
      ]),
      productJsonLd(product),
    ],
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
  if (path.startsWith('/guides/')) {
    return getGuideByPath(path) ? STATIC_SEO[path] ?? notFoundSeo() : notFoundSeo()
  }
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
    '/price-list',
    '/bay-area-solar-panels',
    '/faq',
    ...GUIDE_PATHS,
    ...ALL_PRODUCTS.map((p) => `/products/${p.slug}`),
  ]
}

export function getSitemapPaths(): string[] {
  return getPrerenderPaths().filter((path) => path !== '/search' && path !== '/cart')
}

export function getSitemapLastmod(path: string): string {
  return GUIDE_PATHS.includes(path) ? GUIDES_UPDATED_ISO : CONTENT_LASTMOD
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