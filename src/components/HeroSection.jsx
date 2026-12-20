import { Link } from 'react-router-dom'
import { SITE } from '../data/site'
import { FloralSprig } from './Decor'
import { optimisedImage } from '../lib/cloudinary'

export default function HeroSection() {
  return (
    <section className="relative bg-[var(--color-blush)] overflow-hidden">
      <div className="container-x flex flex-col lg:flex-row lg:justify-center items-center gap-12 lg:gap-16 xl:gap-24 lg:min-h-[calc(100svh-7.25rem)] py-12 lg:py-10">
        {/* Copy */}
        <div className="w-full lg:w-auto lg:max-w-[36rem] relative z-10 reveal order-2 lg:order-1">
          <p className="eyebrow mb-6">Jewellery · Hair accessories · Gifts</p>
          <h1 className="text-[2.6rem] leading-[1.05] sm:text-[3.6rem] xl:text-[4.3rem] tracking-[-0.01em]">
            Bringing out the <em className="text-[var(--color-rose-dark)]">wonderful</em> &amp; beautiful you.
          </h1>
          <p className="mt-6 max-w-md text-[var(--color-dark-light)] leading-relaxed">
            Thoughtfully chosen jewelleries, hair accessories, gift packages and personalised pieces — for you, and for the people you love.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/shop" className="btn-primary">Shop now</Link>
            <Link to="/collections" className="btn-outline">Explore collections</Link>
          </div>
        </div>

        {/* Editorial image */}
        <div className="w-full lg:w-auto lg:shrink-0 order-1 lg:order-2 relative">
          <div className="relative mx-auto w-full max-w-[440px] aspect-[3/4] lg:w-auto lg:max-w-none lg:h-[min(calc(100svh-11rem),700px)]">
            {/* Thin pink line running across the whole hero, behind the photo */}
            <div className="absolute bottom-6 -left-[100vw] -right-[100vw] h-px bg-[var(--color-rose)] pointer-events-none" aria-hidden="true" />
            {/* Thin offset frame */}
            <div className="hidden sm:block absolute inset-0 -translate-x-5 translate-y-5 border border-[var(--color-rose)] pointer-events-none" aria-hidden="true" />
            <div className="absolute inset-0 bg-[var(--color-blush-deep)]">
            {SITE.heroImage ? (
              <img src={optimisedImage(SITE.heroImage, 1200)} alt="Gold crystal leaf necklace, bracelet, bangle and earrings from Essence by Achiaa" className="w-full h-full object-cover" fetchpriority="high" />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-10 bg-[linear-gradient(165deg,#F2E1E4_0%,#E7CDD2_100%)]">
                <FloralSprig className="w-20 text-[var(--color-rose-dark)] opacity-70 mb-6" />
                <span className="script text-[4.5rem] sm:text-[5.5rem] leading-none !text-[var(--color-rose-dark)]">Essence</span>
                <span className="eyebrow mt-4">by Achiaa</span>
                {import.meta.env.DEV && (
                  <span className="absolute bottom-5 inset-x-0 text-[0.62rem] tracking-[0.2em] uppercase text-[var(--color-rose-dark)]/70">
                    Dev note: add a photo via SITE.heroImage
                  </span>
                )}
              </div>
            )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
