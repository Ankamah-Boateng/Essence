import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import AnnouncementBanner from '../AnnouncementBanner'
import Navbar from '../Navbar'
import Footer from '../Footer'
import { WhatsAppIcon } from '../SocialIcons'
import { whatsappLink } from '../../lib/format'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) { el.scrollIntoView({ behavior: 'smooth' }); return }
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

export default function Layout() {
  const { pathname } = useLocation()
  const hideFloat = pathname === '/checkout'

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] bg-white px-4 py-2">Skip to content</a>
      <AnnouncementBanner />
      <Navbar />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />

      {!hideFloat && (
        <a
          href={whatsappLink("Hi! I'd like to know more about your products.")}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-5 right-5 z-30 w-12 h-12 rounded-full grid place-items-center bg-[#1F7A4D] text-white shadow-[0_6px_20px_rgba(31,122,77,0.3)] hover:bg-[#17603C] transition-colors"
          aria-label="Chat with us on WhatsApp"
          title="Chat with us on WhatsApp"
        >
          <WhatsAppIcon width={22} height={22} />
        </a>
      )}
    </div>
  )
}
