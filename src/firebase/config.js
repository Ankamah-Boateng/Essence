// Firebase configuration for Essence by Achiaa.
// These web-app keys are public identifiers; access is controlled by firestore.rules.
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'
import { getAnalytics, isSupported } from 'firebase/analytics'

const firebaseConfig = {
  apiKey: 'AIzaSyCZXPCGOwV01AitNKPkVJ-Qy2J-jOBBB-I',
  authDomain: 'essence-7a0a6.firebaseapp.com',
  projectId: 'essence-7a0a6',
  storageBucket: 'essence-7a0a6.firebasestorage.app',
  messagingSenderId: '56167347975',
  appId: '1:56167347975:web:2f01579d8b85f2079737a2',
  measurementId: 'G-WNRWDTKHD1',
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)

// Analytics is optional and only runs where the browser supports it.
isSupported()
  .then((ok) => { if (ok) getAnalytics(app) })
  .catch(() => {})

export default app
