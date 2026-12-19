import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, X, Info } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { CATEGORIES, categoryBySlug } from '../data/site'
import { useProducts } from '../hooks/useProducts'
import { usePageTitle } from '../hooks/usePageTitle'

const SORTS = [
  { id: 'featured', label: 'Featured' },
  { id: 'newest', label: 'Newest arrivals' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
]

export function SampleNotice({ className = '' }) {
  return (
    <div className={`flex items-start gap-3 border border-[var(--color-blush-deep)] bg-[var(--color-blush)]/60 px-4 py-3 text-xs text-[var(--color-dark-light)] ${className}`}>
      <Info size={15} strokeWidth={1.5} className="mt-px shrink-0 text-[var(--color-rose-dark)]" />
      <p>Showing a sample catalogue for preview. Real products added in the admin dashboard will replace these automatically.</p>
    </div>
  )
}

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const { products, loading, isSample } = useProducts()

  const category = categoryBySlug(params.get('category'))
  const query = params.get('q') || ''
  const sort = SORTS.some((s) => s.id === params.get('sort')) ? params.get('sort') : 'featured'

  usePageTitle(category ? category.name : 'Shop')

  function update(key, value) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const results = useMemo(() => {
    let list = products
    if (category) list = list.filter((p) => p.category === category.name)
    const q = query.trim().toLowerCase()
    if (q) {
      list = list.filter((p) => [p.name, p.description, p.category].some((f) => f?.toLowerCase().includes(q)))
    }
    const sorted = [...list]
    if (sort === 'newest') sorted.sort((a, b) => b.createdAt - a.createdAt)
    else if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price)
    else if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price)
    else sorted.sort((a, b) => Number(b.inStock) - Number(a.inStock) || Number(b.isBestSeller) - Number(a.isBestSeller))
    return sorted
  }, [products, category, query, sort])

  return (
    <>
      {/* Header */}
      <section className="bg-[var(--color-blush)] border-b border-[var(--color-line)]">
        <div className="container-x py-14 sm:py-20 text-center">
          <p className="eyebrow mb-4">{category ? 'Collection' : 'The boutique'}</p>
          <h1 className="text-[2.6rem] sm:text-[3.4rem]">{category ? category.name : 'Shop all'}</h1>
          <p className="mt-4 text-[var(--color-dark-light)] max-w-lg mx-auto">
            {category ? category.blurb : 'Jewelleries, hair accessories, gift packages and personalised pieces.'}
          </p>
        </div>
      </section>

      <section className="container-x py-10 sm:py-14">
        {/* Toolbar */}
        <div className="flex flex-col gap-5 pb-6 border-b border-[var(--color-line)]">
          <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap" role="tablist" aria-label="Categories">
            <button role="tab" aria-selected={!category} className={`category-pill ${!category ? 'active' : ''}`} onClick={() => update('category', '')}>All</button>
            {CATEGORIES.map((c) => (
              <button key={c.slug} role="tab" aria-selected={category?.slug === c.slug} className={`category-pill ${category?.slug === c.slug ? 'active' : ''}`} onClick={() => update('category', c.slug)}>
                {c.name}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-xs">
              <Search size={15} strokeWidth={1.5} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-gray-light)]" />
              <input
                type="search"
                value={query}
                onChange={(e) => update('q', e.target.value)}
                placeholder="Search products"
                className="form-input !pl-10 !pr-9"
                aria-label="Search products"
              />
              {query && (
                <button onClick={() => update('q', '')} className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-transparent border-0 cursor-pointer text-[var(--color-gray)]" aria-label="Clear search">
                  <X size={14} />
                </button>
              )}
            </div>
            <div className="flex items-center gap-4 justify-between sm:justify-end">
              <p className="text-xs text-[var(--color-gray)] price" aria-live="polite">
                {loading ? 'Loading…' : `${results.length} ${results.length === 1 ? 'product' : 'products'}`}
              </p>
              <label className="flex items-center gap-2">
                <span className="sr-only">Sort by</span>
                <select value={sort} onChange={(e) => update('sort', e.target.value === 'featured' ? '' : e.target.value)} className="form-input !py-2.5 !text-sm !w-auto">
                  {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                </select>
              </label>
            </div>
          </div>
        </div>

        {isSample && !loading && <SampleNotice className="mt-6" />}

        {/* Grid */}
        <div className="pt-10">
          {loading ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i}><div className="skeleton aspect-[4/5]" /><div className="skeleton h-4 w-2/3 mt-4" /></div>
              ))}
            </div>
          ) : results.length === 0 ? (
            <div className="text-center py-20">
              <h2 className="text-2xl">No products found</h2>
              <p className="mt-3 text-[var(--color-gray)]">
                {query ? `Nothing matches “${query}”.` : 'Nothing in this collection yet — check back soon.'}
              </p>
              <button className="btn-outline mt-8" onClick={() => setParams({}, { replace: true })}>Clear filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-12 sm:gap-x-6">
              {results.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
