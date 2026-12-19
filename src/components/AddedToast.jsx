import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'

// Small confirmation shown after adding to the bag.
export function notifyAdded(product, qty = 1) {
  toast.custom(
    (t) => (
      <div
        className={`flex items-center gap-4 bg-white border border-[var(--color-line)] px-4 py-3 shadow-[var(--shadow-elevated)] ${t.visible ? 'reveal' : 'opacity-0'}`}
        style={{ minWidth: 280 }}
        role="status"
      >
        <span className="w-7 h-7 rounded-full bg-[var(--color-blush)] grid place-items-center text-[var(--color-rose-dark)]">
          <Check size={14} />
        </span>
        <div className="flex-1 text-sm leading-tight">
          <p className="font-medium">Added to your bag</p>
          <p className="text-[var(--color-gray)] text-xs mt-0.5">{qty > 1 ? `${qty} × ` : ''}{product.name}</p>
        </div>
        <Link to="/cart" onClick={() => toast.dismiss(t.id)} className="eyebrow link-underline !text-[var(--color-charcoal)]">
          View bag
        </Link>
      </div>
    ),
    { id: 'added-to-bag', duration: 3000 }
  )
}
