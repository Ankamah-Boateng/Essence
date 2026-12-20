import { SITE, DELIVERY_OPTIONS, PAYMENT_METHODS } from '../data/site'
import { formatPrice, whatsappLink } from './format'
import { createOrder } from '../firebase/firestore'

export function makeOrderRef() {
  const d = new Date()
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase().padEnd(6, "0")
  return `EBA-${ymd}-${rand}`
}

// Plain-text order used for the WhatsApp message.
export function orderToText(order) {
  const delivery = DELIVERY_OPTIONS.find((d) => d.id === order.customer.deliveryOption)
  const lines = order.lines.map((l, i) => `${i + 1}. ${l.name} × ${l.qty}: ${formatPrice(l.lineTotal)}`)
  return [
    `Hello ${SITE.name}! I'd like to place an order.`,
    '',
    `Order ref: ${order.ref}`,
    '',
    '*Items*',
    ...lines,
    '',
    `Subtotal: ${formatPrice(order.subtotal)}`,
    'Delivery fee: to be confirmed',
    '',
    '*Customer*',
    `Name: ${order.customer.fullName}`,
    `Phone: ${order.customer.phone}`,
    order.customer.email ? `Email: ${order.customer.email}` : null,
    '',
    '*Delivery*',
    `Location: ${delivery?.label || order.customer.deliveryOption}`,
    `Address: ${order.customer.address}`,
    order.customer.notes ? `\nNotes: ${order.customer.notes}` : null,
  ]
    .filter((x) => x !== null)
    .join('\n')
}

// Order submission. Each payment method returns { ok, redirectUrl? }.
// To add Mobile Money later, implement a handler here (e.g. call your server,
// which talks to Paystack / Hubtel / MTN MoMo) and enable it in PAYMENT_METHODS.
// Never mark an order as paid on the client.
const HANDLERS = {
  whatsapp: async (order) => ({ ok: true, redirectUrl: whatsappLink(orderToText(order)) }),
}

// Saves the order to Firestore so it appears in the admin dashboard.
// Best effort: if it fails, the customer can still send the order on WhatsApp.
async function saveOrder(order) {
  const delivery = DELIVERY_OPTIONS.find((d) => d.id === order.customer.deliveryOption)
  const record = {
    ref: order.ref,
    items: order.lines.map(({ id, name, price, qty, lineTotal }) => ({ id, name, price, qty, lineTotal })),
    itemCount: order.lines.reduce((n, l) => n + l.qty, 0),
    subtotal: order.subtotal,
    deliveryFee: delivery && typeof delivery.fee === 'number' ? delivery.fee : null,
    customer: {
      fullName: order.customer.fullName,
      phone: order.customer.phone,
      email: order.customer.email || '',
      deliveryOption: order.customer.deliveryOption,
      deliveryLabel: delivery?.label || order.customer.deliveryOption,
      address: order.customer.address,
      notes: order.customer.notes || '',
    },
    paymentMethod: order.paymentMethod,
    ...(order.userId ? { userId: order.userId } : {}),
  }
  try {
    await Promise.race([
      createOrder(record),
      new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 5000)),
    ])
    return true
  } catch (err) {
    console.warn('Order not saved to the dashboard:', err?.message || err)
    return false
  }
}

export async function submitOrder(order) {
  const method = PAYMENT_METHODS.find((m) => m.id === order.paymentMethod && m.enabled)
  const handler = method && HANDLERS[method.id]
  if (!handler) throw new Error('This payment method is not available yet.')
  const saved = await saveOrder(order)
  const res = await handler(order)
  return { ...res, saved }
}
