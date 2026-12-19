import ProductCard from '../ProductCard'
import SectionHeader from '../SectionHeader'

// A row of products used for Best Sellers / New Arrivals / related items.
export default function ProductRail({ id, eyebrow, title, intro, products, loading, link, linkLabel, tone = 'ivory', limit = 4 }) {
  if (!loading && products.length === 0) return null
  const items = products.slice(0, limit)

  return (
    <section id={id} className={`py-20 sm:py-28 ${tone === 'blush' ? 'bg-[var(--color-blush)]' : ''}`}>
      <div className="container-x">
        <SectionHeader eyebrow={eyebrow} title={title} intro={intro} link={link} linkLabel={linkLabel} />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6">
          {loading
            ? Array.from({ length: limit }).map((_, i) => (
                <div key={i}>
                  <div className="skeleton aspect-[4/5]" />
                  <div className="skeleton h-3 w-1/3 mt-4" />
                  <div className="skeleton h-4 w-2/3 mt-2" />
                </div>
              ))
            : items.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  )
}
