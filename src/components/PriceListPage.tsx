import '../store.css'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'
import WhatsAppFab from './WhatsAppFab'
import { ALL_PRODUCTS, type CatalogProduct } from '../lib/productCatalog'

const CATEGORY_ORDER = [
  'Solar Panels',
  'Inverters',
  'Batteries',
  'DIY Kits',
  'Racking',
  'Off-Grid',
] as const

function formatRetailPrice(product: CatalogProduct): string {
  if (product.price == null) return 'Contact us'
  if (product.priceLabel) return product.priceLabel
  return `$${product.price.toLocaleString(undefined, {
    minimumFractionDigits: Number.isInteger(product.price) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`
}

function productsFor(category: string): CatalogProduct[] {
  return ALL_PRODUCTS.filter((product) => product.category === category)
}

export default function PriceListPage() {
  return (
    <div>
      <SiteHeader />
      <main className="info-page price-list-page">
        <div className="wrap">
          <div className="crumb">
            <a href="/">Home</a>
            <span className="sep">/</span>
            <span className="here">Retail Price List</span>
          </div>
          <p className="info-kicker">Retail price list</p>
          <h1>Retail price — No minimum quantity — Pickup from Milpitas / Newark</h1>
          <p className="info-lead">
            These are current listed retail prices from the Brightify Solar catalog. Retail orders
            have no minimum quantity. Panel prices are tiered by quantity: 20 or more, 10 to 19, and
            fewer than 10. Free delivery to areas near Milpitas with the purchase of 15 or more
            panels. Estimated pallet shipping is $300 per pallet within California, $450 to Texas,
            $550 to the East Coast and $600 to Florida. Tax not included. Stock changes daily, so
            confirm availability before ordering.
          </p>
          <p className="price-list-note">
            Wholesale pricing for contractors and installers is available on request.{' '}
            <a href="/trade">Ask for wholesale pricing</a> or call (408) 464-3739.
          </p>

          {CATEGORY_ORDER.map((category) => {
            const rows = productsFor(category)
            if (rows.length === 0) return null
            return (
              <section className="price-list-section" key={category}>
                <h2>{category === 'Racking' ? 'Racking & Mounting' : category}</h2>
                <div className="price-table-wrap">
                  <table className="price-table">
                    <thead>
                      <tr>
                        <th>Brand</th>
                        <th>Model</th>
                        <th>Product</th>
                        <th>Retail price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((product) => (
                        <tr key={product.slug}>
                          <td>{product.brand}</td>
                          <td>{product.model ?? product.sku}</td>
                          <td>
                            <a href={`/products/${product.slug}`}>
                              {product.brand} {product.name}
                            </a>
                          </td>
                          <td>{formatRetailPrice(product)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )
          })}

          <div className="info-actions">
            <a className="btn btn-grad" href="/solar-panels">Shop solar panels</a>
            <a className="btn btn-ghost" href="/contact">Contact for a quote</a>
          </div>
        </div>
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
  )
}
