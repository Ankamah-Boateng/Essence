import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getProductById } from '../firebase/firestore'
import AnnouncementBanner from '../components/AnnouncementBanner'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { ArrowLeft, MessageCircle, Phone, ExternalLink } from 'lucide-react'

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProduct() {
      try {
        const p = await getProductById(id)
        setProduct(p)
      } catch (err) {
        console.error('Failed to fetch product:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [id])

  const whatsappOrderMsg = product
    ? encodeURIComponent(
        `Hi! I'm interested in ${product.name} priced at ₵${product.price}. Please assist me.`
      )
    : ''

  const whatsappChatMsg = encodeURIComponent(
    `Hi! I have a question about a product on your store.`
  )

  return (
    <div className="min-h-screen">
      <AnnouncementBanner />
      <Navbar />

      <div
        className="py-8 sm:py-16 px-4 sm:px-6 lg:px-8"
        style={{ backgroundColor: 'var(--color-cream)' }}
      >
        <div className="max-w-6xl mx-auto">
          {/* Back link */}
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm font-medium mb-8 transition-colors"
            style={{
              textDecoration: 'none',
              color: 'var(--color-gray)',
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-rose)'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-gray)'}
          >
            <ArrowLeft size={16} />
            Back to Shop
          </Link>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              <div className="skeleton aspect-square" />
              <div className="space-y-4">
                <div className="skeleton h-6 w-24" />
                <div className="skeleton h-10 w-3/4" />
                <div className="skeleton h-8 w-32" />
                <div className="skeleton h-24 w-full" />
                <div className="skeleton h-12 w-full" />
              </div>
            </div>
          ) : !product ? (
            <div className="text-center py-20">
              <p className="text-5xl mb-4">🌸</p>
              <h2
                className="text-2xl font-semibold mb-2"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Product not found
              </h2>
              <p className="mb-6" style={{ color: 'var(--color-gray)' }}>
                This product may have been removed or doesn't exist.
              </p>
              <Link to="/shop" className="btn-primary" style={{ textDecoration: 'none' }}>
                Browse All Products
              </Link>
            </div>
          ) : (
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
              style={{ animation: 'fade-in 0.5s ease-out both' }}
            >
              {/* Product image */}
              <div
                className="relative overflow-hidden aspect-square"
                style={{
                  borderRadius: 'var(--radius-card)',
                  backgroundColor: 'var(--color-white)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                {product.imageUrl ? (
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center"
                    style={{ backgroundColor: 'var(--color-cream-dark)' }}
                  >
                    <span style={{ fontSize: '5rem' }}>🌸</span>
                  </div>
                )}
                {product.isNewArrival && (
                  <div className="absolute top-4 left-4 badge-new text-sm">
                    New 🌸
                  </div>
                )}
              </div>

              {/* Product details */}
              <div className="flex flex-col py-2">
                {/* Category */}
                <span
                  className="text-sm font-medium uppercase tracking-wider mb-2"
                  style={{ color: 'var(--color-rose)' }}
                >
                  {product.category}
                </span>

                {/* Name */}
                <h1
                  className="text-3xl sm:text-4xl font-semibold mb-4"
                  style={{
                    fontFamily: 'var(--font-heading)',
                    color: 'var(--color-dark)',
                    lineHeight: 1.2,
                  }}
                >
                  {product.name}
                </h1>

                {/* Price */}
                <p
                  className="text-2xl font-bold mb-6"
                  style={{ color: 'var(--color-dark)' }}
                >
                  ₵{typeof product.price === 'number' ? product.price.toFixed(2) : product.price}
                </p>

                {/* Description */}
                {product.description && (
                  <div className="mb-8">
                    <h3
                      className="text-sm font-semibold uppercase tracking-wider mb-3"
                      style={{ color: 'var(--color-dark-light)' }}
                    >
                      Description
                    </h3>
                    <p
                      className="text-base leading-relaxed"
                      style={{ color: 'var(--color-gray)' }}
                    >
                      {product.description}
                    </p>
                  </div>
                )}

                {/* Divider */}
                <div className="h-px mb-6" style={{ backgroundColor: 'var(--color-cream-dark)' }} />

                {/* Action buttons */}
                <div className="flex flex-col gap-3">
                  {/* Order via WhatsApp */}
                  <a
                    href={`https://wa.me/233542450880?text=${whatsappOrderMsg}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp text-base py-3.5 justify-center"
                    style={{ textDecoration: 'none' }}
                  >
                    <MessageCircle size={20} />
                    Order via WhatsApp
                  </a>

                  {/* Direct text / chat */}
                  <a
                    href={`https://wa.me/233542450880?text=${whatsappChatMsg}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline text-base py-3.5 justify-center"
                    style={{ textDecoration: 'none' }}
                  >
                    <Phone size={18} />
                    Text the Seller
                  </a>
                </div>

                {/* Trust info */}
                <div
                  className="mt-8 p-4 rounded-xl grid grid-cols-2 gap-4"
                  style={{ backgroundColor: 'var(--color-cream-dark)', borderRadius: 'var(--radius-card)' }}
                >
                  <div className="text-center">
                    <p className="text-lg mb-0.5">🌸</p>
                    <p className="text-xs font-medium" style={{ color: 'var(--color-gray)' }}>
                      Handpicked Quality
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg mb-0.5">💬</p>
                    <p className="text-xs font-medium" style={{ color: 'var(--color-gray)' }}>
                      Quick Response
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg mb-0.5">📦</p>
                    <p className="text-xs font-medium" style={{ color: 'var(--color-gray)' }}>
                      Fast Delivery
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg mb-0.5">✨</p>
                    <p className="text-xs font-medium" style={{ color: 'var(--color-gray)' }}>
                      Customisable
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  )
}
