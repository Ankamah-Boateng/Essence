import { SITE } from '../data/site'

export function formatPrice(value) {
  const n = Number(value)
  if (!Number.isFinite(n)) return `${SITE.currency} —`
  return `${SITE.currency} ${n.toLocaleString('en-GH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

export function whatsappLink(text) {
  const base = `https://wa.me/${SITE.whatsappNumber}`
  return text ? `${base}?text=${encodeURIComponent(text)}` : base
}
