import { Link } from 'react-router-dom'
import { Gift, Sparkles, MessageCircle, Truck } from 'lucide-react'
import { SITE, TESTIMONIALS, CATEGORIES } from '../../data/site'
import { FloralSprig, Divider } from '../Decor'
import { Placeholder } from '../ProductImage'
import { TikTokIcon, SnapchatIcon, InstagramIcon } from '../SocialIcons'

/* ---------- Promotional banner ---------- */
export function PromoBanner() {
  return (
    <section className="bg-[var(--color-charcoal)] text-[var(--color-ivory)]">
      <div className="grid lg:grid-cols-2">
        <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[520px]">
          {SITE.promoImage ? (
            <img src={SITE.promoImage} alt="Gift packages" className="absolute inset-0 w-full h-full object-cover" />
          ) : (
            <div className="absolute inset-0"><Placeholder category="Gift Packages" label="Gift packages" /></div>
          )}
        </div>
        <div className="flex items-center px-6 py-16 sm:px-12 lg:px-20">
          <div className="max-w-md">
            <p className="eyebrow !text-[var(--color-blush-deep)] mb-5">Gift packages</p>
            <h2 className="text-[2.2rem] sm:text-[3rem] leading-[1.08]">The art of <em className="text-[var(--color-blush-deep)]">thoughtful</em> giving.</h2>
            <p className="mt-6 text-white/70 leading-relaxed">
              Curated boxes for birthdays, anniversaries, bridal parties and simple thank-yous — and we can personalise them for the one you're celebrating.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/shop?category=gift-packages" className="btn-ghost">Shop gift packages</Link>
              <Link to="/shop?category=customised-items" className="btn-outline !text-[var(--color-ivory)] !border-white/40 hover:!bg-[var(--color-ivory)] hover:!text-[var(--color-charcoal)]">Personalise a gift</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Brand introduction ---------- */
export function BrandIntro() {
  return (
    <section className="py-24 sm:py-32 relative overflow-hidden">
      <FloralSprig className="hidden md:block absolute left-[6%] top-1/2 -translate-y-1/2 w-24 text-[var(--color-rose)] opacity-40" />
      <FloralSprig className="hidden md:block absolute right-[6%] top-1/2 -translate-y-1/2 w-24 text-[var(--color-rose)] opacity-40 -scale-x-100" />
      <div className="container-x max-w-3xl text-center">
        <p className="script text-[2.4rem] sm:text-[3rem] leading-none mb-6">Welcome</p>
        <h2 className="text-[1.7rem] sm:text-[2.3rem] leading-snug">
          Essence by Achiaa is a little boutique for the details that make you feel like <em className="text-[var(--color-rose-dark)]">you</em> — and the gifts that tell someone they're loved.
        </h2>
        <Divider className="my-9" />
        <Link to="/about" className="eyebrow link-underline !text-[var(--color-charcoal)]">Read our story</Link>
      </div>
    </section>
  )
}

/* ---------- Service promises ---------- */
const PROMISES = [
  { icon: Sparkles, title: 'Handpicked pieces', text: 'Every item chosen with care.' },
  { icon: Gift, title: 'Gift-ready', text: 'Packages for every occasion.' },
  { icon: MessageCircle, title: 'Personal service', text: 'Order and ask on WhatsApp.' },
  { icon: Truck, title: 'Delivery in Ghana', text: 'Arranged when you order.' },
]

export function ServicePromises() {
  return (
    <section className="border-y border-[var(--color-line)]">
      <div className="container-x grid grid-cols-2 lg:grid-cols-4">
        {PROMISES.map(({ icon: Icon, title, text }, i) => (
          <div key={title} className={`flex items-center gap-4 py-7 sm:py-8 ${i % 2 ? 'pl-4 sm:pl-8' : 'pr-4'} ${i > 0 ? 'lg:pl-8 lg:border-l border-[var(--color-line)]' : ''}`}>
            <Icon size={22} strokeWidth={1.1} className="text-[var(--color-rose-dark)] shrink-0" />
            <div>
              <p className="text-sm font-medium">{title}</p>
              <p className="text-xs text-[var(--color-gray)] mt-0.5">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ---------- Testimonials ---------- */
export function Testimonials() {
  // Sample testimonials are only shown during development.
  const items = TESTIMONIALS.filter((t) => import.meta.env.DEV || !t.sample)
  if (items.length === 0) return null

  return (
    <section className="py-20 sm:py-28 bg-[var(--color-blush)]">
      <div className="container-x">
        <div className="text-center mb-14">
          <p className="eyebrow mb-4">Kind words</p>
          <h2 className="text-[2rem] sm:text-[2.6rem]">From our customers</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-px bg-[var(--color-blush-deep)] border border-[var(--color-blush-deep)]">
          {items.map((t, i) => (
            <figure key={i} className="bg-[var(--color-blush)] p-8 sm:p-10 flex flex-col m-0">
              <span className="font-[family-name:var(--font-heading)] text-5xl leading-none text-[var(--color-rose)]" aria-hidden="true">“</span>
              <blockquote className="mt-2 font-[family-name:var(--font-heading)] text-lg leading-relaxed flex-1 m-0">{t.quote}</blockquote>
              <figcaption className="mt-8 text-sm">
                <span className="font-medium">{t.name}</span>
                {t.detail && <span className="text-[var(--color-gray)]"> · {t.detail}</span>}
                {t.sample && <span className="ml-2 badge badge-muted !text-[0.55rem]">Sample</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Social ---------- */
export function SocialSection() {
  const { socials } = SITE
  const primary = socials.instagram ? { url: socials.instagram, label: 'Instagram', Icon: InstagramIcon } : { url: socials.tiktok.url, label: 'TikTok', Icon: TikTokIcon }

  return (
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <div className="text-center mb-12">
          <p className="eyebrow mb-4">Follow along</p>
          <h2 className="text-[2rem] sm:text-[2.6rem]">
            <a href={primary.url} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-rose-dark)] transition-colors">{socials.tiktok.handle}</a>
          </h2>
          <p className="mt-3 text-[var(--color-gray)]">New pieces, gift ideas and behind-the-scenes moments.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3">
          {CATEGORIES.map((c) => (
            <a key={c.slug} href={primary.url} target="_blank" rel="noopener noreferrer" className="group relative block aspect-square overflow-hidden" aria-label={`See ${c.name} on ${primary.label}`}>
              {c.image ? <img src={c.image} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" /> : <Placeholder category={c.name} label={c.name} />}
              <span className="absolute inset-0 bg-[var(--color-charcoal)]/0 group-hover:bg-[var(--color-charcoal)]/35 transition-colors grid place-items-center text-white opacity-0 group-hover:opacity-100">
                <primary.Icon width={26} height={26} />
              </span>
            </a>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {socials.instagram && (
            <a href={socials.instagram} target="_blank" rel="noopener noreferrer" className="btn-outline"><InstagramIcon width={15} height={15} /> Instagram</a>
          )}
          <a href={socials.tiktok.url} target="_blank" rel="noopener noreferrer" className="btn-outline"><TikTokIcon width={15} height={15} /> TikTok</a>
          <a href={socials.snapchat.url} target="_blank" rel="noopener noreferrer" className="btn-outline"><SnapchatIcon width={15} height={15} /> Snapchat</a>
        </div>
      </div>
    </section>
  )
}
