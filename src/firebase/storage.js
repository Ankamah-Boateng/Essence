import { storage } from './config'
import {
  ref,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject
} from 'firebase/storage'

export async function uploadProductImage(file) {
  const timestamp = Date.now()
  const safeName = file.name.replace(/[^a-zA-Z0-9.]/g, '_')
  const storageRef = ref(storage, `products/${timestamp}_${safeName}`)
  
  const uploadTask = uploadBytesResumable(storageRef, file)
  
  return new Promise((resolve, reject) => {
    uploadTask.on(
      'state_changed',
      null,
      (error) => reject(error),
      async () => {
        const downloadURL = await getDownloadURL(uploadTask.snapshot.ref)
        resolve(downloadURL)
      }
    )
  })
}

export async function deleteProductImage(imageUrl) {
  try {
    const storageRef = ref(storage, imageUrl)
    await deleteObject(storageRef)
  } catch (error) {
    console.warn('Failed to delete image:', error)
  }
}
