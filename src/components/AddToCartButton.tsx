import { useCart } from '../lib/cartContext'

const Plus = () => (
  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
    <path d="M6.5 1.5v10M1.5 6.5h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)

export default function AddToCartButton({
  productId,
  size = 'sm',
}: {
  productId: string
  size?: 'sm' | 'lg'
}) {
  const { qtyOf, add, setQty } = useCart()
  const qty = qtyOf(productId)

  if (qty > 0) {
    return (
      <div className={`cart-stepper${size === 'lg' ? ' cart-stepper-lg' : ''}`}>
        <button
          type="button"
          className="cart-stepper-btn"
          aria-label="Decrease quantity"
          onClick={() => setQty(productId, qty - 1)}
        >
          −
        </button>
        <span className="cart-stepper-qty" aria-live="polite">{qty}</span>
        <button
          type="button"
          className="cart-stepper-btn"
          aria-label="Increase quantity"
          onClick={() => setQty(productId, qty + 1)}
        >
          +
        </button>
      </div>
    )
  }

  return (
    <button
      type="button"
      className={`btn-add${size === 'lg' ? ' btn-add-lg' : ''}`}
      onClick={() => add(productId)}
    >
      <span className="ic"><Plus /></span>
      Add to Cart
    </button>
  )
}
