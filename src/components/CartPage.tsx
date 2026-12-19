import { useMemo } from 'react'
import '../store.css'
import { resolveCartItems } from '../lib/cartItems'
import { useCart } from '../lib/cartContext'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'
import WhatsAppFab from './WhatsAppFab'
import { CartLineRow, CartQuoteActions, CartTotals } from './CartSummary'

export default function CartPage() {
  const { lines, count, clear } = useCart()
  const items = useMemo(() => resolveCartItems(lines), [lines])

  return (
    <div>
      <SiteHeader />
      <main className="cart-page">
        <div className="wrap">
          <nav className="crumb product-crumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span className="sep">/</span>
            <span className="here">Cart</span>
          </nav>
          <p className="info-kicker">Quote cart</p>
          <h1>Your cart</h1>
          <p className="cart-page-lead">
            Review products and quantities, then request a quote for the full list. We'll confirm pricing, pallet rates, and shipping.
          </p>

          {items.length === 0 ? (
            <div className="cart-empty">
              <p>Your cart is empty.</p>
              <a className="btn btn-grad btn-lg" href="/solar-panels">Browse products</a>
            </div>
          ) : (
            <div className="cart-layout">
              <section className="cart-lines" aria-label="Cart items">
                {items.map((item) => <CartLineRow key={item.id} item={item} />)}
              </section>
              <aside className="cart-checkout">
                <h2>Checkout</h2>
                <CartTotals items={items} />
                <p className="drawer-note">
                  {count} {count === 1 ? 'item' : 'items'} ready for a quote. Request Quote sends the full cart summary.
                </p>
                <CartQuoteActions items={items} />
                <button type="button" className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center' }} onClick={clear}>
                  Clear cart
                </button>
              </aside>
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
  )
}
