import HeroSection from '../components/HeroSection'
import FeaturedCategories from '../components/home/FeaturedCategories'
import ProductRail from '../components/home/ProductRail'
import { PromoBanner, BrandIntro, ServicePromises, Testimonials, SocialSection } from '../components/home/Editorial'
import { useProducts } from '../hooks/useProducts'
import { usePageTitle } from '../hooks/usePageTitle'

export default function Home() {
  usePageTitle()
  const { products, loading } = useProducts()

  const available = products.filter((p) => p.inStock)
  const bestSellers = available.filter((p) => p.isBestSeller)
  const newest = [...products].sort((a, b) => b.createdAt - a.createdAt)
  const flaggedNew = newest.filter((p) => p.isNewArrival)
  const newArrivals = flaggedNew.length ? flaggedNew : newest

  return (
    <>
      <HeroSection />
      <ServicePromises />
      <FeaturedCategories />
      <ProductRail
        eyebrow="Most loved"
        title="Best sellers"
        products={bestSellers.length ? bestSellers : available}
        loading={loading}
        link="/shop"
        tone="blush"
      />
      <ProductRail
        id="new-arrivals"
        eyebrow="Just in"
        title="New arrivals"
        products={newArrivals}
        loading={loading}
        link="/shop?sort=newest"
      />
      <PromoBanner />
      <BrandIntro />
      <Testimonials />
      <SocialSection />
    </>
  )
}
