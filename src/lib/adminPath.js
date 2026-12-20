// The admin pages live at a private address set by VITE_ADMIN_PATH
// (in .env.local on your computer and in Netlify's environment variables),
// so it never appears in the public GitHub repository. /admin itself is a 404.
const raw = (import.meta.env.VITE_ADMIN_PATH || '').trim()
export const ADMIN_PATH = raw ? `/${raw.replace(/^\/+|\/+$/g, '')}` : '/admin-not-configured'
export const ADMIN_DASHBOARD_PATH = `${ADMIN_PATH}/dashboard`
