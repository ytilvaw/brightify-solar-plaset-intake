import type { CartLine } from './cart'
import { getProductBySlug, type CatalogProduct } from './productCatalog'

export interface CartItem extends CartLine {
  product: CatalogProduct
}

export function resolveCartItems(lines: CartLine[]): CartItem[] {
  return lines.flatMap((line) => {
    const product = getProductBySlug(line.id)
    return product ? [{ ...line, product }] : []
  })
}

export function formatCartMoney(amount: number): string {
  return `$${amount.toLocaleString(undefined, {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`
}

export function cartSubtotal(items: CartItem[]): number | null {
  if (!items.length) return 0
  if (items.some((item) => item.product.price == null)) return null
  return items.reduce((sum, item) => sum + (item.product.price ?? 0) * item.qty, 0)
}

export function cartQuoteLines(items: CartItem[]): string[] {
  return items.map((item) => {
    const { product, qty } = item
    const sku = product.model || product.sku
    const unit = product.price == null ? 'pricing TBD' : `${formatCartMoney(product.price)} each`
    const lineTotal = product.price == null ? '' : ` (${formatCartMoney(product.price * qty)})`
    return `• ${qty}× ${product.brand} ${product.name}${sku ? ` (${sku})` : ''} — ${unit}${lineTotal}`
  })
}

export function cartWhatsAppHref(items: CartItem[]): string {
  const lines = cartQuoteLines(items)
  const text = `Hi Brightify, I'd like a quote on these items:\n${lines.join('\n')}`
  return `https://wa.me/14084643739?text=${encodeURIComponent(text)}`
}

export function cartEmailHref(items: CartItem[]): string {
  const lines = cartQuoteLines(items)
  const body = `Hi Brightify,\n\nI'd like a quote on these items:\n\n${lines.join('\n')}\n\nThank you.`
  return `mailto:info@brightifysolar.com?subject=${encodeURIComponent('Quote request — Cart')}&body=${encodeURIComponent(body)}`
}
