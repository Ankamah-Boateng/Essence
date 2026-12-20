import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Minus, Plus, ChevronRight, Truck, MessageCircle, Gift } from 'lucide-react'
import ProductImage from '../components/ProductImage'
import ProductRail from '../components/home/ProductRail'
import { notifyAdded } from '../components/AddedToast'
import { useCart } from '../context/CartContext'
import { useProduct } from '../hooks/useProducts'
import { usePageTitle } from '../hooks/usePageTitle'
import { formatPrice, whatsappLink } from '../lib/format'
import { categoryByName } from '../data/site'
import WishlistButton from '../components/WishlistButton'
import { WhatsAppIcon } from '../components/SocialIcons'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { product, products, loading, isSample } = useProduct(id)
  const { add, MAX_QTY } = useCart()
  const [qty, setQty] = useState(1)
  useEffect(() => { setQty(1) }, [id])

  usePageTitle(product?.name || (loading ? '' : 'Product not found'))

  if (loading) {
    return (
      <div className="container-x py-14 grid md:grid-cols-2 gap-10 lg:gap-20">
        <div className="skeleton aspect-[4/5]" />
        <div className="space-y-4 pt-6">
          <div className="skeleton h-3 w-24" /><div className="skeleton h-10 w-3/4" /><div className="skeleton h-6 w-32" /><div className="skeleton h-24 w-full" />
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container-x py-28 text-center">
        <p className="eyebrow mb-4">404</p>
        <h1 className="text-4xl">Product not found</h1>
        <p className="mt-4 text-[var(--color-gray)]">This piece may have sold out or been removed.</p>
        <Link to="/shop" className="btn-primary mt-10">Continue shopping</Link>
      </div>
    )
  }

  const category = categoryByName(product.category)
  const related = products.filter((p) => p.id !== product.id && p.category === product.category && p.inStock)

  function handleAdd(goToCart = false) {
    add(product, qty)
    if (goToCart) navigate('/cart')
    else notifyAdded(product, qty)
  }

  const askText = `Hi! I have a question about "${product.name}" (${formatPrice(product.price)}).`

  return (
    <>
      <div className="container-x pt-6 sm:pt-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[var(--color-gray)]">
          <Link to="/" className="hover:text-[var(--color-charcoal)]">Home</Link>
          <ChevronRight size={12} />
          <Link to="/shop" className="hover:text-[var(--color-charcoal)]">Shop</Link>
          {category && (<><ChevronRight size={12} /><Link to={`/shop?category=${category.slug}`} className="hover:text-[var(--color-charcoal)]">{category.name}</Link></>)}
          <ChevronRight size={12} />
          <span className="text-[var(--color-charcoal)] truncate">{product.name}</span>
        </nav>
      </div>

      <section className="container-x py-8 sm:py-12 grid md:grid-cols-2 gap-10 lg:gap-20 items-start">
        <div className="md:sticky md:top-28">
          <ProductImage src={product.imageUrl} alt={product.name} category={product.category} className="aspect-[4/5] bg-[var(--color-blush)]" />
        </div>

        <div className="md:pt-6 reveal">
          <p className="eyebrow mb-4">{product.category}</p>
          <h1 className="text-[2.2rem] sm:text-[2.8rem] leading-[1.1]">{product.name}</h1>
          <p className="mt-4 text-xl price">{formatPrice(product.price)}</p>

          <p className="mt-5 flex items-center gap-2 text-sm">
            <span className={`w-2 h-2 rounded-full ${product.inStock ? 'bg-[var(--color-success)]' : 'bg-[var(--color-gray-light)]'}`} />
            {product.inStock ? 'In stock' : 'Sold out'}
          </p>

          {product.description && (
            <p className="mt-7 text-[var(--color-dark-light)] leading-relaxed max-w-prose">{product.description}</p>
          )}

          <div className="mt-9 pt-8 border-t border-[var(--color-line)]">
            {product.inStock ? (
              <>
                <p className="form-label">Quantity</p>
                <div className="flex flex-wrap items-stretch gap-3">
                  <div className="qty">
                    <button onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} aria-label="Decrease quantity"><Minus size={14} /></button>
                    <span aria-live="polite">{qty}</span>
                    <button onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))} disabled={qty >= MAX_QTY} aria-label="Increase quantity"><Plus size={14} /></button>
                  </div>
                  <button className="btn-primary flex-1 min-w-[180px]" onClick={() => handleAdd(false)}>Add to bag · {formatPrice(product.price * qty)}</button>
                </div>
                <button className="btn-outline w-full mt-3" onClick={() => handleAdd(true)}>Buy now</button>
              </>
            ) : (
              <a href={whatsappLink(`Hi! Will "${product.name}" be back in stock?`)} target="_blank" rel="noopener noreferrer" className="btn-outline w-full">
                <WhatsAppIcon width={15} height={15} /> Ask when it's back
              </a>
            )}
            <WishlistButton product={product} withLabel className="mt-5 mr-6 inline-flex items-center gap-2 text-sm bg-transparent border-0 p-0 cursor-pointer text-[var(--color-dark-light)] hover:text-[var(--color-charcoal)]" />
            <a href={whatsappLink(askText)} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm link-underline text-[var(--color-dark-light)]">
              <MessageCircle size={15} strokeWidth={1.5} /> Questions? Ask us on WhatsApp
            </a>
          </div>

          <ul className="mt-10 border-t border-[var(--color-line)] list-none p-0 m-0 text-sm">
            {[
              { icon: Truck, title: 'Delivery across Ghana', text: 'Delivery fee is confirmed with you on WhatsApp when you order.' },
              { icon: Gift, title: 'Gifting', text: 'Add a gift note or personalisation request at checkout.' },
            ].map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4 py-5 border-b border-[var(--color-line)]">
                <Icon size={18} strokeWidth={1.2} className="text-[var(--color-rose-dark)] shrink-0 mt-0.5" />
                <div><p className="font-medium">{title}</p><p className="text-[var(--color-gray)] mt-0.5">{text}</p></div>
              </li>
            ))}
          </ul>

          {isSample && <p className="mt-6 text-xs text-[var(--color-gray)]">This is a sample product shown for preview purposes.</p>}
        </div>
      </section>

      <ProductRail eyebrow="You may also like" title="More from this collection" products={related} loading={false} link={category ? `/shop?category=${category.slug}` : '/shop'} tone="blush" />
    </>
  )
}
