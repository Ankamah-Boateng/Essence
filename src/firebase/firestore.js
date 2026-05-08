import { db } from './config'
import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
  limit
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
