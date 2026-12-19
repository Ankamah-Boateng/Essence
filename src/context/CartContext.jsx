import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'essence-cart-v1'
const MAX_QTY = 20

const CartContext = createContext(null)

function readStored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.filter((i) => i && i.id && i.qty > 0) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStored)

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)) } catch { /* storage full or blocked */ }
  }, [items])

  // Keep tabs in sync.
  useEffect(() => {
    const onStorage = (e) => { if (e.key === STORAGE_KEY) setItems(readStored()) }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const value = useMemo(() => {
    const add = (product, qty = 1) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.id === product.id)
        if (existing) {
          return prev.map((i) => (i.id === product.id ? { ...i, qty: Math.min(MAX_QTY, i.qty + qty) } : i))
        }
        const { id, name, price, imageUrl, category } = product
        return [...prev, { id, name, price: Number(price) || 0, imageUrl: imageUrl || '', category, qty: Math.min(MAX_QTY, qty) }]
      })
    }
    const setQty = (id, qty) => {
      setItems((prev) =>
        qty <= 0 ? prev.filter((i) => i.id !== id) : prev.map((i) => (i.id === id ? { ...i, qty: Math.min(MAX_QTY, qty) } : i))
      )
    }
    const remove = (id) => setItems((prev) => prev.filter((i) => i.id !== id))
    const clear = () => setItems([])

    const count = items.reduce((n, i) => n + i.qty, 0)
    const subtotal = items.reduce((n, i) => n + i.qty * i.price, 0)

    return { items, count, subtotal, add, setQty, remove, clear, MAX_QTY }
  }, [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}
