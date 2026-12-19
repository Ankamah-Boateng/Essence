import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase/config'
import { ShoppingBag, Lock, Mail, Eye, EyeOff, AlertCircle, ArrowLeft } from 'lucide-react'
import toast from 'react-hot-toast'

export default function UserLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function handleLogin(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await signInWithEmailAndPassword(auth, email, password)
      toast.success('Welcome back! ✨')
      navigate('/')
    } catch (err) {
      const msg =
        err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password'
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
      <div className="fixed top-0 left-0 w-1/3 h-1/3 bg-[#FDF6F6] rounded-full blur-[120px] -z-10" />
      <div className="fixed bottom-0 right-0 w-1/4 h-1/4 bg-[#FDF6F6] rounded-full blur-[100px] -z-10" />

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
        {/* Back link */}
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-sm mb-8 hover:text-[#E58E8E] transition-colors no-underline"
          style={{ color: 'var(--color-gray-light)' }}
        >
          <ArrowLeft size={16} />
          Back to home
        </Link>

        {/* Logo */}
        <div className="text-center mb-10">
          <div
            className="w-16 h-16 rounded-3xl flex items-center justify-center mx-auto mb-6"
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
            Welcome <span className="text-[#E58E8E] italic">Back</span>
          </h1>
          <p className="text-sm font-medium tracking-wide" style={{ color: 'var(--color-gray-light)' }}>
            Sign in to your Essence account
          </p>
        </div>

        {/* Error message */}
        {error && (
          <div
            className="flex items-center gap-2 p-3.5 rounded-2xl mb-8 text-sm"
            style={{
              backgroundColor: '#FEE2E2',
              color: '#DC2626',
            }}
          >
            <AlertCircle size={16} />
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLogin} className="flex flex-col gap-6">
          <div>
            <label className="form-label mb-2 block font-semibold text-xs uppercase tracking-widest text-gray-400" htmlFor="user-email">Email Address</label>
            <div className="relative">
              <Mail
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2"
                style={{ color: 'var(--color-gray-light)' }}
              />
              <input
                id="user-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="form-input pl-12 py-4 bg-gray-50 border-transparent focus:bg-white"
                style={{ borderRadius: '16px' }}
              />
            </div>
          </div>

          <div>
            <label className="form-label mb-2 block font-semibold text-xs uppercase tracking-widest text-gray-400" htmlFor="user-password">Password</label>
            <div className="relative">
              <Lock
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2"
                style={{ color: 'var(--color-gray-light)' }}
              />
              <input
                id="user-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="form-input pl-12 pr-12 py-4 bg-gray-50 border-transparent focus:bg-white"
                style={{ borderRadius: '16px' }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2"
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-gray-light)' }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-4 text-base font-semibold mt-4 shadow-lg hover:shadow-xl transition-all"
            style={{ 
              borderRadius: '16px',
              backgroundColor: '#1A1A1A',
              color: 'white',
              opacity: loading ? 0.7 : 1 
            }}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-sm" style={{ color: 'var(--color-gray-light)' }}>
            Don't have an account?{' '}
            <Link to="/register" className="font-semibold no-underline" style={{ color: '#E58E8E' }}>
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
