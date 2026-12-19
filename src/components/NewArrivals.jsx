import { useState, useEffect } from 'react'
import { getNewArrivals } from '../firebase/firestore'
import { Link } from 'react-router-dom'
import ProductCard from './ProductCard'
import { Sparkles } from 'lucide-react'

export default function NewArrivals() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchNewArrivals() {
      try {
        const arrivals = await getNewArrivals()
        setProducts(arrivals)
      } catch (err) {
        console.warn('Could not fetch new arrivals:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchNewArrivals()
  }, [])

  if (!loading && products.length === 0) return null

  return (
    <section
      id="new-arrivals"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center"
      style={{ backgroundColor: 'var(--color-white)' }}
    >
      <div className="max-w-7xl w-full mx-auto">
        {/* Section header */}
        <div className="text-center mb-12" style={{ animation: 'slide-up 0.6s ease-out both' }}>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12" style={{ backgroundColor: 'var(--color-rose-light)' }} />
            <Sparkles size={20} style={{ color: 'var(--color-rose)' }} />
            <div className="h-px w-12" style={{ backgroundColor: 'var(--color-rose-light)' }} />
          </div>
          <h2 className="section-title">New Arrivals</h2>
          <p className="section-subtitle">Fresh finds, just for you 🌸</p>
        </div>

        {/* Loading skeletons */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="skeleton" style={{ height: '380px' }} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(0, 4).map((product, i) => (
              <div
                key={product.id}
                style={{ animation: `slide-up 0.5s ease-out ${i * 0.1}s both` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}

        {/* View All Button */}
        <div className="mt-12 text-center">
          <Link 
            to="/shop" 
            className="btn-outline text-base px-10 py-3"
            style={{ textDecoration: 'none' }}
          >
            See All Products
          </Link>
        </div>
      </div>
    </section>
  )
}
