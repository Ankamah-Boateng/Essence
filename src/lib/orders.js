import { SITE, DELIVERY_OPTIONS, PAYMENT_METHODS } from '../data/site'
import { formatPrice, whatsappLink } from './format'

export function makeOrderRef() {
  const d = new Date()
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `EBA-${ymd}-${rand}`
}

// Plain-text order used for the WhatsApp message.
export function orderToText(order) {
  const delivery = DELIVERY_OPTIONS.find((d) => d.id === order.customer.deliveryOption)
  const lines = order.lines.map((l, i) => `${i + 1}. ${l.name} × ${l.qty} — ${formatPrice(l.lineTotal)}`)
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

export async function submitOrder(order) {
  const method = PAYMENT_METHODS.find((m) => m.id === order.paymentMethod && m.enabled)
  const handler = method && HANDLERS[method.id]
  if (!handler) throw new Error('This payment method is not available yet.')
  return handler(order)
}
