import { Link, useNavigate } from 'react-router-dom'
import { Minus, Plus, X, ShoppingBag, AlertCircle } from 'lucide-react'
import ProductImage from '../components/ProductImage'
import { useCartLines } from '../hooks/useCartLines'
import { usePageTitle } from '../hooks/usePageTitle'
import { formatPrice } from '../lib/format'

export function OrderSummary({ lines, subtotal, compact = false, children }) {
  return (
    <div className="bg-[var(--color-blush)] p-6 sm:p-8">
      <h2 className="text-xl mb-6">Order summary</h2>
      {compact && (
        <ul className="list-none p-0 m-0 mb-6 flex flex-col gap-4">
          {lines.map((l) => (
            <li key={l.id} className="flex gap-4 items-center">
              <div className="relative w-16 shrink-0">
                <ProductImage src={l.imageUrl} alt={l.name} category={l.category} className="aspect-[4/5]" />
                <span className="absolute -top-2 -right-2 min-w-5 h-5 px-1 rounded-full bg-[var(--color-charcoal)] text-white text-[0.65rem] grid place-items-center price">{l.qty}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm truncate">{l.name}</p>
                <p className="text-xs text-[var(--color-gray)]">{formatPrice(l.price)} each</p>
              </div>
              <p className="text-sm price">{formatPrice(l.lineTotal)}</p>
            </li>
          ))}
        </ul>
      )}
      <dl className="text-sm flex flex-col gap-3 m-0">
        <div className="flex justify-between"><dt className="text-[var(--color-dark-light)]">Subtotal</dt><dd className="price m-0">{formatPrice(subtotal)}</dd></div>
        <div className="flex justify-between"><dt className="text-[var(--color-dark-light)]">Delivery</dt><dd className="m-0 text-[var(--color-gray)] text-right">Confirmed on WhatsApp</dd></div>
        <div className="flex justify-between pt-4 mt-1 border-t border-[var(--color-blush-deep)] text-base"><dt>Total (excl. delivery)</dt><dd className="price m-0 font-medium">{formatPrice(subtotal)}</dd></div>
      </dl>
      {children}
    </div>
  )
}

export default function Cart() {
  usePageTitle('Shopping bag')
  const navigate = useNavigate()
  const { lines, subtotal, setQty, remove, count, unavailable, MAX_QTY } = useCartLines()

  if (lines.length === 0) {
    return (
      <div className="container-x py-28 text-center">
        <ShoppingBag size={36} strokeWidth={1} className="mx-auto text-[var(--color-rose)]" />
        <h1 className="mt-6 text-[2.4rem]">Your bag is empty</h1>
        <p className="mt-3 text-[var(--color-gray)]">Discover pieces made to bring out the beautiful you.</p>
        <Link to="/shop" className="btn-primary mt-10">Start shopping</Link>
      </div>
    )
  }

  return (
    <div className="container-x py-12 sm:py-16">
      <div className="flex items-baseline justify-between mb-10">
        <h1 className="text-[2.4rem] sm:text-[3rem]">Shopping bag</h1>
        <p className="text-sm text-[var(--color-gray)] price">{count} {count === 1 ? 'item' : 'items'}</p>
      </div>

      <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-8">
          <div className="hidden sm:grid grid-cols-12 gap-4 pb-3 border-b border-[var(--color-line)] eyebrow !text-[var(--color-gray)]">
            <span className="col-span-6">Product</span><span className="col-span-3 text-center">Quantity</span><span className="col-span-3 text-right">Total</span>
          </div>
          <ul className="list-none p-0 m-0">
            {lines.map((l) => {
              const blocked = !l.inStock || l.missing
              return (
                <li key={l.id} className="grid grid-cols-12 gap-4 items-center py-6 border-b border-[var(--color-line)]">
                  <div className="col-span-12 sm:col-span-6 flex gap-4 items-center">
                    <Link to={`/product/${l.id}`} className="w-24 shrink-0">
                      <ProductImage src={l.imageUrl} alt={l.name} category={l.category} className="aspect-[4/5]" />
                    </Link>
                    <div className="min-w-0">
                      <p className="eyebrow !text-[0.6rem] !text-[var(--color-gray)]">{l.category}</p>
                      <Link to={`/product/${l.id}`} className="block font-[family-name:var(--font-heading)] text-lg leading-snug mt-1 hover:text-[var(--color-rose-dark)]">{l.name}</Link>
                      <p className="text-sm text-[var(--color-gray)] price mt-1">{formatPrice(l.price)}</p>
                      {blocked && (
                        <p className="mt-1 text-xs text-[var(--color-danger)] flex items-center gap-1"><AlertCircle size={12} /> {l.missing ? 'No longer available' : 'Sold out'}</p>
                      )}
                    </div>
                  </div>
                  <div className="col-span-7 sm:col-span-3 flex sm:justify-center items-center gap-3">
                    <div className="qty">
                      <button onClick={() => setQty(l.id, l.qty - 1)} aria-label={`Decrease quantity of ${l.name}`}><Minus size={13} /></button>
                      <span>{l.qty}</span>
                      <button onClick={() => setQty(l.id, l.qty + 1)} disabled={l.qty >= MAX_QTY || blocked} aria-label={`Increase quantity of ${l.name}`}><Plus size={13} /></button>
                    </div>
                    <button onClick={() => remove(l.id)} className="p-2 bg-transparent border-0 cursor-pointer text-[var(--color-gray)] hover:text-[var(--color-charcoal)]" aria-label={`Remove ${l.name}`}>
                      <X size={16} strokeWidth={1.5} />
                    </button>
                  </div>
                  <p className="col-span-5 sm:col-span-3 text-right price">{formatPrice(l.lineTotal)}</p>
                </li>
              )
            })}
          </ul>
          <Link to="/shop" className="inline-block mt-8 eyebrow link-underline !text-[var(--color-charcoal)]">← Continue shopping</Link>
        </div>

        <aside className="lg:col-span-4 lg:sticky lg:top-28">
          <OrderSummary lines={lines} subtotal={subtotal}>
            {unavailable.length > 0 && (
              <p className="mt-6 text-xs text-[var(--color-danger)]">Please remove unavailable items before checking out.</p>
            )}
            <button className="btn-primary w-full mt-7" disabled={unavailable.length > 0} onClick={() => navigate('/checkout')}>Proceed to checkout</button>
            <p className="mt-4 text-xs text-[var(--color-gray)] text-center">Delivery fee and payment are confirmed with you on WhatsApp.</p>
          </OrderSummary>
        </aside>
      </div>
    </div>
  )
}
