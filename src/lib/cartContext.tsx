import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  addCartLine,
  cartCount,
  loadCartLines,
  saveCartLines,
  setCartLineQty,
  type CartLine,
} from './cart'

interface CartContextValue {
  ready: boolean
  lines: CartLine[]
  count: number
  drawerOpen: boolean
  qtyOf: (id: string) => number
  add: (id: string, qty?: number) => void
  setQty: (id: string, qty: number) => void
  remove: (id: string) => void
  clear: () => void
  openDrawer: () => void
  closeDrawer: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([])
  const [ready, setReady] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    setLines(loadCartLines())
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    saveCartLines(lines)
  }, [lines, ready])

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key && event.key !== 'brightify_cart_v2') return
      setLines(loadCartLines())
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const add = useCallback((id: string, qty = 1) => {
    setLines((current) => addCartLine(current, id, qty))
  }, [])

  const setQty = useCallback((id: string, qty: number) => {
    setLines((current) => setCartLineQty(current, id, qty))
  }, [])

  const remove = useCallback((id: string) => {
    setLines((current) => current.filter((line) => line.id !== id))
  }, [])

  const clear = useCallback(() => setLines([]), [])
  const openDrawer = useCallback(() => setDrawerOpen(true), [])
  const closeDrawer = useCallback(() => setDrawerOpen(false), [])

  const qtyOf = useCallback(
    (id: string) => lines.find((line) => line.id === id)?.qty ?? 0,
    [lines],
  )

  const count = useMemo(() => cartCount(lines), [lines])

  const value = useMemo<CartContextValue>(
    () => ({
      ready,
      lines,
      count,
      drawerOpen,
      qtyOf,
      add,
      setQty,
      remove,
      clear,
      openDrawer,
      closeDrawer,
    }),
    [ready, lines, count, drawerOpen, qtyOf, add, setQty, remove, clear, openDrawer, closeDrawer],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider')
  }
  return ctx
}
