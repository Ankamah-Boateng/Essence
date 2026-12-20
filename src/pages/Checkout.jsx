import { useEffect, useRef, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { CheckCircle2, Lock } from 'lucide-react'
import { OrderSummary } from './Cart'
import { useCartLines } from '../hooks/useCartLines'
import { usePageTitle } from '../hooks/usePageTitle'
import { DELIVERY_OPTIONS, PAYMENT_METHODS, SITE, ACCOUNTS_ENABLED } from '../data/site'
import { makeOrderRef, submitOrder } from '../lib/orders'
import { WhatsAppIcon } from '../components/SocialIcons'
import { useAuth } from '../context/AuthContext'
import { saveUserProfile } from '../firebase/firestore'

const EMPTY = { fullName: '', phone: '', email: '', deliveryOption: '', address: '', notes: '' }

function validate(f) {
  const e = {}
  if (f.fullName.trim().length < 2) e.fullName = 'Please enter your full name.'
  const digits = f.phone.replace(/[\s()-]/g, '')
  if (!/^(\+?233|0)\d{9}$/.test(digits)) e.phone = 'Enter a valid Ghana number, e.g. 024 123 4567.'
  if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'Please enter a valid email address.'
  if (!f.deliveryOption) e.deliveryOption = 'Choose a delivery location.'
  if (f.address.trim().length < 5) e.address = 'Please enter your delivery address or landmark.'
  return e
}

function Field({ id, label, error, optional, children }) {
  return (
    <div>
      <label htmlFor={id} className="form-label">{label}{optional && <span className="normal-case tracking-normal text-[var(--color-gray-light)]"> (optional)</span>}</label>
      {children}
      {error && <p id={`${id}-error`} className="form-error">{error}</p>}
    </div>
  )
}

export default function Checkout() {
  usePageTitle('Checkout')
  const { lines, subtotal, unavailable, clear, loading } = useCartLines()
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [payment, setPayment] = useState(PAYMENT_METHODS.find((m) => m.enabled)?.id)
  const [submitting, setSubmitting] = useState(false)
  const [placed, setPlaced] = useState(null)
  const { user, profile } = useAuth()
  const [saveDetails, setSaveDetails] = useState(true)
  const prefilled = useRef(false)

  // Fill in a signed-in customer's saved details (only empty fields, once).
  useEffect(() => {
    if (!user || !profile || prefilled.current) return
    prefilled.current = true
    setForm((f) => ({
      ...f,
      fullName: f.fullName || profile.name || user.displayName || '',
      phone: f.phone || profile.phone || '',
      email: f.email || user.email || '',
      deliveryOption: f.deliveryOption || profile.deliveryOption || '',
      address: f.address || profile.address || '',
    }))
  }, [user, profile])

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length) {
      document.getElementById(Object.keys(found)[0])?.focus()
      return
    }
    // Open the tab synchronously so pop-up blockers allow it.
    const win = window.open('', '_blank')
    setSubmitting(true)
    try {
      const order = {
        ref: makeOrderRef(),
        lines: lines.map(({ id, name, price, qty, lineTotal }) => ({ id, name, price, qty, lineTotal })),
        subtotal,
        customer: { ...form, fullName: form.fullName.trim(), address: form.address.trim(), notes: form.notes.trim() },
        paymentMethod: payment,
        userId: user?.uid,
      }
      if (user && saveDetails) {
        saveUserProfile(user.uid, {
          name: order.customer.fullName.slice(0, 120),
          phone: order.customer.phone.trim().slice(0, 30),
          deliveryOption: order.customer.deliveryOption,
          address: order.customer.address.slice(0, 500),
        }).catch(() => {})
      }
      const res = await submitOrder(order)
      if (res.redirectUrl) {
        if (win) win.location.href = res.redirectUrl
        else window.location.href = res.redirectUrl
      }
      setPlaced({ ref: order.ref, url: res.redirectUrl })
      clear()
      window.scrollTo({ top: 0 })
    } catch (err) {
      win?.close()
      setErrors({ form: err.message || 'Something went wrong. Please try again.' })
    } finally {
      setSubmitting(false)
    }
  }

  if (placed) {
    return (
      <div className="container-x max-w-xl py-24 text-center">
        <CheckCircle2 size={40} strokeWidth={1} className="mx-auto text-[var(--color-rose-dark)]" />
        <p className="eyebrow mt-6">Order ref {placed.ref}</p>
        <h1 className="mt-3 text-[2.4rem]">Almost done!</h1>
        <p className="mt-4 text-[var(--color-dark-light)] leading-relaxed">
          Your order details have been prepared in WhatsApp. <strong className="font-medium">Press send in WhatsApp</strong> to submit your order. We'll reply to confirm availability, the delivery fee and payment.
        </p>
        {placed.url && (
          <a href={placed.url} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-9">
            <WhatsAppIcon width={16} height={16} /> Open WhatsApp again
          </a>
        )}
        <div className="mt-6 flex flex-wrap justify-center gap-8">
          {user && <Link to="/account" className="eyebrow link-underline !text-[var(--color-charcoal)]">Track it in My orders</Link>}
          <Link to="/shop" className="eyebrow link-underline !text-[var(--color-charcoal)]">Continue shopping</Link>
        </div>
      </div>
    )
  }

  if (!loading && lines.length === 0) return <Navigate to="/cart" replace />
  if (unavailable.length > 0) return <Navigate to="/cart" replace />

  const err = (k) => (errors[k] ? { 'aria-invalid': true, 'aria-describedby': `${k}-error` } : {})

  return (
    <div className="container-x py-12 sm:py-16">
      <h1 className="text-[2.4rem] sm:text-[3rem] mb-4">Checkout</h1>
      <p className="mb-10 text-sm text-[var(--color-gray)]">
        {!ACCOUNTS_ENABLED
          ? <>Fill in your details and we’ll prepare your order in WhatsApp for you to send.</>
          : user
          ? <>Signed in as {user.email}. This order will appear in <Link to="/account" className="link-underline">My orders</Link>.</>
          : <>Checking out as a guest. <Link to="/login?next=/checkout" className="link-underline text-[var(--color-charcoal)]">Sign in</Link> to track your order and fill in your details automatically.</>}
      </p>

      <form onSubmit={handleSubmit} noValidate className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-7 flex flex-col gap-12">
          <fieldset className="border-0 p-0 m-0">
            <legend className="text-xl mb-6 font-[family-name:var(--font-heading)]">Your details</legend>
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2">
                <Field id="fullName" label="Full name" error={errors.fullName}>
                  <input id="fullName" autoComplete="name" className={`form-input ${errors.fullName ? 'has-error' : ''}`} value={form.fullName} onChange={set('fullName')} {...err('fullName')} />
                </Field>
              </div>
              <Field id="phone" label="Phone number" error={errors.phone}>
                <input id="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="024 123 4567" className={`form-input ${errors.phone ? 'has-error' : ''}`} value={form.phone} onChange={set('phone')} {...err('phone')} />
              </Field>
              <Field id="email" label="Email" optional error={errors.email}>
                <input id="email" type="email" autoComplete="email" className={`form-input ${errors.email ? 'has-error' : ''}`} value={form.email} onChange={set('email')} {...err('email')} />
              </Field>
            </div>
          </fieldset>

          <fieldset className="border-0 p-0 m-0">
            <legend className="text-xl mb-6 font-[family-name:var(--font-heading)]">Delivery</legend>
            <div className="grid gap-5">
              <Field id="deliveryOption" label="Delivery location" error={errors.deliveryOption}>
                <select id="deliveryOption" className={`form-input ${errors.deliveryOption ? 'has-error' : ''}`} value={form.deliveryOption} onChange={set('deliveryOption')} {...err('deliveryOption')}>
                  <option value="">Select a location</option>
                  {DELIVERY_OPTIONS.map((d) => <option key={d.id} value={d.id}>{d.label}</option>)}
                </select>
              </Field>
              <Field id="address" label="Delivery address" error={errors.address}>
                <input id="address" autoComplete="street-address" placeholder="Area, street, house number or nearest landmark" className={`form-input ${errors.address ? 'has-error' : ''}`} value={form.address} onChange={set('address')} {...err('address')} />
              </Field>
              <Field id="notes" label="Order notes" optional>
                <textarea id="notes" rows={4} placeholder="Gift message, personalisation (e.g. name for a custom necklace), preferred delivery time…" className="form-input" value={form.notes} onChange={set('notes')} />
              </Field>
              {user && (
                <label className="flex items-center gap-3 text-sm cursor-pointer">
                  <input type="checkbox" checked={saveDetails} onChange={(e) => setSaveDetails(e.target.checked)} className="accent-[var(--color-charcoal)]" />
                  Save these details to my account for next time
                </label>
              )}
            </div>
          </fieldset>

          <fieldset className="border-0 p-0 m-0">
            <legend className="text-xl mb-6 font-[family-name:var(--font-heading)]">Payment</legend>
            <div className="flex flex-col border border-[var(--color-line)] bg-white">
              {PAYMENT_METHODS.map((m, i) => (
                <label key={m.id} className={`flex gap-4 p-5 ${i ? 'border-t border-[var(--color-line)]' : ''} ${m.enabled ? 'cursor-pointer' : 'opacity-50 cursor-not-allowed'}`}>
                  <input type="radio" name="payment" value={m.id} checked={payment === m.id} disabled={!m.enabled} onChange={() => setPayment(m.id)} className="mt-1 accent-[var(--color-charcoal)]" />
                  <span>
                    <span className="block text-sm font-medium">{m.label}{!m.enabled && <span className="ml-2 badge badge-muted !text-[0.55rem]">Coming soon</span>}</span>
                    <span className="block text-sm text-[var(--color-gray)] mt-1">{m.description}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <aside className="lg:col-span-5 lg:sticky lg:top-28">
          <OrderSummary lines={lines} subtotal={subtotal} compact>
            {errors.form && <p className="mt-5 form-error">{errors.form}</p>}
            <button type="submit" className="btn-whatsapp w-full mt-7" disabled={submitting || loading}>
              <WhatsAppIcon width={16} height={16} /> {submitting ? 'Preparing…' : 'Send order via WhatsApp'}
            </button>
            <p className="mt-4 text-xs text-[var(--color-gray)] leading-relaxed flex gap-2">
              <Lock size={12} className="mt-0.5 shrink-0" />
              No payment is taken on this site. {SITE.name} will confirm your order, delivery fee and payment details with you on WhatsApp.
            </p>
          </OrderSummary>
        </aside>
      </form>
    </div>
  )
}
