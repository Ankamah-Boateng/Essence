import { Heart } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { ACCOUNTS_ENABLED } from '../data/site'

export default function WishlistButton({ product, className = '', withLabel = false }) {
  const { isWishlisted, toggleWishlist } = useAuth()
  if (!ACCOUNTS_ENABLED) return null
  const on = isWishlisted(product.id)
  function handle(e) {
    e.preventDefault()
    e.stopPropagation()
    toggleWishlist(product.id)
  }
  return (
    <button
      type="button"
      onClick={handle}
      aria-pressed={on}
      aria-label={on ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
      className={className}
    >
      <Heart size={withLabel ? 16 : 17} strokeWidth={1.4} className={on ? 'fill-[var(--color-rose)] text-[var(--color-rose)]' : ''} />
      {withLabel && <span>{on ? 'Saved to wishlist' : 'Save to wishlist'}</span>}
    </button>
  )
}
