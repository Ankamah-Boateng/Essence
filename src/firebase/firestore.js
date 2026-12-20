import { db } from './config'
import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
  limit,
  onSnapshot,
  arrayUnion,
  arrayRemove,
  deleteField
} from 'firebase/firestore'

// ==================== PRODUCTS ====================

const productsRef = collection(db, 'products')

export async function getAllProducts() {
  const q = query(productsRef, orderBy('createdAt', 'desc'))
  const snapshot = await getDocs(q)
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
}

export async function getProductById(id) {
  const docRef = doc(db, 'products', id)
  const docSnap = await getDoc(docRef)
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() }
  }
  return null
}

export async function getNewArrivals() {
  const q = query(productsRef, where('isNewArrival', '==', true), orderBy('createdAt', 'desc'))
  const snapshot = await getDocs(q)
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
}

export async function getProductsByCategory(category) {
  const q = query(productsRef, where('category', '==', category), orderBy('createdAt', 'desc'))
  const snapshot = await getDocs(q)
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
}

export async function addProduct(productData) {
  const docRef = await addDoc(productsRef, {
    ...productData,
    createdAt: serverTimestamp()
  })
  return docRef.id
}

export async function updateProduct(id, productData) {
  const docRef = doc(db, 'products', id)
  await updateDoc(docRef, productData)
}

export async function deleteProduct(id) {
  const docRef = doc(db, 'products', id)
  await deleteDoc(docRef)
}

export async function toggleNewArrival(id, isNewArrival) {
  const docRef = doc(db, 'products', id)
  await updateDoc(docRef, { isNewArrival })
}

// ==================== ANNOUNCEMENTS ====================

const announcementsRef = collection(db, 'announcements')

export async function getActiveAnnouncement() {
  const q = query(announcementsRef, where('isActive', '==', true), limit(1))
  const snapshot = await getDocs(q)
  if (snapshot.empty) return null
  const doc = snapshot.docs[0]
  return { id: doc.id, ...doc.data() }
}

export async function getAllAnnouncements() {
  const q = query(announcementsRef, orderBy('createdAt', 'desc'))
  const snapshot = await getDocs(q)
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
}

export async function addAnnouncement(message) {
  // Deactivate all existing announcements first
  const allAnnouncements = await getAllAnnouncements()
  for (const ann of allAnnouncements) {
    if (ann.isActive) {
      await updateDoc(doc(db, 'announcements', ann.id), { isActive: false })
    }
  }
  
  const docRef = await addDoc(announcementsRef, {
    message,
    isActive: true,
    createdAt: serverTimestamp()
  })
  return docRef.id
}

export async function updateAnnouncement(id, data) {
  // If activating this announcement, deactivate all others
  if (data.isActive) {
    const allAnnouncements = await getAllAnnouncements()
    for (const ann of allAnnouncements) {
      if (ann.id !== id && ann.isActive) {
        await updateDoc(doc(db, 'announcements', ann.id), { isActive: false })
      }
    }
  }
  
  const docRef = doc(db, 'announcements', id)
  await updateDoc(docRef, data)
}

export async function deleteAnnouncement(id) {
  const docRef = doc(db, 'announcements', id)
  await deleteDoc(docRef)
}

// ==================== ORDERS ====================
// Orders are created by customers at checkout (status "new") and managed by
// the admin. The document id is the human-readable order ref (e.g. EBA-261219-AB12).

export const ORDER_STATUSES = ['new', 'confirmed', 'paid', 'dispatched', 'delivered', 'cancelled']

export async function createOrder(order) {
  await setDoc(doc(db, 'orders', order.ref), {
    ...order,
    status: 'new',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
  return order.ref
}

function orderFromDoc(d) {
  const data = d.data({ serverTimestamps: 'estimate' })
  return {
    id: d.id,
    ...data,
    createdAt: data.createdAt?.toMillis ? data.createdAt.toMillis() : null,
    updatedAt: data.updatedAt?.toMillis ? data.updatedAt.toMillis() : null,
  }
}

export async function getAllOrders() {
  const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'))
  const snapshot = await getDocs(q)
  return snapshot.docs.map(orderFromDoc)
}

// Live list of all orders for the admin: new orders appear without refreshing.
export function watchAllOrders(onChange, onError) {
  const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'))
  return onSnapshot(q, (snap) => onChange(snap.docs.map(orderFromDoc)), onError)
}

export async function updateOrder(id, data) {
  await updateDoc(doc(db, 'orders', id), { ...data, updatedAt: serverTimestamp() })
}

export async function deleteOrder(id) {
  await deleteDoc(doc(db, 'orders', id))
  await deleteDoc(doc(db, 'orderNotes', id)).catch(() => {})
}

// Private admin notes live in their own admin-only collection, so customers
// who can read their own orders never see them.
export async function getOrderNotes() {
  const snapshot = await getDocs(collection(db, 'orderNotes'))
  return Object.fromEntries(snapshot.docs.map(d => [d.id, d.data().note || '']))
}

export async function saveOrderNote(ref, note) {
  await setDoc(doc(db, 'orderNotes', ref), { note, updatedAt: serverTimestamp() })
  // Clear any note saved on the order itself by an older version of the dashboard.
  await updateDoc(doc(db, 'orders', ref), { adminNote: deleteField() }).catch(() => {})
}

// A signed-in customer's own orders, newest first.
export async function getMyOrders(uid) {
  const snapshot = await getDocs(query(collection(db, 'orders'), where('userId', '==', uid)))
  return snapshot.docs
    .map(d => {
      const data = d.data()
      return { id: d.id, ...data, createdAt: data.createdAt?.toMillis ? data.createdAt.toMillis() : null }
    })
    .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
}

// ==================== CUSTOMER PROFILES ====================
// users/{uid}: { name, phone, deliveryOption, address, wishlist: [productId], cart: [item] }

export function watchUserProfile(uid, onChange, onError) {
  return onSnapshot(doc(db, 'users', uid), (snap) => onChange(snap.exists() ? snap.data() : {}), onError)
}

export async function saveUserProfile(uid, data) {
  await setDoc(doc(db, 'users', uid), { ...data, updatedAt: serverTimestamp() }, { merge: true })
}

export async function setWishlisted(uid, productId, on) {
  await setDoc(doc(db, 'users', uid), {
    wishlist: on ? arrayUnion(productId) : arrayRemove(productId),
    updatedAt: serverTimestamp(),
  }, { merge: true })
}

// ==================== ADMINS ====================
// A user is an admin when a document exists at admins/{uid}.
// Create it in the Firebase console (see ADMIN_SETUP.md).

export async function isAdmin(uid) {
  if (!uid) return false
  const snap = await getDoc(doc(db, 'admins', uid))
  return snap.exists()
}
