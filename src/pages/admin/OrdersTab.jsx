import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { ClipboardList, Search, X, Phone, Trash2, RefreshCw, MapPin, StickyNote } from 'lucide-react'
import { watchAllOrders, getOrderNotes, saveOrderNote, updateOrder, deleteOrder, ORDER_STATUSES } from '../../firebase/firestore'
import { formatPrice } from '../../lib/format'
import { WhatsAppIcon } from '../../components/SocialIcons'

const STATUS_STYLE = {
  new: { label: 'New', bg: '#FBE9EC', fg: '#A3505F' },
  confirmed: { label: 'Confirmed', bg: '#FFF4E0', fg: '#9A6A16' },
  paid: { label: 'Paid', bg: '#E8F1FB', fg: '#2F5E8E' },
  dispatched: { label: 'Dispatched', bg: '#EFEAFB', fg: '#5B479A' },
  delivered: { label: 'Delivered', bg: '#E6F3EA', fg: '#3D7A52' },
  cancelled: { label: 'Cancelled', bg: '#F1EFEF', fg: '#857B7B' },
}

const SALE_STATUSES = ['paid', 'dispatched', 'delivered']

export function StatusBadge({ status }) {
  const s = STATUS_STYLE[status] || STATUS_STYLE.new
  return (
    <span className="inline-flex items-center px-2.5 py-1 text-[0.68rem] font-medium tracking-wide uppercase" style={{ background: s.bg, color: s.fg }}>
      {s.label}
    </span>
  )
}

function formatDate(ms) {
  if (!ms) return 'Not set'
  return new Date(ms).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}

// 024 123 4567 → 233241234567 for wa.me links
function toWhatsAppNumber(phone = '') {
  const d = phone.replace(/\D/g, '')
  if (d.startsWith('233')) return d
  if (d.startsWith('0')) return `233${d.slice(1)}`
  return d
}

const orderTotal = (o) => (Number(o.subtotal) || 0) + (Number(o.deliveryFee) || 0)

export default function OrdersTab() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all')
  const [term, setTerm] = useState('')
  const [openId, setOpenId] = useState(null)

  const [rawOrders, setRawOrders] = useState([])
  const [notes, setNotes] = useState({})

  // Orders update live; private notes are loaded separately (admin-only collection).
  useEffect(() => watchAllOrders(
    (list) => { setRawOrders(list); setError(''); setLoading(false) },
    (err) => {
      console.error(err)
      setError('Could not load orders. Check that Firestore is set up and your account is an admin (see ADMIN_SETUP.md).')
      setLoading(false)
    }
  ), [])

  async function load() {
    setNotes(await getOrderNotes().catch(() => ({})))
  }

  useEffect(() => { load() }, [])

  useEffect(() => {
    setOrders(rawOrders.map((o) => ({ ...o, adminNote: notes[o.id] ?? o.adminNote ?? '' })))
  }, [rawOrders, notes])

  const counts = useMemo(() => {
    const c = { all: orders.length }
    ORDER_STATUSES.forEach((s) => { c[s] = orders.filter((o) => o.status === s).length })
    return c
  }, [orders])

  const stats = useMemo(() => {
    const now = new Date()
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).getTime()
    const sales = orders.filter((o) => SALE_STATUSES.includes(o.status))
    return {
      newCount: counts.new || 0,
      inProgress: orders.filter((o) => ['confirmed', 'paid', 'dispatched'].includes(o.status)).length,
      monthSales: sales.filter((o) => (o.createdAt || 0) >= monthStart).reduce((n, o) => n + orderTotal(o), 0),
      totalSales: sales.reduce((n, o) => n + orderTotal(o), 0),
    }
  }, [orders, counts])

  const visible = useMemo(() => {
    const q = term.trim().toLowerCase()
    return orders.filter((o) => {
      if (filter !== 'all' && o.status !== filter) return false
      if (!q) return true
      return [o.ref, o.customer?.fullName, o.customer?.phone, o.customer?.email].some((f) => f?.toLowerCase().includes(q))
    })
  }, [orders, filter, term])

  const open = orders.find((o) => o.id === openId)

  function patchLocal(id, data) {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, ...data, updatedAt: Date.now() } : o)))
    if (data.adminNote !== undefined) setNotes((n) => ({ ...n, [id]: data.adminNote }))
  }

  async function changeStatus(order, status) {
    try {
      await updateOrder(order.id, { status })
      patchLocal(order.id, { status })
      toast.success(`Order ${order.ref} marked ${STATUS_STYLE[status].label.toLowerCase()}`)
    } catch {
      toast.error('Failed to update status')
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl" style={{ fontFamily: 'var(--font-heading)' }}>Orders</h2>
          <p className="text-sm mt-1" style={{ color: 'var(--color-gray)' }}>Orders placed on the website. Customers also send each order to you on WhatsApp.</p>
        </div>
        <button onClick={load} className="btn-outline !py-2.5 !px-4" disabled={loading}>
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} /> Refresh
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--color-line)] border border-[var(--color-line)] mb-8">
        {[
          ['New orders', stats.newCount, 'Waiting for you to confirm'],
          ['In progress', stats.inProgress, 'Confirmed, paid or dispatched'],
          ['Sales this month', formatPrice(stats.monthSales), 'Paid, dispatched & delivered'],
          ['All-time sales', formatPrice(stats.totalSales), `${orders.length} orders in total`],
        ].map(([label, value, hint]) => (
          <div key={label} className="bg-white p-5">
            <p className="text-[0.68rem] uppercase tracking-[0.14em]" style={{ color: 'var(--color-gray)' }}>{label}</p>
            <p className="mt-2 text-2xl price" style={{ fontFamily: 'var(--font-heading)' }}>{loading ? '…' : value}</p>
            <p className="mt-1 text-xs" style={{ color: 'var(--color-gray-light)' }}>{hint}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between mb-4">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {['all', ...ORDER_STATUSES].map((s) => (
            <button key={s} onClick={() => setFilter(s)} className={`category-pill ${filter === s ? 'active' : ''}`}>
              {s === 'all' ? 'All' : STATUS_STYLE[s].label} <span className="opacity-60 ml-1">{counts[s] || 0}</span>
            </button>
          ))}
        </div>
        <div className="relative lg:w-72">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--color-gray-light)' }} />
          <input value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Search name, phone or order ref" className="form-input !pl-10" aria-label="Search orders" />
        </div>
      </div>

      {/* List */}
      {loading ? (
        <div className="space-y-2">{[...Array(4)].map((_, i) => <div key={i} className="skeleton h-16 w-full" />)}</div>
      ) : error ? (
        <div className="p-6 border text-sm" style={{ borderColor: '#F2C9CE', background: '#FDF4F5', color: 'var(--color-danger)' }}>{error}</div>
      ) : visible.length === 0 ? (
        <div className="text-center py-16 bg-white border border-[var(--color-line)]">
          <ClipboardList size={40} strokeWidth={1} className="mx-auto mb-3" style={{ color: 'var(--color-rose)' }} />
          <p className="text-sm" style={{ color: 'var(--color-gray)' }}>{orders.length ? 'No orders match this filter.' : 'No orders yet. They will appear here as customers check out.'}</p>
        </div>
      ) : (
        <div className="bg-white border border-[var(--color-line)] overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[0.68rem] uppercase tracking-[0.14em]" style={{ color: 'var(--color-gray)' }}>
                <th className="px-4 py-3 font-medium">Order</th>
                <th className="px-4 py-3 font-medium">Customer</th>
                <th className="px-4 py-3 font-medium hidden md:table-cell">Items</th>
                <th className="px-4 py-3 font-medium text-right">Total</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((o) => (
                <tr key={o.id} onClick={() => setOpenId(o.id)} className="border-t border-[var(--color-line)] cursor-pointer hover:bg-[var(--color-rose-lighter)]">
                  <td className="px-4 py-3.5">
                    <p className="font-medium">{o.ref}</p>
                    <p className="text-xs" style={{ color: 'var(--color-gray)' }}>{formatDate(o.createdAt)}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <p>{o.customer?.fullName}</p>
                    <p className="text-xs" style={{ color: 'var(--color-gray)' }}>{o.customer?.phone}</p>
                  </td>
                  <td className="px-4 py-3.5 hidden md:table-cell" style={{ color: 'var(--color-dark-light)' }}>
                    {o.itemCount ?? o.items?.length} {(o.itemCount ?? o.items?.length) === 1 ? 'item' : 'items'} · {o.customer?.deliveryLabel}
                  </td>
                  <td className="px-4 py-3.5 text-right price">{formatPrice(orderTotal(o))}</td>
                  <td className="px-4 py-3.5"><StatusBadge status={o.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {open && (
        <OrderDetail
          order={open}
          onClose={() => setOpenId(null)}
          onStatus={(s) => changeStatus(open, s)}
          onSaved={(data) => patchLocal(open.id, data)}
          onDeleted={() => { setOrders((prev) => prev.filter((o) => o.id !== open.id)); setOpenId(null) }}
        />
      )}
    </div>
  )
}

function OrderDetail({ order, onClose, onStatus, onSaved, onDeleted }) {
  const [deliveryFee, setDeliveryFee] = useState(order.deliveryFee ?? '')
  const [adminNote, setAdminNote] = useState(order.adminNote || '')
  const [saving, setSaving] = useState(false)
  const c = order.customer || {}

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const dirty = String(deliveryFee) !== String(order.deliveryFee ?? '') || adminNote !== (order.adminNote || '')

  async function save() {
    const fee = deliveryFee === '' ? null : Number(deliveryFee)
    if (fee !== null && (!Number.isFinite(fee) || fee < 0)) { toast.error('Enter a valid delivery fee'); return }
    setSaving(true)
    try {
      await updateOrder(order.id, { deliveryFee: fee })
      if (adminNote !== (order.adminNote || '')) await saveOrderNote(order.id, adminNote)
      onSaved({ deliveryFee: fee, adminNote })
      toast.success('Order saved')
    } catch {
      toast.error('Failed to save order')
    } finally {
      setSaving(false)
    }
  }

  async function remove() {
    if (!window.confirm(`Delete order ${order.ref} permanently? This cannot be undone.`)) return
    try {
      await deleteOrder(order.id)
      toast.success('Order deleted')
      onDeleted()
    } catch {
      toast.error('Failed to delete order')
    }
  }

  const fee = deliveryFee === '' ? null : Number(deliveryFee)
  const total = (Number(order.subtotal) || 0) + (Number.isFinite(fee) ? fee : 0)
  const waText = `Hello ${c.fullName?.split(' ')[0] || ''}, thank you for your order ${order.ref} with Essence by Achiaa. `

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={`Order ${order.ref}`}>
      <div className="absolute inset-0 bg-[rgba(36,32,32,0.35)]" onClick={onClose} />
      <aside className="relative w-full max-w-lg h-full bg-[var(--color-ivory)] overflow-y-auto" style={{ animation: 'fade-in .2s ease-out both' }}>
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 h-16 bg-[var(--color-ivory)] border-b border-[var(--color-line)]">
          <div>
            <p className="font-medium">{order.ref}</p>
            <p className="text-xs" style={{ color: 'var(--color-gray)' }}>{formatDate(order.createdAt)}</p>
          </div>
          <button onClick={onClose} className="p-2 -mr-2 bg-transparent border-0 cursor-pointer" aria-label="Close"><X size={20} /></button>
        </div>

        <div className="p-6 space-y-8">
          {/* Status */}
          <section>
            <p className="form-label">Status</p>
            <div className="flex flex-wrap gap-2">
              {ORDER_STATUSES.map((s) => (
                <button
                  key={s}
                  onClick={() => s !== order.status && onStatus(s)}
                  className="px-3 py-2 text-xs font-medium uppercase tracking-wide border cursor-pointer transition-colors"
                  style={order.status === s
                    ? { background: STATUS_STYLE[s].fg, color: '#fff', borderColor: STATUS_STYLE[s].fg }
                    : { background: '#fff', color: 'var(--color-dark-light)', borderColor: 'var(--color-line)' }}
                  aria-pressed={order.status === s}
                >
                  {STATUS_STYLE[s].label}
                </button>
              ))}
            </div>
          </section>

          {/* Customer */}
          <section>
            <p className="form-label">Customer</p>
            <div className="bg-white border border-[var(--color-line)] p-4 text-sm space-y-1">
              <p className="font-medium">{c.fullName}</p>
              <p>{c.phone}</p>
              {c.email && <p><a href={`mailto:${c.email}`} className="underline">{c.email}</a></p>}
              <p className="flex gap-2 pt-2" style={{ color: 'var(--color-dark-light)' }}>
                <MapPin size={15} className="shrink-0 mt-0.5" /> <span>{c.deliveryLabel}<br />{c.address}</span>
              </p>
              {c.notes && (
                <p className="flex gap-2 pt-2" style={{ color: 'var(--color-dark-light)' }}>
                  <StickyNote size={15} className="shrink-0 mt-0.5" /> <span className="whitespace-pre-wrap">{c.notes}</span>
                </p>
              )}
            </div>
            <div className="flex gap-2 mt-3">
              <a href={`https://wa.me/${toWhatsAppNumber(c.phone)}?text=${encodeURIComponent(waText)}`} target="_blank" rel="noopener noreferrer" className="btn-whatsapp flex-1 !py-3">
                <WhatsAppIcon width={15} height={15} /> WhatsApp
              </a>
              <a href={`tel:${(c.phone || '').replace(/\s/g, '')}`} className="btn-outline flex-1 !py-3"><Phone size={14} /> Call</a>
            </div>
          </section>

          {/* Items */}
          <section>
            <p className="form-label">Items</p>
            <ul className="bg-white border border-[var(--color-line)] list-none p-0 m-0 text-sm">
              {(order.items || []).map((it, i) => (
                <li key={i} className="flex justify-between gap-4 px-4 py-3 border-b border-[var(--color-line)] last:border-0">
                  <span>{it.name} <span style={{ color: 'var(--color-gray)' }}>× {it.qty}</span></span>
                  <span className="price">{formatPrice(it.lineTotal ?? it.price * it.qty)}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-4 text-sm space-y-2">
              <div className="flex justify-between"><dt style={{ color: 'var(--color-gray)' }}>Subtotal</dt><dd className="price m-0">{formatPrice(order.subtotal)}</dd></div>
              <div className="flex justify-between items-center gap-4">
                <dt style={{ color: 'var(--color-gray)' }}><label htmlFor="fee">Delivery fee (GH₵)</label></dt>
                <dd className="m-0"><input id="fee" type="number" min="0" step="0.5" value={deliveryFee} onChange={(e) => setDeliveryFee(e.target.value)} placeholder="Not set" className="form-input !py-2 !w-32 text-right" /></dd>
              </div>
              <div className="flex justify-between pt-3 border-t border-[var(--color-line)] text-base"><dt>Total</dt><dd className="price m-0 font-medium">{formatPrice(total)}</dd></div>
            </dl>
          </section>

          {/* Private note */}
          <section>
            <label htmlFor="adminNote" className="form-label">Private note</label>
            <textarea id="adminNote" rows={3} value={adminNote} onChange={(e) => setAdminNote(e.target.value)} placeholder="Only you can see this, e.g. paid via MoMo, rider details" className="form-input" />
          </section>

          <div className="flex gap-3">
            <button onClick={save} disabled={!dirty || saving} className="btn-primary flex-1">{saving ? 'Saving…' : 'Save changes'}</button>
            <button onClick={remove} className="btn-outline !px-4" style={{ color: 'var(--color-danger)', borderColor: '#E9C3C6' }} aria-label="Delete order"><Trash2 size={15} /></button>
          </div>
          <p className="text-xs" style={{ color: 'var(--color-gray-light)' }}>Payment method: {order.paymentMethod === 'whatsapp' ? 'Confirm on WhatsApp' : order.paymentMethod}{order.updatedAt ? ` · Last updated ${formatDate(order.updatedAt)}` : ''}</p>
        </div>
      </aside>
    </div>
  )
}
