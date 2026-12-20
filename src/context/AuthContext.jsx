import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { onAuthStateChanged, signOut as fbSignOut } from 'firebase/auth'
import toast from 'react-hot-toast'
import { auth } from '../firebase/config'
import { watchUserProfile, saveUserProfile, setWishlisted } from '../firebase/firestore'
import { ACCOUNTS_ENABLED } from '../data/site'

// Guests can heart products too; their wishlist lives in this browser and is
// moved into their account when they sign in.
const WISH_KEY = 'essence-wishlist-v1'

function readLocalWish() {
  try {
    const v = JSON.parse(localStorage.getItem(WISH_KEY) || '[]')
    return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []
  } catch {
    return []
  }
}

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(undefined) // undefined = still checking
  const [profile, setProfile] = useState(null) // users/{uid} data, {} if none yet
  const [localWish, setLocalWish] = useState(readLocalWish)

  useEffect(() => {
    if (!ACCOUNTS_ENABLED) { setUser(null); return undefined }
    return onAuthStateChanged(auth, (u) => setUser(u || null))
  }, [])

  useEffect(() => {
    if (!user) { setProfile(null); return undefined }
    setProfile(null)
    return watchUserProfile(
      user.uid,
      (p) => setProfile(p),
      (err) => { console.warn('Could not load profile:', err?.message || err); setProfile({}) }
    )
  }, [user])

  useEffect(() => {
    try { localStorage.setItem(WISH_KEY, JSON.stringify(localWish)) } catch { /* ignore */ }
  }, [localWish])

  // Move a guest wishlist into the account once the profile has loaded.
  useEffect(() => {
    if (!user || !profile || localWish.length === 0) return
    const merged = [...new Set([...(profile.wishlist || []), ...localWish])].slice(0, 200)
    saveUserProfile(user.uid, { wishlist: merged }).then(() => setLocalWish([])).catch(() => {})
  }, [user, profile, localWish])

  const wishlist = useMemo(() => (user ? profile?.wishlist || [] : localWish), [user, profile, localWish])

  const toggleWishlist = useCallback(async (productId) => {
    const on = !wishlist.includes(productId)
    if (!user) {
      setLocalWish((w) => (on ? [...w, productId] : w.filter((x) => x !== productId)))
    } else {
      try { await setWishlisted(user.uid, productId, on) } catch { toast.error('Could not update your wishlist'); return }
    }
    toast.success(on ? 'Saved to your wishlist' : 'Removed from your wishlist')
  }, [user, wishlist])

  const signOut = useCallback(async () => {
    await fbSignOut(auth)
    setLocalWish([])
  }, [])

  const value = useMemo(() => ({
    user,
    profile,
    loading: user === undefined || (!!user && profile === null),
    displayName: profile?.name || user?.displayName || '',
    wishlist,
    isWishlisted: (id) => wishlist.includes(id),
    toggleWishlist,
    signOut,
  }), [user, profile, wishlist, toggleWishlist, signOut])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
