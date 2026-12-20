import { useState, useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { auth } from '../firebase/config'
import { ADMIN_PATH } from '../lib/adminPath'
import { isAdmin } from '../firebase/firestore'

// Only signed-in users listed in the Firestore `admins` collection may enter.
// (Firestore rules enforce the same check on the data itself.)
export default function ProtectedRoute({ children }) {
  const [state, setState] = useState({ loading: true, user: null, admin: false, error: '' })

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) { setState({ loading: false, user: null, admin: false, error: '' }); return }
      try {
        const admin = await isAdmin(user.uid)
        setState({ loading: false, user, admin, error: '' })
      } catch (err) {
        console.error(err)
        setState({ loading: false, user, admin: false, error: 'Could not verify admin access. Check that Firestore is set up (see ADMIN_SETUP.md).' })
      }
    })
    return () => unsubscribe()
  }, [])

  if (state.loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-ivory)]">
        <div className="text-center">
          <div className="w-9 h-9 rounded-full mx-auto mb-4" style={{ border: '2px solid var(--color-rose-light)', borderTopColor: 'var(--color-rose)', animation: 'spin 0.8s linear infinite' }} />
          <p className="text-sm text-[var(--color-gray)]">Checking access…</p>
        </div>
      </div>
    )
  }

  if (!state.user) return <Navigate to={ADMIN_PATH} replace />

  if (!state.admin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-ivory)] px-6">
        <div className="max-w-md text-center">
          <h1 className="text-3xl">Not authorised</h1>
          <p className="mt-4 text-sm text-[var(--color-gray)] leading-relaxed">
            {state.error || `${state.user.email} is signed in but isn't an admin of this store.`}
          </p>
          <button className="btn-primary mt-8" onClick={() => signOut(auth)}>Sign out</button>
        </div>
      </div>
    )
  }

  return children
}
