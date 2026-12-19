import { cartEmailHref, cartSubtotal, cartWhatsAppHref, formatCartMoney, type CartItem } from '../lib/cartItems'
import { useCart } from '../lib/cartContext'

const Arrow = ({ size = 14 }: { size?: number }) => (
  <svg className="arrow" width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M2 7h10m0 0L8 3m4 4L8 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export function CartLineRow({ item }: { item: CartItem }) {
  const { setQty, remove } = useCart()
  const { product, qty } = item
  const unit = product.price
  const lineTotal = unit == null ? null : unit * qty

  return (
    <div className="q-item cart-line">
      <a className="cart-line-media" href={`/products/${product.slug}`}>
        <img src={product.image} alt={`${product.brand} ${product.name}`} />
      </a>
      <div className="q-meta">
        <div className="nm">
          <a href={`/products/${product.slug}`}>{product.brand} {product.name}</a>
        </div>
        <div className="sp">{product.model || product.sku} · {product.category}</div>
        <div className="cart-line-controls">
          <div className="cart-stepper">
            <button type="button" className="cart-stepper-btn" aria-label={`Decrease ${product.name} quantity`} onClick={() => setQty(product.id, qty - 1)}>−</button>
            <span className="cart-stepper-qty">{qty}</span>
            <button type="button" className="cart-stepper-btn" aria-label={`Increase ${product.name} quantity`} onClick={() => setQty(product.id, qty + 1)}>+</button>
          </div>
          <button type="button" className="q-remove" onClick={() => remove(product.id)}>Remove</button>
        </div>
      </div>
      <div className="q-price">
        {unit == null ? 'Quote' : formatCartMoney(lineTotal ?? 0)}
        {unit != null && qty > 1 && <span className="cart-unit-price">{formatCartMoney(unit)} each</span>}
      </div>
    </div>
  )
}

export function CartQuoteActions({ items }: { items: CartItem[] }) {
  const disabled = items.length === 0
  return (
    <div className="cart-quote-actions">
      <a
        className="btn btn-grad btn-lg"
        href={disabled ? undefined : cartWhatsAppHref(items)}
        target="_blank"
        rel="noopener noreferrer"
        aria-disabled={disabled}
        style={{ pointerEvents: disabled ? 'none' : 'auto', opacity: disabled ? 0.5 : 1, justifyContent: 'center' }}
      >
        Request Quote <Arrow />
      </a>
      <a
        className="btn btn-ghost btn-lg"
        href={disabled ? undefined : cartEmailHref(items)}
        aria-disabled={disabled}
        style={{ pointerEvents: disabled ? 'none' : 'auto', opacity: disabled ? 0.5 : 1, justifyContent: 'center' }}
      >
        Email quote <Arrow />
      </a>
    </div>
  )
}

export function CartTotals({ items }: { items: CartItem[] }) {
  const subtotal = cartSubtotal(items)
  return (
    <div className="cart-totals">
      <div className="cart-totals-row">
        <span>Items</span>
        <strong>{items.reduce((sum, item) => sum + item.qty, 0)}</strong>
      </div>
      <div className="cart-totals-row">
        <span>Subtotal</span>
        <strong>{subtotal == null ? 'Quote on request' : formatCartMoney(subtotal)}</strong>
      </div>
    </div>
  )
}
