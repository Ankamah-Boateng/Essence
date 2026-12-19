import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function SectionHeader({ eyebrow, title, intro, link, linkLabel = 'View all', align = 'split' }) {
  if (align === 'center') {
    return (
      <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h2 className="text-[2rem] sm:text-[2.6rem]">{title}</h2>
        {intro && <p className="mt-4 text-[var(--color-gray)] leading-relaxed">{intro}</p>}
      </div>
    )
  }
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
      <div className="max-w-xl">
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h2 className="text-[2rem] sm:text-[2.6rem]">{title}</h2>
        {intro && <p className="mt-3 text-[var(--color-gray)]">{intro}</p>}
      </div>
      {link && (
        <Link to={link} className="eyebrow !text-[var(--color-charcoal)] inline-flex items-center gap-2 link-underline self-start sm:self-auto">
          {linkLabel} <ArrowRight size={13} strokeWidth={1.5} />
        </Link>
      )}
    </div>
  )
}
