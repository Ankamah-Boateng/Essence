import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { CATEGORIES } from '../../data/site'
import ProductImage from '../ProductImage'
import SectionHeader from '../SectionHeader'
import { useProducts } from '../../hooks/useProducts'

export default function FeaturedCategories({ title = 'Shop by category', eyebrow = 'The collections' }) {
  const { products, isSample } = useProducts()
  // A category without its own picture borrows the photo of its newest real product.
  const imageFor = (c) =>
    c.image ||
    (!isSample && [...products].sort((a, b) => b.createdAt - a.createdAt).find((p) => p.category === c.name && p.imageUrl)?.imageUrl) ||
    ''

  return (
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <SectionHeader eyebrow={eyebrow} title={title} link="/shop" linkLabel="Shop all" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6">
          {CATEGORIES.map((c, i) => (
            <Link key={c.slug} to={`/shop?category=${c.slug}`} className="group block reveal" style={{ animationDelay: `${i * 80}ms` }}>
              <ProductImage
                src={imageFor(c)}
                width={600}
                alt={c.name}
                category={c.name}
                className="aspect-[3/4]"
                imgClassName="transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="pt-4 flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg sm:text-xl">{c.name}</h3>
                  <p className="hidden sm:block text-sm text-[var(--color-gray)] mt-1">{c.blurb}</p>
                </div>
                <ArrowRight size={16} strokeWidth={1.3} className="mt-1.5 shrink-0 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
