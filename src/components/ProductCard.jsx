import { Link } from 'react-router-dom'
import { MessageCircle, ExternalLink } from 'lucide-react'

export default function ProductCard({ product }) {
  const { id, name, price, category, imageUrl, isNewArrival } = product

  const whatsappMessage = encodeURIComponent(
    `Hi! I'm interested in ${name} priced at ₵${price}. Please assist me.`
  )
  const whatsappLink = `https://wa.me/233542450880?text=${whatsappMessage}`

  return (
    <div
      className="group relative flex flex-col overflow-hidden transition-all duration-300"
      style={{
        backgroundColor: 'var(--color-white)',
        borderRadius: 'var(--radius-card)',
        boxShadow: 'var(--shadow-card)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = 'var(--shadow-card-hover)'
        e.currentTarget.style.transform = 'translateY(-4px)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = 'var(--shadow-card)'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      {/* Image container */}
      <Link
        to={`/product/${id}`}
        className="relative overflow-hidden aspect-square"
        style={{ textDecoration: 'none' }}
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{ backgroundColor: 'var(--color-cream)' }}
          >
            <span style={{ color: 'var(--color-gray-light)', fontSize: '3rem' }}>🌸</span>
          </div>
        )}

        {/* New Arrival badge */}
        {isNewArrival && (
          <div
            className="absolute top-3 left-3 badge-new"
            style={{ animation: 'fade-in 0.3s ease-out both' }}
          >
            New 🌸
          </div>
        )}

        {/* Hover overlay */}
        <div
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ backgroundColor: 'rgba(26, 26, 26, 0.15)' }}
        >
          <span
            className="px-5 py-2.5 rounded-full text-sm font-medium"
            style={{
              backgroundColor: 'var(--color-white)',
              color: 'var(--color-dark)',
              boxShadow: 'var(--shadow-soft)',
            }}
          >
            View Details
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 sm:p-5">
        {/* Category tag */}
        <span
          className="text-xs font-medium uppercase tracking-wider mb-1.5"
          style={{ color: 'var(--color-rose)' }}
        >
          {category}
        </span>

        {/* Product name */}
        <Link
          to={`/product/${id}`}
          className="text-base font-semibold mb-1 line-clamp-2 hover:text-rose-dark transition-colors"
          style={{
            textDecoration: 'none',
            color: 'var(--color-dark)',
            fontFamily: 'var(--font-heading)',
          }}
        >
          {name}
        </Link>

        {/* Price */}
        <p
          className="text-lg font-bold mt-auto pt-2"
          style={{ color: 'var(--color-dark)' }}
        >
          ₵{typeof price === 'number' ? price.toFixed(2) : price}
        </p>

        {/* Action buttons */}
        <div className="flex gap-2 mt-3">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp flex-1 text-sm py-2.5 px-3"
            style={{ textDecoration: 'none', fontSize: '0.8rem' }}
          >
            <MessageCircle size={15} />
            Order
          </a>
          <Link
            to={`/product/${id}`}
            className="btn-outline flex-1 text-sm py-2.5 px-3"
            style={{ textDecoration: 'none', fontSize: '0.8rem' }}
          >
            <ExternalLink size={15} />
            Details
          </Link>
        </div>
      </div>
    </div>
  )
}
