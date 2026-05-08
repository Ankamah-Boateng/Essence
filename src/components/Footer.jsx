import { Link } from 'react-router-dom'
import { Phone, ShoppingBag, Heart, MessageCircle } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      id="contact"
      className="relative overflow-hidden pt-16 pb-8 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: 'var(--color-dark)' }}
    >
      {/* Decorative top border */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{
          background: 'linear-gradient(90deg, var(--color-rose-light), var(--color-rose), var(--color-rose-light))',
        }}
      />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4" style={{ textDecoration: 'none' }}>
              <ShoppingBag size={22} style={{ color: 'var(--color-rose)' }} />
              <span
                className="text-xl font-semibold"
                style={{
                  fontFamily: 'var(--font-heading)',
                  color: 'var(--color-white)',
                }}
              >
                Essence <span style={{ color: 'var(--color-rose)', fontStyle: 'italic' }}>by Achiaa</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Bringing out the wonderful and beautiful you. Premium jewelleries, hair accessories, gift packages & customised items.
            </p>
            {/* Direct message CTA */}
            <a
              href="https://wa.me/233542450880?text=Hi!%20I%27d%20like%20to%20know%20more%20about%20your%20products."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp text-sm py-2.5 px-5"
              style={{ textDecoration: 'none' }}
            >
              <MessageCircle size={16} />
              Chat with us
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className="text-sm font-semibold uppercase tracking-wider mb-4"
              style={{ color: 'var(--color-rose)' }}
            >
              Quick Links
            </h3>
            <div className="flex flex-col gap-3">
              {[
                { label: 'Home', to: '/' },
                { label: 'Shop All', to: '/shop' },
                { label: 'New Arrivals', to: '/#new-arrivals' },
              ].map(link => (
                <Link
                  key={link.label}
                  to={link.to}
                  className="text-sm transition-colors duration-200"
                  style={{
                    textDecoration: 'none',
                    color: 'rgba(255,255,255,0.5)',
                  }}
                  onMouseEnter={(e) => e.target.style.color = 'var(--color-rose-light)'}
                  onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.5)'}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="text-sm font-semibold uppercase tracking-wider mb-4"
              style={{ color: 'var(--color-rose)' }}
            >
              Get in Touch
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href="tel:+233542450880"
                className="flex items-center gap-2 text-sm transition-colors"
                style={{ textDecoration: 'none', color: 'rgba(255,255,255,0.5)' }}
                onMouseEnter={(e) => e.target.style.color = 'var(--color-rose-light)'}
                onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.5)'}
              >
                <Phone size={14} />
                0542 450 880
              </a>
              <a
                href="https://www.snapchat.com/add/essenc_byAchiaa"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm transition-colors"
                style={{ textDecoration: 'none', color: 'rgba(255,255,255,0.5)' }}
                onMouseEnter={(e) => e.target.style.color = 'var(--color-rose-light)'}
                onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.5)'}
              >
                👻 Snapchat: essenc_byAchiaa
              </a>
              <a
                href="https://www.tiktok.com/@essenc_byachiaa"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm transition-colors"
                style={{ textDecoration: 'none', color: 'rgba(255,255,255,0.5)' }}
                onMouseEnter={(e) => e.target.style.color = 'var(--color-rose-light)'}
                onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.5)'}
              >
                🎵 TikTok: @essenc_byachiaa
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px mb-6" style={{ backgroundColor: 'rgba(255,255,255,0.08)' }} />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
            © {currentYear} Essence by Achiaa. All rights reserved.
          </p>
          <p className="text-xs flex items-center gap-1" style={{ color: 'rgba(255,255,255,0.3)' }}>
            Made with <Heart size={12} style={{ color: 'var(--color-rose)' }} /> in Ghana
          </p>
        </div>
      </div>
    </footer>
  )
}
