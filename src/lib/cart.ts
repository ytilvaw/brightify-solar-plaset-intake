import { canUseDom, readStoredJson, writeStoredJson } from './storage'

export const CART_STORAGE_KEY = 'brightify_cart_v2'

const LEGACY_CART_KEYS = [
  'brightify_quote_v1',
  'brightify_inv_quote_v1',
  'brightify_bat_quote_v1',
  'brightify_rack_quote_v1',
  'brightify_diy_quote_v1',
  'brightify_offgrid_quote_v1',
] as const

export const MAX_CART_QTY = 999

export interface CartLine {
  id: string
  qty: number
}

function clampQty(qty: number): number {
  if (!Number.isFinite(qty)) return 0
  return Math.max(0, Math.min(MAX_CART_QTY, Math.floor(qty)))
}

export function normalizeCartLines(raw: unknown): CartLine[] {
  if (!Array.isArray(raw)) return []
  const merged = new Map<string, number>()
  for (const entry of raw) {
    if (typeof entry === 'string' && entry) {
      merged.set(entry, clampQty((merged.get(entry) ?? 0) + 1))
      continue
    }
    if (!entry || typeof entry !== 'object') continue
    const id = 'id' in entry && typeof entry.id === 'string' ? entry.id : ''
    const qty = 'qty' in entry ? clampQty(Number(entry.qty)) : 1
    if (!id || qty <= 0) continue
    merged.set(id, clampQty((merged.get(id) ?? 0) + qty))
  }
  return [...merged.entries()].map(([id, qty]) => ({ id, qty }))
}

function readLegacyLines(): CartLine[] {
  if (!canUseDom()) return []
  const ids: string[] = []
  for (const key of LEGACY_CART_KEYS) {
    const stored = readStoredJson<unknown>(key, [])
    if (!Array.isArray(stored)) continue
    for (const entry of stored) {
      if (typeof entry === 'string' && entry) ids.push(entry)
    }
  }
  return normalizeCartLines(ids)
}

export function loadCartLines(): CartLine[] {
  const stored = readStoredJson<unknown>(CART_STORAGE_KEY, null)
  if (stored != null) return normalizeCartLines(stored)
  const migrated = readLegacyLines()
  if (migrated.length) writeStoredJson(CART_STORAGE_KEY, migrated)
  return migrated
}

export function saveCartLines(lines: CartLine[]): void {
  writeStoredJson(CART_STORAGE_KEY, normalizeCartLines(lines))
}

export function cartCount(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.qty, 0)
}

export function addCartLine(lines: CartLine[], id: string, qty = 1): CartLine[] {
  const nextQty = clampQty(qty)
  if (!id || nextQty <= 0) return lines
  const existing = lines.find((line) => line.id === id)
  if (!existing) return [...lines, { id, qty: nextQty }]
  return lines.map((line) => (line.id === id ? { ...line, qty: clampQty(line.qty + nextQty) } : line))
}

export function setCartLineQty(lines: CartLine[], id: string, qty: number): CartLine[] {
  const nextQty = clampQty(qty)
  if (nextQty <= 0) return lines.filter((line) => line.id !== id)
  if (!lines.some((line) => line.id === id)) return [...lines, { id, qty: nextQty }]
  return lines.map((line) => (line.id === id ? { ...line, qty: nextQty } : line))
}
