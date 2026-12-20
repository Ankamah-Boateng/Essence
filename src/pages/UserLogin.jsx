import { useState } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  sendPasswordResetEmail,
  signInWithPopup,
  GoogleAuthProvider,
} from 'firebase/auth'
import { Eye, EyeOff } from 'lucide-react'
import toast from 'react-hot-toast'
import { auth } from '../firebase/config'
import { saveUserProfile } from '../firebase/firestore'
import { useAuth } from '../context/AuthContext'
import { usePageTitle } from '../hooks/usePageTitle'
import { FloralSprig, Divider } from '../components/Decor'

const MESSAGES = {
  'auth/invalid-credential': 'That email and password don’t match. Please try again.',
  'auth/wrong-password': 'That email and password don’t match. Please try again.',
  'auth/user-not-found': 'That email and password don’t match. Please try again.',
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/email-already-in-use': 'There’s already an account with this email. Try signing in instead.',
  'auth/weak-password': 'Please choose a password with at least 6 characters.',
  'auth/too-many-requests': 'Too many attempts. Please wait a moment and try again.',
  'auth/network-request-failed': 'You seem to be offline. Check your connection and try again.',
  'auth/popup-blocked': 'Your browser blocked the Google window. Please allow pop-ups and try again.',
  'auth/operation-not-allowed': 'This sign-in method isn’t switched on yet. Please use another option.',
  'auth/account-exists-with-different-credential': 'This email is already registered with a password. Sign in with your email and password.',
}
const messageFor = (err) => MESSAGES[err?.code] || 'Something went wrong. Please try again.'

function GoogleLogo() {
  return (
    <svg width="17" height="17" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  )
}

export default function UserLogin({ mode = 'login' }) {
  const isRegister = mode === 'register'
  usePageTitle(isRegister ? 'Create an account' : 'Sign in')
  const { user } = useAuth()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const next = params.get('next')?.startsWith('/') ? params.get('next') : '/account'

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  if (user && !busy) return <Navigate to={next} replace />

  const done = (greeting) => {
    toast.success(greeting)
    navigate(next, { replace: true })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError(''); setNotice('')
    if (isRegister && name.trim().length < 2) { setError('Please enter your name.'); return }
    setBusy(true)
    try {
      if (isRegister) {
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password)
        await updateProfile(cred.user, { displayName: name.trim() })
        await saveUserProfile(cred.user.uid, { name: name.trim() }).catch(() => {})
        done(`Welcome to Essence, ${name.trim().split(' ')[0]}!`)
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password)
        done('Welcome back!')
      }
    } catch (err) {
      setError(messageFor(err))
      setBusy(false)
    }
  }

  async function handleGoogle() {
    setError(''); setNotice('')
    setBusy(true)
    try {
      const cred = await signInWithPopup(auth, new GoogleAuthProvider())
      const first = cred.user.displayName?.split(' ')[0]
      done(first ? `Welcome, ${first}!` : 'Welcome!')
    } catch (err) {
      if (err?.code !== 'auth/popup-closed-by-user' && err?.code !== 'auth/cancelled-popup-request') setError(messageFor(err))
      setBusy(false)
    }
  }

  async function handleReset() {
    setError(''); setNotice('')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { setError('Type your email above first, then tap “Forgot password?” again.'); return }
    try {
      await sendPasswordResetEmail(auth, email.trim())
    } catch (err) {
      if (err?.code === 'auth/too-many-requests' || err?.code === 'auth/network-request-failed') { setError(messageFor(err)); return }
    }
    // Same message either way, so the form doesn't reveal who has an account.
    setNotice(`If there’s an account for ${email.trim()}, we’ve sent a link to reset the password. Check your inbox and spam folder.`)
  }

  const nextQuery = next !== '/account' ? `?next=${encodeURIComponent(next)}` : ''

  return (
    <section className="relative overflow-hidden bg-[var(--color-blush)] min-h-[calc(100svh-7.25rem)] flex items-center py-14 sm:py-20">
      <FloralSprig className="hidden sm:block absolute -left-6 bottom-0 w-36 text-[var(--color-rose)] opacity-40" />
      <FloralSprig className="hidden sm:block absolute -right-6 bottom-0 w-36 text-[var(--color-rose)] opacity-40 -scale-x-100" />

      <div className="relative container-x w-full">
        <div className="mx-auto w-full max-w-md bg-[var(--color-ivory)] border border-[var(--color-line)] px-6 py-10 sm:px-10 sm:py-12">
          <div className="text-center">
            <p className="eyebrow mb-3">{isRegister ? 'Join us' : 'Welcome back'}</p>
            <h1 className="text-[2.1rem] sm:text-[2.4rem] leading-tight">{isRegister ? 'Create an account' : 'Sign in'}</h1>
            <p className="mt-3 text-sm text-[var(--color-gray)] leading-relaxed">
              Track your orders, save your favourites and check out faster.
            </p>
            <Divider className="mt-6" />
          </div>

          <button type="button" onClick={handleGoogle} disabled={busy} className="btn-outline w-full mt-8 !normal-case !tracking-normal !text-sm gap-3">
            <GoogleLogo /> Continue with Google
          </button>

          <div className="flex items-center gap-4 my-7 text-xs text-[var(--color-gray)]" aria-hidden="true">
            <span className="h-px flex-1 bg-[var(--color-line)]" /> or with email <span className="h-px flex-1 bg-[var(--color-line)]" />
          </div>

          {error && <p role="alert" className="mb-5 text-sm px-4 py-3 bg-[#FBEAEA] text-[#9B2C2C] border border-[#F1C9C9]">{error}</p>}
          {notice && <p role="status" className="mb-5 text-sm px-4 py-3 bg-[#EEF6EF] text-[#2F6B3A] border border-[#CFE6D3]">{notice}</p>}

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            {isRegister && (
              <div>
                <label htmlFor="name" className="form-label">Your name</label>
                <input id="name" autoComplete="name" className="form-input" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
            )}
            <div>
              <label htmlFor="email" className="form-label">Email</label>
              <input id="email" type="email" autoComplete="email" className="form-input" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div>
              <div className="flex items-baseline justify-between">
                <label htmlFor="password" className="form-label">Password</label>
                {!isRegister && (
                  <button type="button" onClick={handleReset} className="text-xs link-underline bg-transparent border-0 p-0 cursor-pointer text-[var(--color-gray)]">
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={isRegister ? 'new-password' : 'current-password'}
                  minLength={6}
                  className="form-input pr-12"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 bg-transparent border-0 cursor-pointer text-[var(--color-gray)]"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={17} strokeWidth={1.5} /> : <Eye size={17} strokeWidth={1.5} />}
                </button>
              </div>
              {isRegister && <p className="mt-1.5 text-xs text-[var(--color-gray)]">At least 6 characters.</p>}
            </div>

            <button type="submit" className="btn-primary w-full mt-2" disabled={busy}>
              {busy ? 'Please wait…' : isRegister ? 'Create account' : 'Sign in'}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-[var(--color-gray)]">
            {isRegister ? 'Already have an account? ' : 'New to Essence? '}
            <Link to={`${isRegister ? '/login' : '/register'}${nextQuery}`} className="link-underline text-[var(--color-charcoal)]">
              {isRegister ? 'Sign in' : 'Create an account'}
            </Link>
          </p>
          <p className="mt-3 text-center text-xs text-[var(--color-gray)]">
            You can always check out as a guest. An account is optional.
          </p>
        </div>
      </div>
    </section>
  )
}
