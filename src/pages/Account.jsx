import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { sendPasswordResetEmail } from 'firebase/auth'
import { Package, Heart, User, LogOut } from 'lucide-react'
import toast from 'react-hot-toast'
import { auth } from '../firebase/config'
import { getMyOrders, saveUserProfile } from '../firebase/firestore'
import { useAuth } from '../context/AuthContext'
import { useProducts } from '../hooks/useProducts'
import { usePageTitle } from '../hooks/usePageTitle'
import { DELIVERY_OPTIONS } from '../data/site'
import { formatPrice, whatsappLink } from '../lib/format'
import ProductCard from '../components/ProductCard'
import { Divider } from '../components/Decor'

const TABS = [
  { id: 'orders', label: 'My orders', icon: Package },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'details', label: 'My details', icon: User },
]

const STATUS = {
  new: { label: 'Received', text: 'We’ve received your order and will confirm it on WhatsApp.' },
  confirmed: { label: 'Confirmed', text: 'Your order is confirmed. Payment details are on WhatsApp.' },
  paid: { label: 'Paid', text: 'Payment received, thank you! We’re getting it ready.' },
  dispatched: { label: 'On its way', text: 'Your order is on its way to you.' },
  delivered: { label: 'Delivered', text: 'Delivered. We hope you love it!' },
  cancelled: { label: 'Cancelled', text: 'This order was cancelled.' },
}

export default function Account() {
  usePageTitle('My account')
  const { user, loading, displayName, signOut } = useAuth()
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const tab = TABS.some((t) => t.id === params.get('tab')) ? params.get('tab') : 'orders'

  if (user === undefined) return <div className="min-h-[60vh]" />
  if (!user) return <Navigate to="/login?next=/account" replace />

  async function handleSignOut() {
    await signOut()
    toast.success('You’ve been signed out')
    navigate('/')
  }

  return (
    <>
      <section className="bg-[var(--color-blush)] border-b border-[var(--color-line)]">
        <div className="container-x py-12 sm:py-16 text-center">
          <p className="eyebrow mb-3">My account</p>
          <h1 className="text-[2.3rem] sm:text-[3rem] leading-tight">
            Hello{displayName ? <>, <em className="text-[var(--color-rose-dark)]">{displayName.split(' ')[0]}</em></> : ''}
          </h1>
          <p className="mt-2 text-sm text-[var(--color-gray)]">{user.email}</p>
          <Divider className="mt-6" />
        </div>
      </section>

      <div className="container-x py-10 sm:py-14">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-line)] mb-10">
          <nav className="flex gap-6 sm:gap-10 -mb-px overflow-x-auto" aria-label="Account sections">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setParams(id === 'orders' ? {} : { tab: id })}
                aria-current={tab === id ? 'page' : undefined}
                className={`flex items-center gap-2 py-4 bg-transparent border-0 border-b-2 cursor-pointer whitespace-nowrap text-[0.72rem] uppercase tracking-[0.18em] ${tab === id ? 'border-[var(--color-charcoal)] text-[var(--color-charcoal)]' : 'border-transparent text-[var(--color-gray)] hover:text-[var(--color-charcoal)]'}`}
              >
                <Icon size={15} strokeWidth={1.4} /> {label}
              </button>
            ))}
          </nav>
          <button onClick={handleSignOut} className="flex items-center gap-2 py-3 bg-transparent border-0 cursor-pointer text-sm text-[var(--color-gray)] hover:text-[var(--color-charcoal)]">
            <LogOut size={15} strokeWidth={1.4} /> Sign out
          </button>
        </div>

        {loading ? <p className="text-sm text-[var(--color-gray)]">Loading…</p> : (
          <>
            {tab === 'orders' && <Orders uid={user.uid} />}
            {tab === 'wishlist' && <Wishlist />}
            {tab === 'details' && <Details />}
          </>
        )}
      </div>
    </>
  )
}

function Empty({ title, text, cta = 'Start shopping' }) {
  return (
    <div className="text-center py-16 border border-dashed border-[var(--color-line)]">
      <h2 className="text-2xl">{title}</h2>
      <p className="mt-2 text-sm text-[var(--color-gray)]">{text}</p>
      <Link to="/shop" className="btn-primary mt-7">{cta}</Link>
    </div>
  )
}

function Orders({ uid }) {
  const [orders, setOrders] = useState(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let active = true
    getMyOrders(uid)
      .then((o) => { if (active) setOrders(o) })
      .catch((err) => { console.warn(err); if (active) setFailed(true) })
    return () => { active = false }
  }, [uid])

  if (failed) return <p className="text-sm text-[var(--color-gray)]">We couldn’t load your orders right now. Please try again in a moment.</p>
  if (!orders) return <p className="text-sm text-[var(--color-gray)]">Loading your orders…</p>
  if (orders.length === 0) {
    return <Empty title="No orders yet" text="Orders you place while signed in will appear here, so you can follow their progress." />
  }

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm text-[var(--color-gray)]">Orders placed while signed in. Statuses are updated by Essence by Achiaa as your order moves along.</p>
      {orders.map((o) => {
        const st = STATUS[o.status] || STATUS.new
        const total = (o.subtotal || 0) + (typeof o.deliveryFee === 'number' ? o.deliveryFee : 0)
        return (
          <article key={o.id} className="border border-[var(--color-line)] bg-white">
            <header className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-[var(--color-line)] bg-[var(--color-ivory)]">
              <div>
                <p className="font-medium price">{o.ref}</p>
                <p className="text-xs text-[var(--color-gray)] mt-0.5">
                  {o.createdAt ? new Date(o.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : ''}
                </p>
              </div>
              <span className={`badge ${o.status === 'cancelled' ? 'badge-muted' : ''}`}>{st.label}</span>
            </header>
            <div className="px-5 sm:px-6 py-5">
              <p className="text-sm text-[var(--color-dark-light)]">{st.text}</p>
              <ul className="mt-4 list-none p-0 m-0 text-sm divide-y divide-[var(--color-line)]">
                {(o.items || []).map((i) => (
                  <li key={i.id} className="flex justify-between gap-4 py-2.5">
                    <Link to={`/product/${i.id}`} className="hover:text-[var(--color-rose-dark)]">{i.name} <span className="text-[var(--color-gray)]">× {i.qty}</span></Link>
                    <span className="price shrink-0">{formatPrice(i.lineTotal)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 pt-3 border-t border-[var(--color-line)] text-sm flex flex-col gap-1">
                <div className="flex justify-between"><span className="text-[var(--color-gray)]">Delivery ({o.customer?.deliveryLabel})</span><span className="price">{typeof o.deliveryFee === 'number' ? formatPrice(o.deliveryFee) : 'To be confirmed'}</span></div>
                <div className="flex justify-between font-medium"><span>Total</span><span className="price">{formatPrice(total)}</span></div>
              </div>
              <a href={whatsappLink(`Hi! I'm asking about my order ${o.ref}.`)} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-sm link-underline text-[var(--color-dark-light)]">
                Ask about this order on WhatsApp
              </a>
            </div>
          </article>
        )
      })}
    </div>
  )
}

function Wishlist() {
  const { wishlist } = useAuth()
  const { products, loading } = useProducts()
  if (loading) return <p className="text-sm text-[var(--color-gray)]">Loading…</p>
  const saved = wishlist.map((id) => products.find((p) => p.id === id)).filter(Boolean)
  if (saved.length === 0) {
    return <Empty title="Your wishlist is empty" text="Tap the heart on any product to save it here for later." cta="Find something you love" />
  }
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6">
      {saved.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  )
}

function Details() {
  const { user, profile } = useAuth()
  const [form, setForm] = useState({
    name: profile?.name || user.displayName || '',
    phone: profile?.phone || '',
    deliveryOption: profile?.deliveryOption || '',
    address: profile?.address || '',
  })
  const [saving, setSaving] = useState(false)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const usesPassword = user.providerData.some((p) => p.providerId === 'password')

  async function save(e) {
    e.preventDefault()
    const phone = form.phone.replace(/[\s()-]/g, '')
    if (phone && !/^(\+?233|0)\d{9}$/.test(phone)) { toast.error('Enter a valid Ghana number, e.g. 024 123 4567'); return }
    setSaving(true)
    try {
      await saveUserProfile(user.uid, {
        name: form.name.trim().slice(0, 120),
        phone: form.phone.trim().slice(0, 30),
        deliveryOption: form.deliveryOption,
        address: form.address.trim().slice(0, 500),
      })
      toast.success('Your details are saved')
    } catch {
      toast.error('Could not save your details')
    } finally {
      setSaving(false)
    }
  }

  async function resetPassword() {
    try {
      await sendPasswordResetEmail(auth, user.email)
      toast.success('We’ve emailed you a link to change your password')
    } catch {
      toast.error('Could not send the email. Please try again later.')
    }
  }

  return (
    <div className="grid lg:grid-cols-12 gap-10">
      <form onSubmit={save} className="lg:col-span-7 flex flex-col gap-5">
        <p className="text-sm text-[var(--color-gray)]">These are filled in for you at checkout.</p>
        <div>
          <label htmlFor="d-name" className="form-label">Full name</label>
          <input id="d-name" autoComplete="name" className="form-input" value={form.name} onChange={set('name')} />
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="d-phone" className="form-label">Phone number</label>
            <input id="d-phone" type="tel" autoComplete="tel" placeholder="024 123 4567" className="form-input" value={form.phone} onChange={set('phone')} />
          </div>
          <div>
            <label htmlFor="d-location" className="form-label">Delivery location</label>
            <select id="d-location" className="form-input" value={form.deliveryOption} onChange={set('deliveryOption')}>
              <option value="">Select a location</option>
              {DELIVERY_OPTIONS.map((d) => <option key={d.id} value={d.id}>{d.label}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="d-address" className="form-label">Delivery address</label>
          <input id="d-address" autoComplete="street-address" placeholder="Area, street, house number or nearest landmark" className="form-input" value={form.address} onChange={set('address')} />
        </div>
        <div><button type="submit" className="btn-primary" disabled={saving}>{saving ? 'Saving…' : 'Save details'}</button></div>
      </form>

      <aside className="lg:col-span-5 lg:pl-10 lg:border-l border-[var(--color-line)] flex flex-col gap-6 text-sm">
        <div>
          <p className="form-label">Email</p>
          <p>{user.email}</p>
        </div>
        <div>
          <p className="form-label">Signed in with</p>
          <p>{user.providerData.map((p) => (p.providerId === 'google.com' ? 'Google' : 'Email and password')).join(', ')}</p>
        </div>
        {usesPassword && (
          <div>
            <p className="form-label">Password</p>
            <button type="button" onClick={resetPassword} className="link-underline bg-transparent border-0 p-0 cursor-pointer text-[var(--color-charcoal)]">Email me a link to change it</button>
          </div>
        )}
        <p className="text-xs text-[var(--color-gray)] leading-relaxed">
          Want your account deleted? <a href={whatsappLink(`Hi! Please delete my Essence account (${user.email}).`)} target="_blank" rel="noopener noreferrer" className="link-underline">Message us on WhatsApp</a>.
        </p>
      </aside>
    </div>
  )
}
