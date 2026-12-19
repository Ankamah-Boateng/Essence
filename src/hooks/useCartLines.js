import { useMemo } from 'react'
import { useCart } from '../context/CartContext'
import { useProducts } from './useProducts'

// Cart items joined with the current catalogue, so prices and availability
// shown in the cart and at checkout are always up to date.
export function useCartLines() {
  const cart = useCart()
  const { products, loading } = useProducts()

  return useMemo(() => {
    const lines = cart.items.map((item) => {
      const live = products.find((p) => p.id === item.id)
      const price = live ? live.price : item.price
      return {
        ...item,
        name: live?.name || item.name,
        imageUrl: live?.imageUrl ?? item.imageUrl,
        category: live?.category || item.category,
        price,
        inStock: live ? live.inStock : true,
        missing: !loading && !live,
        lineTotal: price * item.qty,
      }
    })
    const subtotal = lines.reduce((n, l) => n + l.lineTotal, 0)
    const unavailable = lines.filter((l) => !l.inStock || l.missing)
    return { ...cart, lines, subtotal, unavailable, loading }
  }, [cart, products, loading])
}
