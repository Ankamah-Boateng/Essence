// Delicate decorative line-art, used sparingly.
export function FloralSprig({ className = '', style }) {
  return (
    <svg viewBox="0 0 120 160" fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" className={className} style={style} aria-hidden="true">
      <path d="M60 158C58 120 62 80 60 20" />
      <path d="M60 118c-14-4-24-16-26-30 14 2 24 14 26 30z" />
      <path d="M60 96c14-4 24-16 26-30-14 2-24 14-26 30z" />
      <path d="M60 70c-10-4-17-13-18-24 10 2 17 11 18 24z" />
      <path d="M60 52c9-3 15-11 16-20-9 2-15 9-16 20z" />
      <circle cx="60" cy="16" r="6" />
      <path d="M60 10c-3-6 3-6 0-10M54 16c-6-3-6 3-10 0M66 16c6-3 6 3 10 0" />
    </svg>
  )
}

export function Divider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 text-[var(--color-rose)] ${className}`} aria-hidden="true">
      <span className="h-px w-10 bg-current opacity-50" />
      <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor"><path d="M5 0l1.2 3.8L10 5 6.2 6.2 5 10 3.8 6.2 0 5l3.8-1.2z" /></svg>
      <span className="h-px w-10 bg-current opacity-50" />
    </div>
  )
}
