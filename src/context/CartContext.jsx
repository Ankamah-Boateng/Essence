import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { useAuth } from './AuthContext'
import { saveUserProfile } from '../firebase/firestore'

const STORAGE_KEY = 'essence-cart-v1'
const MAX_QTY = 20

const CartContext = createContext(null)

const key = (list) => JSON.stringify(list || [])

// Combine two bags, keeping the larger quantity of any product in both.
function mergeBags(a, b) {
  const map = new Map()
  for (const i of [...a, ...b]) {
    const prev = map.get(i.id)
    map.set(i.id, prev ? { ...prev, qty: Math.min(MAX_QTY, Math.max(prev.qty, i.qty)) } : i)
  }
  return [...map.values()].slice(0, 50)
}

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

  // Signed-in customers: the bag is saved to their account and follows them
  // across devices. A guest bag is merged in when they sign in.
  const { user, profile } = useAuth()
  const syncedUid = useRef(null)   // uid whose saved bag has been merged
  const lastRemote = useRef(null)  // the bag as last seen in / sent to the account
  const prevUid = useRef(undefined)

  useEffect(() => {
    const uid = user?.uid || null
    // Signing out empties the bag on this device.
    if (prevUid.current && !uid) { setItems([]); syncedUid.current = null; lastRemote.current = null }
    if (user !== undefined) prevUid.current = uid
  }, [user])

  useEffect(() => {
    if (!user || !profile) return
    const remote = Array.isArray(profile.cart) ? profile.cart : []
    if (syncedUid.current !== user.uid) {
      syncedUid.current = user.uid
      lastRemote.current = key(remote)
      setItems((local) => mergeBags(remote, local))
      return
    }
    // A change made on another device.
    if (key(remote) !== lastRemote.current) {
      lastRemote.current = key(remote)
      setItems(remote)
    }
  }, [user, profile])

  useEffect(() => {
    if (!user || syncedUid.current !== user.uid || key(items) === lastRemote.current) return undefined
    const t = setTimeout(() => {
      lastRemote.current = key(items)
      saveUserProfile(user.uid, { cart: items }).catch((err) => console.warn('Bag not saved to account:', err?.message || err))
    }, 600)
    return () => clearTimeout(t)
  }, [items, user])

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
