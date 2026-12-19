import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { X } from 'lucide-react'
import { getActiveAnnouncement } from '../firebase/firestore'
import { SITE } from '../data/site'

// Slim announcement bar. Shows the active announcement from the admin
// dashboard, or SITE.defaultAnnouncement when none is available.
export default function AnnouncementBanner() {
  const [message, setMessage] = useState(SITE.defaultAnnouncement)
  const [dismissed, setDismissed] = useState(() => sessionStorage.getItem('essence-banner-dismissed') === '1')

  useEffect(() => {
    getActiveAnnouncement()
      .then((active) => { if (active?.message) setMessage(active.message) })
      .catch(() => { /* non-critical: keep default message */ })
  }, [])

  if (dismissed || !message) return null

  return (
    <div className="relative bg-[var(--color-charcoal)] text-[var(--color-ivory)]">
      <div className="container-x flex items-center justify-center h-9">
        <Link to="/shop" className="text-[0.68rem] tracking-[0.2em] uppercase hover:text-[var(--color-blush-deep)] transition-colors truncate px-8">
          {message}
        </Link>
      </div>
      <button
        onClick={() => { setDismissed(true); sessionStorage.setItem('essence-banner-dismissed', '1') }}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-white/60 hover:text-white bg-transparent border-0 cursor-pointer"
        aria-label="Dismiss announcement"
      >
        <X size={14} />
      </button>
    </div>
  )
}
