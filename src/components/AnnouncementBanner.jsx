import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { getActiveAnnouncement } from '../firebase/firestore'
import { Sparkles, X } from 'lucide-react'

export default function AnnouncementBanner() {
  const [announcement, setAnnouncement] = useState(null)
  const [dismissed, setDismissed] = useState(false)
  const location = useLocation()

  useEffect(() => {
    async function fetchAnnouncement() {
      try {
        const active = await getActiveAnnouncement()
        setAnnouncement(active)
      } catch (err) {
        // Silently fail — banner is non-critical
        console.warn('Could not fetch announcement:', err)
      }
    }
    fetchAnnouncement()
  }, [])

  if (!announcement || dismissed) return null

  const isHome = location.pathname === '/'
  const linkTarget = isHome ? '#new-arrivals' : '/#new-arrivals'

  return (
    <div
      className="relative flex items-center justify-center px-4 py-2.5"
      style={{
        background: 'linear-gradient(135deg, var(--color-rose) 0%, var(--color-rose-dark) 100%)',
        animation: 'slide-down 0.4s ease-out both'
      }}
    >
      <Link
        to={linkTarget}
        className="flex items-center gap-2 text-white text-sm font-medium tracking-wide hover:opacity-90 transition-opacity"
        style={{ textDecoration: 'none' }}
      >
        <Sparkles size={14} />
        <span>{announcement.message}</span>
        <span className="hidden sm:inline">→</span>
      </Link>
      <button
        onClick={(e) => { e.stopPropagation(); setDismissed(true) }}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors"
        aria-label="Dismiss announcement"
        style={{ background: 'none', border: 'none', cursor: 'pointer' }}
      >
        <X size={16} />
      </button>
    </div>
  )
}
