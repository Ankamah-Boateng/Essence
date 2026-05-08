import { useState, useEffect } from 'react'
import { getAllProducts } from '../firebase/firestore'
import ProductCard from './ProductCard'
import { Search, SlidersHorizontal } from 'lucide-react'

const CATEGORIES = [
  'All',
  'Jewelleries',
  'Hair Accessories',
  'Gift Packages',
  'Customised Items',
]

export default function ProductGrid() {
  const [products, setProducts] = useState([])
  const [filtered, setFiltered] = useState([])
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProducts() {
      try {
        const allProducts = await getAllProducts()
        setProducts(allProducts)
        setFiltered(allProducts)
      } catch (err) {
        console.warn('Could not fetch products:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  useEffect(() => {
    let result = products

    if (activeCategory !== 'All') {
      result = result.filter(p => p.category === activeCategory)
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(p =>
        p.name?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q)
      )
    }

    setFiltered(result)
  }, [activeCategory, searchQuery, products])

  return (
    <section
      id="products"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: 'var(--color-cream)' }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-10">
          <h2 className="section-title">Our Collection</h2>
          <p className="section-subtitle">Handpicked accessories for every occasion</p>
        </div>

        {/* Filters bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          {/* Category pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`category-pill ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full sm:w-auto">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: 'var(--color-gray-light)' }}
            />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="form-input pl-10 pr-4 py-2.5 w-full sm:w-64"
              style={{ borderRadius: 'var(--radius-pill)', fontSize: '0.85rem' }}
            />
          </div>
        </div>

        {/* Products grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="skeleton" style={{ height: '380px' }} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">🌸</p>
            <h3
              className="text-xl font-semibold mb-2"
              style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-dark)' }}
            >
              No products found
            </h3>
            <p style={{ color: 'var(--color-gray)' }}>
              {activeCategory !== 'All'
                ? `No ${activeCategory.toLowerCase()} available yet. Check back soon!`
                : 'Products will appear here once added by the admin.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product, i) => (
              <div
                key={product.id}
                style={{ animation: `slide-up 0.4s ease-out ${i * 0.05}s both` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}

        {/* Results count */}
        {!loading && filtered.length > 0 && (
          <p className="text-center mt-8 text-sm" style={{ color: 'var(--color-gray-light)' }}>
            Showing {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
            {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
          </p>
        )}
      </div>
    </section>
  )
}
