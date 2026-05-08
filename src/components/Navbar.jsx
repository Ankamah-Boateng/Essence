import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ShoppingBag } from 'lucide-react'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'New Arrivals', to: '/#new-arrivals' },
  { label: 'Contact', to: '/#contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [location])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <nav
      className="sticky top-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? 'rgba(245, 237, 232, 0.95)' : 'var(--color-cream)',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        boxShadow: scrolled ? '0 1px 12px rgba(0,0,0,0.06)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 no-underline" style={{ textDecoration: 'none' }}>
            <ShoppingBag size={24} style={{ color: 'var(--color-rose)' }} />
            <span
              className="text-xl sm:text-2xl font-semibold"
              style={{
                fontFamily: 'var(--font-heading)',
                color: 'var(--color-dark)',
                letterSpacing: '-0.02em',
              }}
            >
              Essence <span style={{ color: 'var(--color-rose)', fontStyle: 'italic' }}>by Achiaa</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <Link
                key={link.label}
                to={link.to}
                className="relative text-sm font-medium transition-colors duration-200"
                style={{
                  textDecoration: 'none',
                  color: location.pathname === link.to ? 'var(--color-rose)' : 'var(--color-gray)',
                }}
                onMouseEnter={(e) => e.target.style.color = 'var(--color-rose)'}
                onMouseLeave={(e) => {
                  if (location.pathname !== link.to)
                    e.target.style.color = 'var(--color-gray)'
                }}
              >
                {link.label}
                {location.pathname === link.to && (
                  <span
                    className="absolute -bottom-1 left-0 w-full h-0.5 rounded-full"
                    style={{ backgroundColor: 'var(--color-rose)' }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            style={{
              background: isOpen ? 'var(--color-rose-lighter)' : 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--color-dark)',
            }}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      <div
        className="md:hidden fixed inset-0 z-40 transition-all duration-300"
        style={{
          top: '64px',
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? 'auto' : 'none',
        }}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0"
          style={{ backgroundColor: 'rgba(0,0,0,0.2)' }}
          onClick={() => setIsOpen(false)}
        />
        {/* Menu panel */}
        <div
          className="absolute top-0 right-0 w-72 h-full p-6 flex flex-col gap-2 transition-transform duration-300"
          style={{
            backgroundColor: 'var(--color-white)',
            boxShadow: 'var(--shadow-elevated)',
            transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
          }}
        >
          {navLinks.map((link, i) => (
            <Link
              key={link.label}
              to={link.to}
              className="py-3 px-4 rounded-xl text-base font-medium transition-all duration-200"
              style={{
                textDecoration: 'none',
                color: location.pathname === link.to ? 'var(--color-rose)' : 'var(--color-dark)',
                backgroundColor: location.pathname === link.to ? 'var(--color-rose-lighter)' : 'transparent',
                animation: isOpen ? `slide-up 0.3s ease-out ${i * 0.05}s both` : 'none',
              }}
            >
              {link.label}
            </Link>
          ))}

          {/* WhatsApp CTA in mobile menu */}
          <div className="mt-auto pt-6 border-t" style={{ borderColor: 'var(--color-cream)' }}>
            <a
              href="https://wa.me/233542450880?text=Hi!%20I%27d%20like%20to%20know%20more%20about%20your%20products."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp w-full text-center"
              style={{ textDecoration: 'none', display: 'flex' }}
            >
              💬 Chat with us
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
