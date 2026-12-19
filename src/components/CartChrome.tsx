import { useMemo } from 'react'
import { resolveCartItems } from '../lib/cartItems'
import { useCart } from '../lib/cartContext'
import { useAppLocation } from '../lib/location'
import { CartLineRow, CartQuoteActions, CartTotals } from './CartSummary'

const Close = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)

const Arrow = ({ size = 14 }: { size?: number }) => (
  <svg className="arrow" width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M2 7h10m0 0L8 3m4 4L8 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export default function CartChrome() {
  const { lines, count, drawerOpen, closeDrawer, openDrawer, clear } = useCart()
  const items = useMemo(() => resolveCartItems(lines), [lines])
  const { pathname } = useAppLocation()
  const onCartPage = pathname === '/cart'

  return (
    <>
      {!onCartPage && (
        <div className={`quote-bar${count ? ' show' : ''}`}>
          <span className="qb-count">
            <span className="qb-badge">{count}</span>
            {count === 1 ? 'item' : 'items'} in your cart
          </span>
          <button type="button" className="qb-review" onClick={openDrawer}>Review</button>
          <a className="btn btn-grad btn-sm" href="/cart">View cart <Arrow /></a>
        </div>
      )}

      <div className={`drawer-scrim${drawerOpen ? ' show' : ''}`} onClick={closeDrawer}></div>
      <aside className={`drawer${drawerOpen ? ' show' : ''}`} aria-hidden={!drawerOpen} aria-label="Shopping cart">
        <div className="drawer-hd">
          <h3>Your cart{count ? ` · ${count}` : ''}</h3>
          <button type="button" className="drawer-close" onClick={closeDrawer} aria-label="Close"><Close /></button>
        </div>
        <div className="drawer-body">
          {items.length === 0 ? (
            <div className="drawer-empty">Your cart is empty.<br />Tap "Add to Cart" on any product to start.</div>
          ) : (
            items.map((item) => <CartLineRow key={item.id} item={item} />)
          )}
        </div>
        <div className="drawer-ft">
          {items.length > 0 && <CartTotals items={items} />}
          <p className="drawer-note">
            Review quantities here, then request a quote for the full cart. We'll confirm pricing, shipping, and availability.
          </p>
          <CartQuoteActions items={items} />
          <a className="btn btn-ghost" href="/cart" style={{ width: '100%', justifyContent: 'center' }} onClick={closeDrawer}>
            Open cart page
          </a>
          {items.length > 0 && (
            <button type="button" className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center' }} onClick={clear}>
              Clear cart
            </button>
          )}
        </div>
      </aside>
    </>
  )
}
