import { Link } from 'react-router-dom'
import { Phone, Mail } from 'lucide-react'
import { Wordmark } from './Navbar'
import { CATEGORIES, SITE } from '../data/site'
import { whatsappLink } from '../lib/format'
import { WhatsAppIcon, TikTokIcon, SnapchatIcon, InstagramIcon } from './SocialIcons'

function Col({ title, children }) {
  return (
    <div>
      <h3 className="eyebrow !text-[var(--color-blush-deep)] mb-5">{title}</h3>
      <ul className="flex flex-col gap-3 list-none p-0 m-0 text-sm text-white/65">{children}</ul>
    </div>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()
  const { socials } = SITE

  return (
    <footer className="bg-[var(--color-charcoal)] text-[var(--color-ivory)] pt-20 pb-10">
      <div className="container-x">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          <div className="md:col-span-5">
            <Link to="/" aria-label="Home"><Wordmark light /></Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
              Jewelleries, hair accessories, gift packages and customised pieces, chosen with care to bring out the wonderful and beautiful you.
            </p>
            <div className="mt-7 flex items-center gap-3">
              <a href={whatsappLink("Hi! I'd like to know more about your products.")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="w-10 h-10 grid place-items-center border border-white/20 hover:border-white/60 transition-colors"><WhatsAppIcon /></a>
              {socials.instagram && (
                <a href={socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 grid place-items-center border border-white/20 hover:border-white/60 transition-colors"><InstagramIcon /></a>
              )}
              <a href={socials.tiktok.url} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="w-10 h-10 grid place-items-center border border-white/20 hover:border-white/60 transition-colors"><TikTokIcon /></a>
              <a href={socials.snapchat.url} target="_blank" rel="noopener noreferrer" aria-label="Snapchat" className="w-10 h-10 grid place-items-center border border-white/20 hover:border-white/60 transition-colors"><SnapchatIcon /></a>
            </div>
          </div>

          <div className="md:col-span-2">
            <Col title="Shop">
              <li><Link to="/shop" className="hover:text-white transition-colors">Shop all</Link></li>
              {CATEGORIES.map((c) => (
                <li key={c.slug}><Link to={`/shop?category=${c.slug}`} className="hover:text-white transition-colors">{c.name}</Link></li>
              ))}
            </Col>
          </div>

          <div className="md:col-span-2">
            <Col title="Explore">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/collections" className="hover:text-white transition-colors">Collections</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link to="/cart" className="hover:text-white transition-colors">Shopping bag</Link></li>
            </Col>
          </div>

          <div className="md:col-span-3">
            <Col title="Get in touch">
              <li>
                <a href={SITE.phoneHref} className="inline-flex items-center gap-2.5 hover:text-white transition-colors">
                  <Phone size={15} strokeWidth={1.5} /> {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 hover:text-white transition-colors">
                  <WhatsAppIcon width={15} height={15} /> WhatsApp orders
                </a>
              </li>
              {SITE.email && (
                <li>
                  <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2.5 hover:text-white transition-colors break-all">
                    <Mail size={15} strokeWidth={1.5} className="shrink-0" /> {SITE.email}
                  </a>
                </li>
              )}
              <li>
                <a href={socials.tiktok.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 hover:text-white transition-colors">
                  <TikTokIcon width={15} height={15} /> {socials.tiktok.handle}
                </a>
              </li>
              <li>
                <a href={socials.snapchat.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 hover:text-white transition-colors">
                  <SnapchatIcon width={15} height={15} /> {socials.snapchat.handle}
                </a>
              </li>
            </Col>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[0.7rem] tracking-wide text-white/45">
          <p>© {year} {SITE.name}. All rights reserved.</p>
          <p>Prices in Ghana cedis (GH₵) · Made in Ghana</p>
        </div>
      </div>
    </footer>
  )
}
