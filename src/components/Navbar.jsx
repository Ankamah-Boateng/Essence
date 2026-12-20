import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, ShoppingBag, Search, User } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { CATEGORIES, SITE, ACCOUNTS_ENABLED } from '../data/site'
import { whatsappLink } from '../lib/format'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Collections', to: '/collections' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export function Wordmark({ light = false, className = '' }) {
  return (
    <span className={`inline-flex items-baseline gap-1.5 leading-none ${className}`}>
      <span
        className="font-[family-name:var(--font-heading)] text-[1.55rem] sm:text-[1.75rem] tracking-[0.02em]"
        style={{ color: light ? 'var(--color-ivory)' : 'var(--color-charcoal)' }}
      >
        Essence
      </span>
      <span className="script text-[1.35rem] sm:text-[1.5rem]" style={light ? { color: 'var(--color-blush-deep)' } : undefined}>
        by Achiaa
      </span>
    </span>
  )
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [term, setTerm] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const { count } = useCart()
  const { user } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const searchRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setIsOpen(false); setSearchOpen(false) }, [location.pathname, location.search])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  useEffect(() => { if (searchOpen) searchRef.current?.focus() }, [searchOpen])

  function submitSearch(e) {
    e.preventDefault()
    const q = term.trim()
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop')
    setTerm('')
  }

  const linkClass = ({ isActive }) =>
    `link-underline text-[0.7rem] tracking-[0.2em] uppercase transition-colors ${isActive ? 'active text-[var(--color-charcoal)]' : 'text-[var(--color-dark-light)] hover:text-[var(--color-charcoal)]'}`

  return (
    <header
      className="sticky top-0 z-40 transition-[box-shadow,background-color] duration-300"
      style={{
        backgroundColor: scrolled ? 'rgba(255, 252, 250, 0.96)' : 'var(--color-ivory)',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        boxShadow: scrolled ? '0 1px 0 var(--color-line)' : '0 1px 0 transparent',
        borderBottom: scrolled ? 'none' : '1px solid var(--color-line)',
      }}
    >
      <div className="container-x">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center h-16 sm:h-20">
          {/* Left: mobile menu / desktop links */}
          <div className="flex items-center">
            <button
              className="lg:hidden -ml-2 p-2 bg-transparent border-0 cursor-pointer text-[var(--color-charcoal)]"
              onClick={() => setIsOpen(true)}
              aria-label="Open menu"
              aria-expanded={isOpen}
            >
              <Menu size={22} strokeWidth={1.4} />
            </button>
            <nav className="hidden lg:flex items-center gap-8" aria-label="Main">
              {NAV_LINKS.slice(0, 3).map((l) => (
                <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkClass}>{l.label}</NavLink>
              ))}
            </nav>
          </div>

          {/* Centre: wordmark */}
          <Link to="/" aria-label={`${SITE.name} home`} className="justify-self-center">
            <Wordmark />
          </Link>

          {/* Right: links + icons */}
          <div className="flex items-center justify-end gap-6">
            <nav className="hidden lg:flex items-center gap-8" aria-label="Secondary">
              {NAV_LINKS.slice(3).map((l) => (
                <NavLink key={l.to} to={l.to} className={linkClass}>{l.label}</NavLink>
              ))}
            </nav>
            <div className="flex items-center gap-1 sm:gap-2 -mr-2">
              <button
                onClick={() => setSearchOpen((s) => !s)}
                className="p-2 bg-transparent border-0 cursor-pointer text-[var(--color-charcoal)] hover:text-[var(--color-rose-dark)]"
                aria-label="Search products"
                aria-expanded={searchOpen}
              >
                <Search size={19} strokeWidth={1.4} />
              </button>
              {ACCOUNTS_ENABLED && <Link
                to={user ? '/account' : '/login'}
                className="p-2 text-[var(--color-charcoal)] hover:text-[var(--color-rose-dark)] relative"
                aria-label={user ? 'My account' : 'Sign in'}
                title={user ? 'My account' : 'Sign in'}
              >
                <User size={20} strokeWidth={1.4} />
                {user && <span className="absolute bottom-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[var(--color-rose)]" aria-hidden="true" />}
              </Link>}
              <Link to="/cart" className="relative p-2 text-[var(--color-charcoal)] hover:text-[var(--color-rose-dark)]" aria-label={`Shopping bag, ${count} ${count === 1 ? 'item' : 'items'}`}>
                <ShoppingBag size={20} strokeWidth={1.4} />
                {count > 0 && (
                  <span className="absolute top-0.5 right-0 min-w-[17px] h-[17px] px-1 rounded-full bg-[var(--color-rose)] text-white text-[0.62rem] font-medium grid place-items-center price">
                    {count > 99 ? '99+' : count}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Search drawer */}
      {searchOpen && (
        <div className="border-t border-[var(--color-line)] bg-[var(--color-ivory)]" style={{ animation: 'slide-down .25s ease-out both' }}>
          <form onSubmit={submitSearch} className="container-x flex items-center gap-3 py-4" role="search">
            <Search size={18} strokeWidth={1.4} className="text-[var(--color-gray)]" />
            <input
              ref={searchRef}
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="Search jewellery, hair accessories, gifts…"
              className="flex-1 bg-transparent border-0 outline-none text-base font-[family-name:var(--font-heading)] placeholder:text-[var(--color-gray-light)]"
              aria-label="Search products"
            />
            <button type="submit" className="eyebrow link-underline bg-transparent border-0 cursor-pointer !text-[var(--color-charcoal)]">Search</button>
          </form>
        </div>
      )}

      {/* Mobile drawer */}
      <div className={`lg:hidden fixed inset-0 z-50 ${isOpen ? '' : 'pointer-events-none'}`} aria-hidden={!isOpen} inert={!isOpen}>
        <div
          className={`absolute inset-0 bg-[rgba(36,32,32,0.35)] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setIsOpen(false)}
        />
        <aside
          className={`absolute inset-y-0 left-0 w-[86%] max-w-sm bg-[var(--color-ivory)] flex flex-col transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
          aria-label="Menu"
        >
          <div className="flex items-center justify-between px-6 h-16 border-b border-[var(--color-line)]">
            <Wordmark className="scale-90 origin-left" />
            <button onClick={() => setIsOpen(false)} className="p-2 -mr-2 bg-transparent border-0 cursor-pointer" aria-label="Close menu">
              <X size={22} strokeWidth={1.4} />
            </button>
          </div>
          <nav className="flex flex-col px-6 py-6">
            {NAV_LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) => `py-3 font-[family-name:var(--font-heading)] text-2xl border-b border-[var(--color-line)] ${isActive ? 'text-[var(--color-rose-dark)]' : ''}`}
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
          {ACCOUNTS_ENABLED && <div className="px-6 mb-6">
            <Link to={user ? '/account' : '/login'} className="flex items-center gap-2 text-sm">
              <User size={16} strokeWidth={1.4} /> {user ? 'My account' : 'Sign in or create an account'}
            </Link>
          </div>}
          <div className="px-6">
            <p className="eyebrow mb-3">Shop by category</p>
            <div className="flex flex-col gap-2">
              {CATEGORIES.map((c) => (
                <Link key={c.slug} to={`/shop?category=${c.slug}`} className="text-sm text-[var(--color-dark-light)] hover:text-[var(--color-charcoal)]">
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="mt-auto p-6 border-t border-[var(--color-line)]">
            <a href={whatsappLink("Hi! I'd like to know more about your products.")} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full">
              Chat on WhatsApp
            </a>
          </div>
        </aside>
      </div>
    </header>
  )
}
