import '../store.css'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'
import WhatsAppFab from './WhatsAppFab'
import { BUSINESS } from '../lib/business'
import {
  getProductBySlug,
  getRelatedProducts,
  productPath,
  type CatalogProduct,
} from '../lib/productCatalog'
import { useAppLocation } from '../lib/location'
import NotFoundPage from './NotFoundPage'

function formatPrice(product: CatalogProduct): string {
  if (product.price == null) return 'Get a quote'
  if (product.priceLabel) return product.priceLabel
  return `$${product.price.toLocaleString()}`
}

export default function ProductPage() {
  const { pathname } = useAppLocation()
  const slug = pathname.startsWith('/products/') ? pathname.slice('/products/'.length) : ''
  const product = getProductBySlug(slug)

  if (!product) return <NotFoundPage />

  const related = getRelatedProducts(product)
  const quoteHref = `https://wa.me/14084643739?text=${encodeURIComponent(
    `Hi Brightify, I'd like a quote on ${product.brand} ${product.name}${product.model ? ` (${product.model})` : ''}.`,
  )}`

  return (
    <div>
      <SiteHeader />
      <main className="product-page">
        <div className="wrap">
          <nav className="crumb product-crumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span className="sep">/</span>
            <a href={product.categoryUrl}>{product.category}</a>
            <span className="sep">/</span>
            <span className="here">{product.name}</span>
          </nav>

          <article className="product-detail">
            <div className="product-detail-media">
              <img src={product.image} alt={`${product.brand} ${product.name}`} />
            </div>
            <div className="product-detail-copy">
              <p className="product-detail-brand">{product.brand}</p>
              <h1>{product.brand} {product.name}</h1>
              {product.model && <p className="product-detail-model">Model / SKU: {product.model}</p>}
              <p className="product-detail-price">{formatPrice(product)}</p>
              <p className="product-detail-desc">{product.description}</p>
              <p className="product-detail-fulfill">
                {BUSINESS.fulfillment} Pallet pricing applies on category pages where noted.
                Pickup at {BUSINESS.addressLine}. Call <a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a>.
              </p>
              <div className="product-detail-actions">
                <a className="btn btn-grad btn-lg" href={quoteHref}>Request a quote</a>
                <a className="btn btn-ghost btn-lg" href={product.categoryUrl}>Back to {product.category}</a>
                {product.datasheet && (
                  <a className="btn btn-ghost btn-lg" href={product.datasheet} target="_blank" rel="noopener noreferrer">
                    Spec sheet
                  </a>
                )}
              </div>
            </div>
          </article>

          <section className="product-specs-block">
            <h2>Specifications</h2>
            <dl className="product-specs-grid">
              {product.specs.filter((row) => row.value && row.value !== '—' && row.value !== 'N/A').map((row) => (
                <div key={`${row.label}-${row.value}`}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          {related.length > 0 && (
            <section className="product-related">
              <h2>More in {product.category}</h2>
              <div className="product-related-grid">
                {related.map((item) => (
                  <a className="product-related-card" href={productPath(item.slug)} key={item.slug}>
                    <img src={item.image} alt={`${item.brand} ${item.name}`} />
                    <span className="product-related-brand">{item.brand}</span>
                    <strong>{item.name}</strong>
                    <span>{item.price == null ? 'Get a quote' : `$${item.price.toLocaleString(undefined, { minimumFractionDigits: Number.isInteger(item.price) ? 0 : 2, maximumFractionDigits: 2 })}`}</span>
                  </a>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
  )
}
