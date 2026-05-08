import { Link } from 'react-router-dom'
import { ArrowDown, Sparkles } from 'lucide-react'

// Floral SVG accent component
function FloralAccent({ className, style }) {
  return (
    <div className={`floral-accent ${className || ''}`} style={style}>
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M100 20C100 20 120 50 140 60C160 70 190 60 190 60C190 60 170 90 170 110C170 130 190 160 190 160C190 160 160 150 140 160C120 170 100 200 100 200C100 200 80 170 60 160C40 150 10 160 10 160C10 160 30 130 30 110C30 90 10 60 10 60C10 60 40 70 60 60C80 50 100 20 100 20Z"
          fill="currentColor"
        />
        <circle cx="100" cy="100" r="20" fill="currentColor" opacity="0.5" />
        <circle cx="100" cy="60" r="8" fill="currentColor" opacity="0.3" />
        <circle cx="140" cy="85" r="8" fill="currentColor" opacity="0.3" />
        <circle cx="140" cy="125" r="8" fill="currentColor" opacity="0.3" />
        <circle cx="100" cy="150" r="8" fill="currentColor" opacity="0.3" />
        <circle cx="60" cy="125" r="8" fill="currentColor" opacity="0.3" />
        <circle cx="60" cy="85" r="8" fill="currentColor" opacity="0.3" />
      </svg>
    </div>
  )
}

function SmallFloral({ style }) {
  return (
    <div className="floral-accent" style={style}>
      <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M30 5C30 5 35 15 40 18C45 21 55 18 55 18C55 18 48 27 48 33C48 39 55 48 55 48C55 48 45 45 40 48C35 51 30 60 30 60C30 60 25 51 20 48C15 45 5 48 5 48C5 48 12 39 12 33C12 27 5 18 5 18C5 18 15 21 20 18C25 15 30 5 30 5Z"
          fill="currentColor"
        />
      </svg>
    </div>
  )
}

export default function HeroSection() {
  return (
    <section
      className="relative overflow-hidden flex items-center justify-center min-h-[80vh] sm:min-h-[85vh] px-4"
      style={{ backgroundColor: '#FCFBF9' }}
    >
      {/* Floral accents */}
      <FloralAccent
        style={{
          top: '-20px',
          left: '-30px',
          width: '200px',
          height: '200px',
          color: 'var(--color-rose)',
          transform: 'rotate(-15deg)',
          opacity: 0.08,
        }}
      />
      <FloralAccent
        style={{
          bottom: '-40px',
          right: '-30px',
          width: '250px',
          height: '250px',
          color: 'var(--color-rose)',
          transform: 'rotate(45deg)',
          opacity: 0.06,
        }}
      />
      <SmallFloral
        style={{
          top: '15%',
          right: '10%',
          width: '60px',
          height: '60px',
          color: 'var(--color-rose)',
          opacity: 0.1,
          animation: 'float 4s ease-in-out infinite',
        }}
      />
      <SmallFloral
        style={{
          bottom: '20%',
          left: '8%',
          width: '40px',
          height: '40px',
          color: 'var(--color-rose)',
          opacity: 0.08,
          animation: 'float 5s ease-in-out infinite 1s',
        }}
      />
      <SmallFloral
        style={{
          top: '35%',
          left: '15%',
          width: '30px',
          height: '30px',
          color: 'var(--color-rose-light)',
          opacity: 0.1,
          animation: 'float 6s ease-in-out infinite 0.5s',
        }}
      />

      {/* Gradient orbs */}
      <div
        className="absolute rounded-full"
        style={{
          width: '400px',
          height: '400px',
          top: '-100px',
          right: '-100px',
          background: 'radial-gradient(circle, rgba(212,160,160,0.12) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: '350px',
          height: '350px',
          bottom: '-80px',
          left: '-80px',
          background: 'radial-gradient(circle, rgba(212,160,160,0.1) 0%, transparent 70%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center max-w-2xl mx-auto" style={{ animation: 'slide-up 0.8s ease-out both' }}>
        {/* Small decorative element */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="h-px w-10" style={{ backgroundColor: 'var(--color-rose-light)' }} />
          <Sparkles size={18} style={{ color: 'var(--color-rose)' }} />
          <div className="h-px w-10" style={{ backgroundColor: 'var(--color-rose-light)' }} />
        </div>

        <h1
          className="text-4xl sm:text-5xl md:text-6xl font-semibold mb-6 leading-tight"
          style={{
            fontFamily: 'var(--font-heading)',
            color: 'var(--color-dark)',
          }}
        >
          Bringing out the{' '}
          <span
            style={{
              color: 'var(--color-rose)',
              fontStyle: 'italic',
              position: 'relative',
            }}
          >
            wonderful
          </span>{' '}
          and{' '}
          <span
            style={{
              color: 'var(--color-rose)',
              fontStyle: 'italic',
            }}
          >
            beautiful
          </span>{' '}
          you
        </h1>

        <p
          className="text-base sm:text-lg mb-10 max-w-lg mx-auto text-center"
          style={{
            color: 'var(--color-gray)',
            lineHeight: 1.8,
          }}
        >
          Discover handpicked jewelleries, hair accessories, gift packages & customised items crafted with love.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/shop"
            className="btn-primary text-base px-10 py-3.5"
            style={{ textDecoration: 'none' }}
          >
            Shop Now
          </Link>
          <a
            href="#new-arrivals"
            className="btn-outline text-base px-10 py-3.5"
            style={{ textDecoration: 'none' }}
          >
            New Arrivals
          </a>
        </div>
      </div>
    </section>
  )
}
