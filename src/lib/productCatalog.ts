import { PRODUCTS as PANELS, type Product as Panel } from '../components/SolarPanelsPage'
import { BATTERIES, type Battery } from '../components/BatteriesPage'
import { INVERTERS, type Inverter } from '../components/InvertersPage'
import { PRODUCTS as RACKING, type RackingItem } from '../components/RackingPage'
import { KITS, type Kit } from '../components/DIYPage'
import { PRODUCTS as OFFGRID, type OffGridProduct } from '../components/OffGridPage'
import { FEATURED_KITS } from '../components/StoreLandingPage'
import { SITE_URL } from './business'

export interface SpecRow {
  label: string
  value: string
}

export interface CatalogProduct {
  id: string
  slug: string
  brand: string
  name: string
  model?: string
  sku: string
  price: number | null
  priceLabel?: string
  image: string
  category: string
  categoryUrl: string
  description: string
  specs: SpecRow[]
  datasheet?: string
  tags: string[]
  availability: 'InStock' | 'PreOrder'
}

function productUrl(slug: string): string {
  return `/products/${slug}`
}

function absImage(image: string): string {
  return image.startsWith('http') ? image : `${SITE_URL}${image}`
}

function panelProduct(p: Panel): CatalogProduct {
  return {
    id: p.id,
    slug: p.id,
    brand: p.brand,
    name: p.name,
    model: p.model,
    sku: p.model,
    price: p.price,
    priceLabel: `${p.pricePerW} · $${p.price.toFixed(2)} / panel`,
    image: p.image,
    category: 'Solar Panels',
    categoryUrl: '/solar-panels',
    description: `${p.brand} ${p.name} (${p.model}) is a ${p.watt}W ${p.tech} solar panel with ${p.eff} efficiency, ${p.dims}, ${p.weight}. ${p.use === 'res' ? 'Residential' : 'Commercial'} module with ${p.productWarranty} product warranty and ${p.powerWarranty} power warranty.`,
    specs: [
      { label: 'Brand', value: p.brand },
      { label: 'Model', value: p.model },
      { label: 'Wattage', value: `${p.watt} W` },
      { label: 'Efficiency', value: p.eff },
      { label: 'Technology', value: p.tech },
      { label: 'Dimensions', value: p.dims },
      { label: 'Weight', value: p.weight },
      { label: 'Use', value: p.use === 'res' ? 'Residential' : 'Commercial' },
      { label: 'Product warranty', value: p.productWarranty },
      { label: 'Power warranty', value: p.powerWarranty },
      { label: 'Price per watt', value: p.pricePerW },
    ],
    datasheet: p.datasheet,
    tags: p.tags,
    availability: 'InStock',
  }
}

function batteryProduct(p: Battery): CatalogProduct {
  const priceText = p.price == null ? 'Contact us for current pricing.' : `Listed at $${p.price.toLocaleString()}.`
  return {
    id: p.id,
    slug: p.id,
    brand: p.brand,
    name: p.name,
    model: p.model,
    sku: p.model,
    price: p.price,
    image: p.image,
    category: 'Batteries',
    categoryUrl: '/batteries',
    description: `${p.brand} ${p.name} (${p.model}) is a ${p.kwh} kWh ${p.chemistry} battery, ${p.voltage}, ${p.dims}, ${p.weight}, ${p.ip}. ${p.warranty} warranty.${p.note ? ` ${p.note}.` : ''}${p.certifications ? ` Certifications: ${p.certifications}.` : ''} ${priceText}`,
    specs: [
      { label: 'Brand', value: p.brand },
      { label: 'Model', value: p.model },
      { label: 'Capacity', value: `${p.kwh} kWh` },
      { label: 'Voltage', value: p.voltage },
      { label: 'Chemistry', value: p.chemistry },
      { label: 'Dimensions', value: p.dims },
      { label: 'Weight', value: p.weight },
      { label: 'Ingress protection', value: p.ip },
      { label: 'Warranty', value: p.warranty },
      ...(p.certifications ? [{ label: 'Certifications', value: p.certifications }] : []),
      ...(p.note ? [{ label: 'Notes', value: p.note }] : []),
    ],
    datasheet: p.datasheet,
    tags: p.tags,
    availability: 'InStock',
  }
}

function inverterProduct(p: Inverter): CatalogProduct {
  const priceText = p.price == null ? 'Contact us for current pricing.' : `Listed at $${p.price.toLocaleString()}.`
  const typeLabel = p.type === 'offgrid' ? 'off-grid' : p.type === 'hybrid' ? 'hybrid' : 'microinverter'
  return {
    id: p.id,
    slug: p.id,
    brand: p.brand,
    name: p.name,
    model: p.model,
    sku: p.model,
    price: p.price,
    image: p.image,
    category: 'Inverters',
    categoryUrl: '/inverters',
    description: `${p.brand} ${p.name} (${p.model}) is a ${p.kw} kW ${typeLabel} inverter with ${p.pvInputKw} kW PV input, ${p.battVoltage} battery voltage, ${p.mpptChannels} MPPT channel${p.mpptChannels === 1 ? '' : 's'}, ${p.outputVoltage} ${p.phase}. ${p.warranty} warranty.${p.certifications ? ` ${p.certifications}.` : ''}${p.parallel && p.parallel !== '—' ? ` Parallel: ${p.parallel}.` : ''} ${priceText}`,
    specs: [
      { label: 'Brand', value: p.brand },
      { label: 'Model', value: p.model },
      { label: 'Rated output', value: `${p.kw} kW` },
      { label: 'Max PV input', value: `${p.pvInputKw} kW` },
      { label: 'Battery voltage', value: p.battVoltage },
      { label: 'MPPT channels', value: String(p.mpptChannels) },
      { label: 'Output voltage', value: p.outputVoltage },
      { label: 'Phase', value: p.phase },
      { label: 'Type', value: typeLabel },
      { label: 'Dimensions', value: p.dims },
      { label: 'Weight', value: p.weight },
      { label: 'Warranty', value: p.warranty },
      ...(p.certifications ? [{ label: 'Certifications', value: p.certifications }] : []),
      ...(p.parallel ? [{ label: 'Parallel', value: p.parallel }] : []),
    ],
    datasheet: p.datasheet,
    tags: p.tags,
    availability: p.flag === 'Pre-order' ? 'PreOrder' : 'InStock',
  }
}

function rackingProduct(p: RackingItem): CatalogProduct {
  return {
    id: p.id,
    slug: p.id,
    brand: p.brand,
    name: p.name,
    model: p.partNumber,
    sku: p.partNumber,
    price: p.price,
    priceLabel: `$${p.price.toFixed(2)} ${p.unit}`,
    image: p.image,
    category: 'Racking',
    categoryUrl: '/racking',
    description: `${p.brand} ${p.name} (${p.partNumber}): ${p.description} Material: ${p.material}. Compatibility: ${p.compatibility}.${p.certifications ? ` Certifications: ${p.certifications}.` : ''} Listed at $${p.price.toFixed(2)} ${p.unit}.`,
    specs: [
      { label: 'Brand', value: p.brand },
      { label: 'Part number', value: p.partNumber },
      { label: 'Material', value: p.material },
      { label: 'Compatibility', value: p.compatibility },
      { label: 'Unit', value: p.unit },
      ...(p.certifications ? [{ label: 'Certifications', value: p.certifications }] : []),
    ],
    datasheet: p.datasheet,
    tags: p.tags,
    availability: 'InStock',
  }
}

function kitBrand(k: Kit): string {
  if (k.tags.includes('eg4')) return 'EG4'
  if (k.tags.includes('ruixu')) return 'RUiXU'
  if (k.tags.includes('ecoflow')) return 'EcoFlow'
  return 'Brightify Solar'
}

function kitProduct(k: Kit): CatalogProduct {
  const brand = kitBrand(k)
  return {
    id: k.id,
    slug: k.id,
    brand,
    name: k.name,
    model: k.id,
    sku: k.id,
    price: k.price,
    image: k.image,
    category: 'DIY Kits',
    categoryUrl: '/diy-kits',
    description: `${k.name}: ${k.tagline}. Includes ${k.components.join('; ')}. ${k.solarKw} kW solar and ${k.batteryKwh} kWh battery. Listed at $${k.price.toLocaleString()}.`,
    specs: [
      { label: 'Brand', value: brand },
      { label: 'Solar', value: `${k.solarKw} kW` },
      { label: 'Battery', value: `${k.batteryKwh} kWh` },
      { label: 'Type', value: k.type },
      { label: 'Tagline', value: k.tagline },
      ...k.components.map((c, i) => ({ label: `Component ${i + 1}`, value: c })),
    ],
    tags: k.tags,
    availability: 'InStock',
  }
}

function offgridProduct(p: OffGridProduct): CatalogProduct {
  return {
    id: p.id,
    slug: p.id,
    brand: p.brand,
    name: p.name,
    model: p.id,
    sku: p.id,
    price: p.price,
    image: p.image,
    category: 'Off-Grid',
    categoryUrl: '/offgrid',
    description: `${p.brand} ${p.name}: ${p.tagline}. Includes ${p.components.join('; ')}. ${p.outputKw} kW output and ${p.capacityKwh} kWh capacity. Listed at $${p.price.toLocaleString()}.`,
    specs: [
      { label: 'Brand', value: p.brand },
      { label: 'Output', value: `${p.outputKw} kW` },
      { label: 'Capacity', value: `${p.capacityKwh} kWh` },
      { label: 'Tagline', value: p.tagline },
      ...p.components.map((c, i) => ({ label: `Component ${i + 1}`, value: c })),
    ],
    tags: p.tags,
    availability: 'InStock',
  }
}

function featuredKitBrand(name: string): string {
  if (/enphase/i.test(name)) return 'Enphase'
  if (/tesla/i.test(name)) return 'Tesla'
  if (/eg4/i.test(name)) return 'EG4'
  if (/ruixu/i.test(name)) return 'RUiXU'
  if (/ecoflow/i.test(name)) return 'EcoFlow'
  return 'Brightify Solar'
}

function featuredKitProduct(k: (typeof FEATURED_KITS)[number]): CatalogProduct {
  const brand = featuredKitBrand(k.name)
  return {
    id: k.key,
    slug: k.key,
    brand,
    name: k.name,
    model: k.key,
    sku: k.key,
    price: k.price,
    image: k.image,
    category: 'DIY Kits',
    categoryUrl: '/diy-kits',
    description: `${k.name} from Brightify Solar. ${k.specs.join(' · ')}. Listed at $${k.price.toLocaleString()}.`,
    specs: [
      { label: 'Brand', value: brand },
      ...k.specs.map((s, i) => ({ label: `Spec ${i + 1}`, value: s })),
    ],
    tags: ['kit', brand.toLowerCase()],
    availability: 'InStock',
  }
}

const FEATURED_ONLY_KITS = FEATURED_KITS.filter(
  (kit) => !KITS.some((existing) => existing.id === kit.key),
)

export const ALL_PRODUCTS: CatalogProduct[] = [
  ...PANELS.map(panelProduct),
  ...BATTERIES.map(batteryProduct),
  ...INVERTERS.map(inverterProduct),
  ...RACKING.map(rackingProduct),
  ...KITS.map(kitProduct),
  ...FEATURED_ONLY_KITS.map(featuredKitProduct),
  ...OFFGRID.map(offgridProduct),
]

const BY_SLUG = new Map(ALL_PRODUCTS.map((p) => [p.slug, p]))

export function getProductBySlug(slug: string): CatalogProduct | undefined {
  return BY_SLUG.get(slug)
}

export function getRelatedProducts(product: CatalogProduct, limit = 4): CatalogProduct[] {
  return ALL_PRODUCTS.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, limit)
}

export function productPath(slug: string): string {
  return productUrl(slug)
}

export function productAbsoluteUrl(slug: string): string {
  return `${SITE_URL}${productUrl(slug)}`
}

export function productImageUrl(product: CatalogProduct): string {
  return absImage(product.image)
}

export function searchProducts(query: string): CatalogProduct[] {
  const q = query.toLowerCase().trim()
  if (!q) return []
  const terms = q.split(/\s+/)
  return ALL_PRODUCTS.filter((item) => {
    const haystack = [item.brand, item.name, item.model ?? '', item.category, item.description, ...item.tags]
      .join(' ')
      .toLowerCase()
    return terms.every((t) => haystack.includes(t))
  })
}

export function productJsonLd(product: CatalogProduct) {
  const offer: Record<string, unknown> = {
    '@type': 'Offer',
    priceCurrency: 'USD',
    availability: `https://schema.org/${product.availability}`,
    url: productAbsoluteUrl(product.slug),
    itemCondition: 'https://schema.org/NewCondition',
  }
  if (product.price != null) {
    offer.price = product.price
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${product.brand} ${product.name}`,
    description: product.description,
    image: productImageUrl(product),
    brand: { '@type': 'Brand', name: product.brand },
    sku: product.sku,
    mpn: product.model ?? product.sku,
    url: productAbsoluteUrl(product.slug),
    offers: offer,
  }
}
