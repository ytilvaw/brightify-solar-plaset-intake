import { useState } from 'react'
import '../store.css'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'
import WhatsAppFab from './WhatsAppFab'
import AddToCartButton from './AddToCartButton'
import { BUSINESS } from '../lib/business'
import { useCart } from '../lib/cartContext'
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

function ProductCartActions({ productId }: { productId: string }) {
  const { qtyOf, add } = useCart()
  const qty = qtyOf(productId)
  const [pendingQty, setPendingQty] = useState(1)

  if (qty > 0) {
    return (
      <div className="product-cart-actions">
        <AddToCartButton productId={productId} size="lg" />
        <span className="product-cart-feedback">Added to Cart</span>
        <a className="btn btn-ghost btn-lg" href="/cart">View cart</a>
      </div>
    )
  }

  return (
    <div className="product-cart-actions">
      <div className="cart-stepper cart-stepper-lg" aria-label="Quantity">
        <button
          type="button"
          className="cart-stepper-btn"
          aria-label="Decrease quantity"
          onClick={() => setPendingQty((value) => Math.max(1, value - 1))}
        >
          −
        </button>
        <span className="cart-stepper-qty">{pendingQty}</span>
        <button
          type="button"
          className="cart-stepper-btn"
          aria-label="Increase quantity"
          onClick={() => setPendingQty((value) => value + 1)}
        >
          +
        </button>
      </div>
      <button type="button" className="btn btn-grad btn-lg" onClick={() => add(productId, pendingQty)}>
        Add to Cart
      </button>
    </div>
  )
}

export default function ProductPage() {
  const { pathname } = useAppLocation()
  const slug = pathname.startsWith('/products/') ? pathname.slice('/products/'.length) : ''
  const product = getProductBySlug(slug)

  if (!product) return <NotFoundPage />

  const related = getRelatedProducts(product)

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
                <ProductCartActions productId={product.id} />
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
                  <article className="product-related-card" key={item.slug}>
                    <a href={productPath(item.slug)}>
                      <img src={item.image} alt={`${item.brand} ${item.name}`} />
                      <span className="product-related-brand">{item.brand}</span>
                      <strong>{item.name}</strong>
                      <span>{item.price == null ? 'Get a quote' : `$${item.price.toLocaleString(undefined, { minimumFractionDigits: Number.isInteger(item.price) ? 0 : 2, maximumFractionDigits: 2 })}`}</span>
                    </a>
                    <AddToCartButton productId={item.id} />
                  </article>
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
