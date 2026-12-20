import { optimisedImage } from '../lib/cloudinary'

// Product photo, or a refined placeholder (line icon per category) when no
// image has been uploaded yet.

const ICONS = {
  Jewelleries: (
    <g>
      <path d="M22 14c0 9 8 17 18 17s18-8 18-17" />
      <circle cx="40" cy="38" r="6" />
      <path d="M40 31v1" />
    </g>
  ),
  'Hair Accessories': (
    <g>
      <path d="M40 30c-6-8-18-11-20-4s10 10 20 4z" />
      <path d="M40 30c6-8 18-11 20-4s-10 10-20 4z" />
      <circle cx="40" cy="30" r="3" />
      <path d="M37 33l-5 14M43 33l5 14" />
    </g>
  ),
  'Gift Packages': (
    <g>
      <rect x="20" y="28" width="40" height="26" />
      <rect x="17" y="21" width="46" height="7" />
      <path d="M40 21v33" />
      <path d="M40 21c-4-7-13-8-13-3s9 3 13 3zM40 21c4-7 13-8 13-3s-9 3-13 3z" />
    </g>
  ),
  'Customised Items': (
    <g>
      <path d="M40 52s-16-9-16-20c0-6 4-10 9-10 3 0 6 2 7 5 1-3 4-5 7-5 5 0 9 4 9 10 0 11-16 20-16 20z" />
      <path d="M56 18l6-6M58 24h6M50 14v-6" />
    </g>
  ),
}

export function Placeholder({ category, label, className = '' }) {
  return (
    <div
      className={`@container w-full h-full flex flex-col items-center justify-center gap-3 ${className}`}
      style={{ background: 'linear-gradient(160deg, #F7EDEF 0%, #F1E2E5 100%)' }}
      role="img"
      aria-label={label || `${category || 'Product'} image coming soon`}
    >
      <svg
        viewBox="0 0 80 64"
        className="w-1/3 max-w-[96px]"
        fill="none"
        stroke="#B98591"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {ICONS[category] || ICONS['Gift Packages']}
      </svg>
      <span className="eyebrow hidden @[9rem]:block text-center" style={{ color: '#B98591', fontSize: '0.58rem' }}>
        Essence by Achiaa
      </span>
    </div>
  )
}

export default function ProductImage({ src, alt, category, className = '', imgClassName = '', width = 900 }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {src ? (
        <img src={optimisedImage(src, width)} alt={alt} loading="lazy" className={`w-full h-full object-cover ${imgClassName}`} />
      ) : (
        <Placeholder category={category} label={alt} />
      )}
    </div>
  )
}
