import { useEffect, useState } from 'react'
import { getAllProducts } from '../firebase/firestore'
import { SAMPLE_PRODUCTS } from '../data/sampleProducts'

// Normalises a Firestore product so the storefront can rely on every field.
function normalise(p) {
  const created = p.createdAt?.toMillis ? p.createdAt.toMillis() : Number(p.createdAt) || 0
  return {
    ...p,
    price: Number(p.price) || 0,
    imageUrl: p.imageUrl || '',
    inStock: p.inStock !== false,
    isNewArrival: !!p.isNewArrival,
    isBestSeller: !!p.isBestSeller,
    createdAt: created,
  }
}

function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), ms)),
  ])
}

// One shared request for the whole session.
let cache = null
function loadProducts() {
  if (!cache) {
    cache = withTimeout(getAllProducts(), 4000)
      .then((list) => {
        const live = list.map(normalise)
        return live.length ? { products: live, isSample: false } : { products: SAMPLE_PRODUCTS, isSample: true }
      })
      .catch((err) => {
        console.warn('Using sample catalogue — could not load products from Firestore:', err?.message || err)
        return { products: SAMPLE_PRODUCTS, isSample: true }
      })
  }
  return cache
}

export function useProducts() {
  const [state, setState] = useState({ products: [], isSample: false, loading: true })

  useEffect(() => {
    let active = true
    loadProducts().then((res) => { if (active) setState({ ...res, loading: false }) })
    return () => { active = false }
  }, [])

  return state
}

export function useProduct(id) {
  const { products, isSample, loading } = useProducts()
  return { product: products.find((p) => p.id === id) || null, products, isSample, loading }
}
