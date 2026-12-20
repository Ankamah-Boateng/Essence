import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import ProductImage from './ProductImage'
import { formatPrice } from '../lib/format'
import { useCart } from '../context/CartContext'
import { notifyAdded } from './AddedToast'
import WishlistButton from './WishlistButton'

export default function ProductCard({ product }) {
  const { id, name, price, category, imageUrl, isNewArrival, inStock } = product
  const { add } = useCart()

  function handleAdd(e) {
    e.preventDefault()
    add(product, 1)
    notifyAdded(product)
  }

  return (
    <article className="group flex flex-col">
      <Link to={`/product/${id}`} className="relative block" aria-label={name}>
        <ProductImage
          src={imageUrl}
          alt={name}
          category={category}
          className="aspect-[4/5] bg-[var(--color-blush)]"
          imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />

        <div className="absolute top-3 left-3 flex gap-1.5">
          {!inStock ? (
            <span className="badge badge-muted">Sold out</span>
          ) : isNewArrival ? (
            <span className="badge">New</span>
          ) : null}
        </div>

        <WishlistButton
          product={product}
          className="absolute top-2.5 right-2.5 w-9 h-9 grid place-items-center rounded-full bg-[var(--color-ivory)]/90 border-0 cursor-pointer text-[var(--color-charcoal)] hover:text-[var(--color-rose-dark)] shadow-sm"
        />

        {inStock && (
          <button
            type="button"
            onClick={handleAdd}
            className="absolute inset-x-3 bottom-3 btn-primary !py-3 opacity-100 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-300"
            aria-label={`Add ${name} to bag`}
          >
            <Plus size={14} strokeWidth={1.5} /> Add to bag
          </button>
        )}
      </Link>

      <div className="pt-4 flex flex-col gap-1">
        <span className="eyebrow" style={{ fontSize: '0.62rem', color: 'var(--color-gray)' }}>{category}</span>
        <Link to={`/product/${id}`} className="font-[family-name:var(--font-heading)] text-[1.05rem] leading-snug hover:text-[var(--color-rose-dark)] transition-colors">
          {name}
        </Link>
        <p className="price text-sm text-[var(--color-dark-light)]">{formatPrice(price)}</p>
      </div>
    </article>
  )
}
