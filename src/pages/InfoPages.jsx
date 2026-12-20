import { Link } from 'react-router-dom'
import { Phone, MessageCircle, MapPin, Mail } from 'lucide-react'
import FeaturedCategories from '../components/home/FeaturedCategories'
import { PromoBanner } from '../components/home/Editorial'
import { FloralSprig, Divider } from '../components/Decor'
import { usePageTitle } from '../hooks/usePageTitle'
import { optimisedImage } from '../lib/cloudinary'
import { SITE } from '../data/site'
import { whatsappLink } from '../lib/format'
import { WhatsAppIcon, TikTokIcon, SnapchatIcon, InstagramIcon } from '../components/SocialIcons'

const HEADER_PHOTOS = {
  // One photo from each collection: jewellery, hair accessories, gift packages, customised items.
  about: ['v1797797636/essence/products/mprrxkkxawycimozgjxv.jpg', 'v1797800230/essence/products/rycim97enfxgpiirszd3.jpg', 'v1797800237/essence/products/ijv6wg08ezxd3bp7cyub.jpg', 'v1797800238/essence/products/hy5kobzgulkcv5sdb00j.jpg'],
  contact: ['v1797797644/essence/products/tfoomnfbeumai5avegdl.jpg', 'v1797800233/essence/products/gqzmbohkbaucggiiopna.jpg', 'v1797800234/essence/products/lxg7ucrv01rw46zz1puc.jpg', 'v1797800239/essence/products/rmtv9m3w3f01slftabnt.jpg'],
  collections: ['v1797797630/essence/products/wc8o86ter8pdigkncmhf.jpg', 'v1797800231/essence/products/vaaui43gqhlpc897csjf.jpg', 'v1797800234/essence/products/lxg7ucrv01rw46zz1puc.jpg', 'v1797800236/essence/products/wzmzl6vvat4nzyet4amu.jpg'],
}

// A small tilted photo "print" with a white border, used to decorate page headers.
function Print({ path, className }) {
  return (
    <div className={`absolute bg-white p-2 shadow-[0_12px_30px_-12px_rgba(36,32,32,0.35)] ${className}`}>
      <img src={optimisedImage(`https://res.cloudinary.com/ssoufwjz/image/upload/${path}`, 360)} alt="" loading="lazy" className="w-full h-full object-cover" />
    </div>
  )
}

function PageHeader({ eyebrow, title, intro, photos = 'about' }) {
  const [a, b, c, d] = HEADER_PHOTOS[photos] || HEADER_PHOTOS.about
  return (
    <section className="relative overflow-hidden bg-[var(--color-blush)] border-b border-[var(--color-line)]">
      {/* Decorative photos on wide screens */}
      <div className="hidden lg:block pointer-events-none" aria-hidden="true">
        <Print path={a} className="w-44 h-56 left-[5%] top-10 -rotate-6" />
        <Print path={b} className="w-36 h-44 left-[15%] bottom-8 rotate-3" />
        <Print path={c} className="w-44 h-56 right-[5%] top-12 rotate-6" />
        <Print path={d} className="w-36 h-44 right-[15%] bottom-6 -rotate-3" />
      </div>
      {/* Floral line art on smaller screens */}
      <FloralSprig className="lg:hidden absolute -left-4 bottom-0 w-24 text-[var(--color-rose)] opacity-40" />
      <FloralSprig className="lg:hidden absolute -right-4 bottom-0 w-24 text-[var(--color-rose)] opacity-40 -scale-x-100" />

      <div className="relative container-x py-16 sm:py-24 lg:py-28 text-center">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h1 className="text-[2.6rem] sm:text-[3.6rem]">{title}</h1>
        {intro && <p className="mt-5 text-[var(--color-dark-light)] max-w-md mx-auto leading-relaxed">{intro}</p>}
        <Divider className="mt-7" />
      </div>
    </section>
  )
}

/* ================= ABOUT ================= */
export function About() {
  usePageTitle('About us')
  return (
    <>
      <PageHeader eyebrow="Our story" title="About Essence" intro={SITE.tagline} />

      <section className="container-x py-20 sm:py-28 grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
        <div className="relative aspect-[4/5] bg-[linear-gradient(165deg,#F2E1E4_0%,#E7CDD2_100%)] grid place-items-center">
          {SITE.aboutImage ? (
            <img src={optimisedImage(SITE.aboutImage, 900)} alt="Achiaa, founder of Essence by Achiaa" className="absolute inset-x-0 bottom-0 mx-auto h-[94%] w-auto max-w-full object-contain object-bottom" />
          ) : (
            <div className="text-center">
              <FloralSprig className="w-16 mx-auto text-[var(--color-rose-dark)] opacity-70" />
              <p className="script text-6xl mt-4 !text-[var(--color-rose-dark)]">Achiaa</p>
            </div>
          )}
        </div>
        <div className="max-w-lg">
          <p className="eyebrow mb-4">Essence by Achiaa</p>
          <h2 className="text-[2rem] sm:text-[2.6rem] leading-tight">The little details that make you <em className="text-[var(--color-rose-dark)]">feel</em> beautiful.</h2>
          {/* Edit the story below to reflect the brand in Achiaa's own words. */}
          <div className="mt-7 space-y-5 text-[var(--color-dark-light)] leading-relaxed">
            <p>Essence by Achiaa began with a simple belief: everyone deserves to feel wonderful in the little things they wear and give.</p>
            <p>We bring together delicate jewelleries, pretty hair accessories, thoughtful gift packages and personalised pieces, each one chosen for its quality, its charm and the smile it brings.</p>
            <p>Whether you're treating yourself or celebrating someone special, we're here to help you find something that feels just right.</p>
          </div>
          <Divider className="!justify-start my-9" />
          <div className="flex flex-wrap gap-3">
            <Link to="/shop" className="btn-primary">Visit the shop</Link>
            <Link to="/contact" className="btn-outline">Get in touch</Link>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--color-line)]">
        <div className="container-x py-20 grid sm:grid-cols-3 gap-10 text-center">
          {[
            ['Handpicked', 'Every piece is chosen with care, for quality you can feel.'],
            ['Personal', 'From gift notes to custom names, we make it yours.'],
            ['Here for you', 'Real people, quick replies. Just message us on WhatsApp.'],
          ].map(([t, d]) => (
            <div key={t}>
              <h3 className="text-2xl">{t}</h3>
              <p className="mt-3 text-sm text-[var(--color-gray)] max-w-xs mx-auto">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

/* ================= CONTACT ================= */
export function Contact() {
  usePageTitle('Contact')
  const { socials } = SITE
  return (
    <>
      <PageHeader eyebrow="We'd love to hear from you" title="Contact us" intro="Questions about a product, a custom order or delivery? The quickest way to reach us is WhatsApp." photos="contact" />

      <section className="container-x py-20 sm:py-24 grid lg:grid-cols-12 gap-12 lg:gap-20">
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-px bg-[var(--color-line)] border border-[var(--color-line)] self-start">
          {[
            { icon: MessageCircle, title: 'WhatsApp', text: 'Orders, questions & custom requests', action: <a href={whatsappLink("Hi! I'd like to know more about your products.")} target="_blank" rel="noopener noreferrer" className="link-underline">Start a chat</a> },
            { icon: Phone, title: 'Call us', text: SITE.phoneDisplay, action: <a href={SITE.phoneHref} className="link-underline">Call now</a> },
            { icon: MapPin, title: 'Delivery', text: 'Across Ghana, fee confirmed when you order', action: <Link to="/shop" className="link-underline">Start shopping</Link> },
            { icon: Mail, title: 'Email', text: SITE.email, action: <a href={`mailto:${SITE.email}`} className="link-underline">Send an email</a> },
          ].map(({ icon: Icon, title, text, action }) => (
            <div key={title} className="bg-[var(--color-ivory)] p-8">
              <Icon size={22} strokeWidth={1.1} className="text-[var(--color-rose-dark)]" />
              <h2 className="mt-5 text-xl">{title}</h2>
              <p className="mt-2 text-sm text-[var(--color-gray)]">{text}</p>
              {action && <p className="mt-5 eyebrow !text-[var(--color-charcoal)]">{action}</p>}
            </div>
          ))}
        </div>

        <div className="lg:col-span-5">
          <div className="bg-[var(--color-charcoal)] text-[var(--color-ivory)] p-10">
            <p className="script text-4xl !text-[var(--color-blush-deep)]">Say hello</p>
            <p className="mt-4 text-white/70 leading-relaxed">Send us a message and we'll help you choose the perfect piece or put together a custom gift.</p>
            <a href={whatsappLink("Hi! I'd like to know more about your products.")} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full mt-8">
              <WhatsAppIcon width={16} height={16} /> Chat on WhatsApp
            </a>
            <div className="mt-10 pt-8 border-t border-white/10">
              <p className="eyebrow !text-[var(--color-blush-deep)] mb-4">Follow us</p>
              <ul className="list-none p-0 m-0 flex flex-col gap-3 text-sm text-white/75">
                {socials.instagram && <li><a href={socials.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-white"><InstagramIcon width={16} height={16} /> Instagram</a></li>}
                <li><a href={socials.tiktok.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-white"><TikTokIcon width={16} height={16} /> {socials.tiktok.handle}</a></li>
                <li><a href={socials.snapchat.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-white"><SnapchatIcon width={16} height={16} /> {socials.snapchat.handle}</a></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

/* ================= COLLECTIONS ================= */
export function Collections() {
  usePageTitle('Collections')
  return (
    <>
      <PageHeader eyebrow="Explore" title="Collections" intro="Four little worlds of beautiful things. Find yours." photos="collections" />
      <FeaturedCategories title="All collections" eyebrow="Browse" />
      <PromoBanner />
    </>
  )
}

/* ================= 404 ================= */
export function NotFound() {
  usePageTitle('Page not found')
  return (
    <div className="container-x py-32 text-center">
      <p className="eyebrow mb-4">404</p>
      <h1 className="text-[2.6rem]">This page has wandered off</h1>
      <p className="mt-4 text-[var(--color-gray)]">Let's get you back to something beautiful.</p>
      <div className="mt-10 flex justify-center gap-3">
        <Link to="/" className="btn-primary">Home</Link>
        <Link to="/shop" className="btn-outline">Shop</Link>
      </div>
    </div>
  )
}
