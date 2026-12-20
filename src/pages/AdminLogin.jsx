import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { signInWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth'
import { auth } from '../firebase/config'
import { ShoppingBag, Lock, Mail, Eye, EyeOff, AlertCircle, CheckCircle2 } from 'lucide-react'
import { ADMIN_DASHBOARD_PATH } from '../lib/adminPath'
import { useNoIndex } from '../hooks/useNoIndex'
import toast from 'react-hot-toast'

export default function AdminLogin() {
  useNoIndex()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const navigate = useNavigate()

  // Sends a "set / reset your password" email. Also used for the first login.
  async function handleReset() {
    setError('')
    setNotice('')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Enter your email address above first.')
      return
    }
    try {
      await sendPasswordResetEmail(auth, email.trim())
    } catch (err) {
      if (err.code === 'auth/too-many-requests') {
        setError('Too many attempts. Please try again later.')
        return
      }
      // Other errors (e.g. unknown email) are not revealed.
    }
    setNotice(`If ${email.trim()} has an admin account, we've emailed a link to set a new password. Check your inbox and spam folder.`)
  }

  async function handleLogin(e) {
    e.preventDefault()
    setError('')
    setNotice('')
    setLoading(true)

    try {
      await signInWithEmailAndPassword(auth, email, password)
      toast.success('Welcome back! ✨')
      navigate(ADMIN_DASHBOARD_PATH)
    } catch (err) {
      const msg =
        ['auth/user-not-found', 'auth/wrong-password', 'auth/invalid-credential', 'auth/invalid-email'].includes(err.code)
          ? 'Invalid email or password.'
          : err.code === 'auth/too-many-requests'
          ? 'Too many attempts. Please try again later.'
          : 'Something went wrong. Please try again.'
      setError(msg)
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        backgroundColor: 'var(--color-white)',
      }}
    >
      {/* Decorative background elements */}
      <div className="fixed top-0 right-0 w-1/3 h-1/3 bg-[#FDF6F6] rounded-full blur-[120px] -z-10" />
      <div className="fixed bottom-0 left-0 w-1/4 h-1/4 bg-[#FDF6F6] rounded-full blur-[100px] -z-10" />

      <div
        className="w-full max-w-md p-10 sm:p-12"
        style={{
          backgroundColor: 'var(--color-white)',
          borderRadius: '32px',
          border: '1px solid #F3F4F6',
          boxShadow: '0 20px 50px rgba(0,0,0,0.04)',
          animation: 'slide-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both',
        }}
      >
        {/* Logo */}
        <div className="text-center mb-10">
          <div
            className="w-16 h-16 rounded-3xl flex items-center justify-center mx-auto mb-6 transition-transform hover:scale-105 duration-500"
            style={{
              background: 'linear-gradient(135deg, #E58E8E 0%, #D47B7B 100%)',
              boxShadow: '0 10px 20px rgba(229, 142, 142, 0.2)',
            }}
          >
            <ShoppingBag size={28} color="white" />
          </div>
          <h1
            className="text-3xl font-semibold mb-2 tracking-tight"
            style={{
              fontFamily: 'var(--font-heading)',
              color: 'var(--color-dark)',
            }}
          >
            Admin <span className="text-[#E58E8E] italic">Access</span>
          </h1>
          <p className="text-sm font-medium tracking-wide uppercase" style={{ color: 'var(--color-gray-light)', fontSize: '0.7rem' }}>
            Essence by Achiaa Dashboard
          </p>
        </div>

        {/* Error message */}
        {error && (
          <div
            className="flex items-center gap-2 p-3 rounded-xl mb-6 text-sm"
            style={{
              backgroundColor: '#FEE2E2',
              color: '#DC2626',
            }}
          >
            <AlertCircle size={16} />
            {error}
          </div>
        )}

        {notice && (
          <div className="flex items-start gap-2 p-3 rounded-xl mb-6 text-sm" style={{ backgroundColor: '#E6F3EA', color: '#3D7A52' }} role="status">
            <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
            {notice}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLogin} className="flex flex-col gap-5">
          <div>
            <label className="form-label" htmlFor="admin-email">Email</label>
            <div className="relative">
              <Mail
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2"
                style={{ color: 'var(--color-gray-light)' }}
              />
              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                required
                className="form-input pl-10"
              />
            </div>
          </div>

          <div>
            <label className="form-label" htmlFor="admin-password">Password</label>
            <div className="relative">
              <Lock
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2"
                style={{ color: 'var(--color-gray-light)' }}
              />
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="form-input pl-10 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-gray-light)' }}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="mt-2 text-xs underline underline-offset-4 bg-transparent border-0 cursor-pointer p-0"
              style={{ color: 'var(--color-gray)' }}
            >
              Forgot password? / First time signing in?
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-3.5 text-base mt-2"
            style={{ opacity: loading ? 0.7 : 1 }}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}
